const { settingsStore } = require('../store/settings-store.js')
const { createTreeStore } = require('../store/tree-store.js')
const { createTreePersistence } = require('../store/tree-persistence.js')
const { buildTreeView, getAncestorIds, isDescendantOf, getSubtreeIds, getFullTreeOrderIds } = require('../store/tree-selectors.js')
const { resolveNewTabParent } = require('../adapters/tab-relations.js')
const { isStartPageUrl } = require('../adapters/internal-page-meta.js')

function createTreeController(api) {
  const treeStore = createTreeStore()
  const treePersistence = createTreePersistence(api)
  const pendingCreatedTabs = new Map()
  const pendingRestoreCandidates = new Map()
  const expectedCreations = []
  const recentlyClosedTabs = []
  const closingTabIds = new Set()

  function getTabMatchUrl(tab, pendingCreation) {
    const candidates = [
      tab && tab.url,
      tab && tab.pendingUrl,
      pendingCreation && pendingCreation.url,
      pendingCreation && pendingCreation.pendingUrl,
    ]
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate && candidate !== 'about:blank') {
        return candidate
      }
    }
    return ''
  }

  function findClosedTabMatch(tab, pendingCreation, allowNativeIndex = true) {
    if (recentlyClosedTabs.length === 0) return null
    const tabUrl = getTabMatchUrl(tab, pendingCreation)
    let idx = -1

    if (tabUrl && !isStartPageUrl(tabUrl)) {
      idx = recentlyClosedTabs.findIndex(item => item.url === tabUrl)
    }
    if (idx === -1 && tab && tab.title && !isStartPageUrl(tabUrl)) {
      idx = recentlyClosedTabs.findIndex(item => item.title && item.title === tab.title && !isStartPageUrl(item.url))
    }
    if (
      allowNativeIndex
      && idx === -1
      && !isStartPageUrl(tabUrl)
      && pendingCreation
      && pendingCreation.nativeIndex != null
    ) {
      idx = recentlyClosedTabs.findIndex(c => c.nativeIndex === pendingCreation.nativeIndex && (Date.now() - c.timestamp < 2000))
    }

    if (idx === -1) return null
    const matched = recentlyClosedTabs[idx]
    recentlyClosedTabs.splice(idx, 1)
    return matched
  }

  function attachRestoredTab(tabId, matchedClosedTab) {
    const targetParentId = matchedClosedTab.parentId
    const hasTargetParent = targetParentId == null || treeStore.hasTab(targetParentId)
    if (!hasTargetParent) return false

    const prevSiblingId = matchedClosedTab.prevSiblingId !== undefined
      ? matchedClosedTab.prevSiblingId
      : (!matchedClosedTab.isBefore ? matchedClosedTab.siblingAnchorId : null)
    const nextSiblingId = matchedClosedTab.nextSiblingId !== undefined
      ? matchedClosedTab.nextSiblingId
      : (matchedClosedTab.isBefore ? matchedClosedTab.siblingAnchorId : null)

    if (
      prevSiblingId != null
      && treeStore.hasTab(prevSiblingId)
      && treeStore.getParentId(prevSiblingId) === targetParentId
    ) {
      return treeStore.attachAfter(tabId, prevSiblingId)
    }

    if (
      nextSiblingId != null
      && treeStore.hasTab(nextSiblingId)
      && treeStore.getParentId(nextSiblingId) === targetParentId
    ) {
      return treeStore.attachBefore(tabId, nextSiblingId)
    }

    if (targetParentId != null) {
      const childPosition = settingsStore.get('childPosition')
      return treeStore.attachTab(tabId, targetParentId, childPosition === 'top' ? 0 : undefined)
    }

    return false
  }

  function markClosingTab(tabIdOrIds) {
    const ids = Array.isArray(tabIdOrIds) ? tabIdOrIds : [tabIdOrIds]
    for (const id of ids) {
      const numId = Number(id)
      if (Number.isFinite(numId)) {
        closingTabIds.add(numId)
        setTimeout(() => {
          closingTabIds.delete(numId)
        }, 3000)
      }
    }
  }

  function isClosing(tabId) {
    return closingTabIds.has(Number(tabId))
  }
  let pendingRemovalDirty = false
  let cachedDerivedView = null
  let persistQueue = Promise.resolve()

  function invalidateDerivedView() {
    cachedDerivedView = null
  }

  function haveSameTabOrder(previousTabs, nextTabs) {
    const previous = Array.isArray(previousTabs) ? previousTabs : []
    const next = Array.isArray(nextTabs) ? nextTabs : []
    if (previous.length !== next.length) return false
    for (let index = 0; index < next.length; index += 1) {
      if (!previous[index] || previous[index].id !== next[index].id) return false
    }
    return true
  }

  function createDerivedViewCache(contextKey, tabs, treeTabs, fullTreeOrderIds, parentById) {
    return {
      contextKey,
      tabs,
      treeItems: treeTabs.map(item => ({
        id: item.id,
        depth: item.depth,
        visibleIndex: item.visibleIndex,
        parentId: item.parentId,
        hasChildren: item.hasChildren,
        collapsed: item.collapsed,
        childCount: item.childCount,
        subtreeSize: item.subtreeSize,
        ancestorIds: Array.isArray(item.ancestorIds) ? item.ancestorIds.slice() : [],
        visibleBranchSize: item.visibleBranchSize,
      })),
      fullTreeOrderIds: Array.isArray(fullTreeOrderIds) ? fullTreeOrderIds.slice() : [],
      parentById: { ...(parentById || {}) },
    }
  }

  function buildDerivedSnapshot(tabs, treeState) {
    const treeTabs = buildTreeView({
      tabs,
      treeState,
    }).visibleTabs
    const fullTreeOrderIds = getFullTreeOrderIds({
      tabs,
      treeState,
    })
    const parentById = {}
    const nodesById = treeState && treeState.nodesById ? treeState.nodesById : {}
    for (const tabId of fullTreeOrderIds) {
      const node = nodesById[tabId]
      if (node && Number.isFinite(node.parentId)) {
        parentById[tabId] = node.parentId
      }
    }
    return {
      treeTabs,
      fullTreeOrderIds,
      parentById,
    }
  }

  function restoreDerivedViewFromCache(tabs) {
    if (!cachedDerivedView) return null
    if (!haveSameTabOrder(cachedDerivedView.tabs, tabs)) return null

    const tabsById = new Map((Array.isArray(tabs) ? tabs : []).map(tab => [tab.id, tab]))
    const treeTabs = []
    for (const item of cachedDerivedView.treeItems) {
      const tab = tabsById.get(item.id)
      if (!tab) return null
      treeTabs.push({
        ...item,
        ancestorIds: Array.isArray(item.ancestorIds) ? item.ancestorIds.slice() : [],
        tab,
      })
    }

    return {
      treeTabs,
      fullTreeOrderIds: cachedDerivedView.fullTreeOrderIds.slice(),
      parentById: { ...cachedDerivedView.parentById },
    }
  }

  async function ensureContext(contextKey, tabs, currentContextKey) {
    const currentTreeState = treeStore.getState()
    if (currentTreeState.contextKey === contextKey && currentContextKey === contextKey) {
      return false
    }

    const persistedTree = await treePersistence.loadTree(contextKey, tabs)
    treeStore.load(contextKey, persistedTree)
    invalidateDerivedView()
    return true
  }

  let persistDebounceTimer = null
  let pendingDebounceTabs = null

  function scheduleDebouncedPersist(tabs, delay = 400) {
    pendingDebounceTabs = tabs
    if (persistDebounceTimer) clearTimeout(persistDebounceTimer)
    persistDebounceTimer = setTimeout(() => {
      persistDebounceTimer = null
      const toPersist = pendingDebounceTabs
      pendingDebounceTabs = null
      persistCurrentTree(toPersist)
    }, delay)
  }

  function flushPersist() {
    if (persistDebounceTimer) {
      clearTimeout(persistDebounceTimer)
      persistDebounceTimer = null
      const toPersist = pendingDebounceTabs
      pendingDebounceTabs = null
      return persistCurrentTree(toPersist)
    }
  }

  async function persistCurrentTree(tabs) {
    const currentTreeState = treeStore.getState()
    if (!currentTreeState.contextKey) return
    const contextKey = currentTreeState.contextKey
    const treeSnapshot = treeStore.exportState()
    const tabSnapshot = Array.isArray(tabs) ? tabs.slice() : []

    persistQueue = persistQueue
      .catch(() => {})
      .then(() => treePersistence.saveTree(contextKey, treeSnapshot, tabSnapshot))
      .catch(error => {
        console.error('[svb] cannot persist tree', error)
      })

    return persistQueue
  }

  function normalizeTopLevelMoveIds(tabIds) {
    const treeState = treeStore.exportState()
    const normalizedIds = []

    for (const value of Array.isArray(tabIds) ? tabIds : []) {
      const tabId = Number(value)
      if (!Number.isFinite(tabId) || !treeStore.hasTab(tabId) || normalizedIds.includes(tabId)) continue

      const hasSelectedAncestor = normalizedIds.some(selectedId => isDescendantOf(tabId, selectedId, treeState))
      if (hasSelectedAncestor) continue
      normalizedIds.push(tabId)
    }

    return normalizedIds
  }

  return {
    makeContextKey(tabState) {
      return treePersistence.makeContextKey(tabState)
    },

    async persistTree(tabs) {
      flushPersist()
      await persistCurrentTree(tabs)
    },

    flushPersist() {
      flushPersist()
    },

    registerExpectedCreation(intent) {
      const creation = intent && typeof intent === 'object' ? { ...intent } : {}
      expectedCreations.push({
        kind: creation.kind === 'child'
          ? 'child'
          : creation.kind === 'sibling'
            ? 'sibling'
            : 'root',
        parentTabId: Number.isFinite(creation.parentTabId) ? creation.parentTabId : null,
        position: creation.position || null,
        createdAt: Date.now(),
      })

      setTimeout(() => {
        while (expectedCreations.length > 0 && Date.now() - expectedCreations[0].createdAt > 5000) {
          expectedCreations.shift()
        }
      }, 5500)
    },

    capturePendingCreation(tab, sourceActiveTabId, meta = {}) {
      if (!tab || tab.pinned) return
      while (expectedCreations.length > 0 && Date.now() - expectedCreations[0].createdAt > 5000) {
        expectedCreations.shift()
      }

      const expectedCreation = expectedCreations.length > 0
        ? expectedCreations.shift()
        : null

      const record = {
        openerTabId: tab.openerTabId,
        sourceActiveTabId,
        expectedCreation,
        fromPinnedTab: !(expectedCreation && expectedCreation.kind === 'root') && !!(meta && meta.fromPinnedTab),
        nativeIndex: tab.index,
        url: tab.url || '',
        pendingUrl: tab.pendingUrl || '',
      }
      pendingCreatedTabs.set(tab.id, record)
      return record
    },

    hasExpectedCreations() {
      return expectedCreations.length > 0
    },

    recordClosedTab(tab) {
      if (!tab || tab.pinned) return
      const tabUrl = tab.url || tab.pendingUrl || ''
      if (!tabUrl) return
      
      const parentId = treeStore.getParentId(tab.id)
      const treeState = treeStore.exportState()
      
      let prevSiblingId = null
      let nextSiblingId = null

      const siblingIds = parentId != null
        ? (treeState.nodesById[parentId] && Array.isArray(treeState.nodesById[parentId].childIds)
            ? treeState.nodesById[parentId].childIds
            : [])
        : (Array.isArray(treeState.rootIds) ? treeState.rootIds : [])
      const idx = siblingIds.indexOf(tab.id)
      if (idx > 0) {
        prevSiblingId = siblingIds[idx - 1]
      }
      if (idx !== -1 && idx < siblingIds.length - 1) {
        nextSiblingId = siblingIds[idx + 1]
      }

      const siblingAnchorId = prevSiblingId != null ? prevSiblingId : nextSiblingId
      const isBefore = prevSiblingId == null && nextSiblingId != null

      recentlyClosedTabs.unshift({
        url: tabUrl,
        title: tab.title || '',
        parentId,
        prevSiblingId,
        nextSiblingId,
        siblingAnchorId,
        isBefore,
        nativeIndex: tab.index,
        timestamp: Date.now()
      })

      if (recentlyClosedTabs.length > 50) {
        recentlyClosedTabs.pop()
      }
    },

    handleRemovedTab(tabId) {
      pendingCreatedTabs.delete(tabId)
      pendingRestoreCandidates.delete(tabId)
      pendingRemovalDirty = treeStore.removeTab(tabId) || pendingRemovalDirty
      if (pendingRemovalDirty) {
        invalidateDerivedView()
      }
    },

    handleReplacedTab(addedTabId, removedTabId) {
      if (!treeStore.hasTab(removedTabId)) return false

      const { migrateMetadataCache } = require('../store/tree-persistence.js')
      migrateMetadataCache(removedTabId, addedTabId)

      const changed = treeStore.replaceTabId(removedTabId, addedTabId)
      if (changed) {
        invalidateDerivedView()
      }
      return changed
    },

    clearStalePendingCreations(allTabs) {
      const currentTabIds = new Set(allTabs.map(tab => tab.id))
      const now = Date.now()
      for (const tabId of pendingCreatedTabs.keys()) {
        if (!currentTabIds.has(tabId)) {
          pendingCreatedTabs.delete(tabId)
        }
      }
      for (const [tabId, candidate] of pendingRestoreCandidates.entries()) {
        if (!currentTabIds.has(tabId) || now - candidate.createdAt > 5000) {
          pendingRestoreCandidates.delete(tabId)
        }
      }
      while (expectedCreations.length > 0 && now - expectedCreations[0].createdAt > 5000) {
        expectedCreations.shift()
      }
    },

    getCreateChildIndex(parentTabId, tabs) {
      if (!treeStore.hasTab(parentTabId)) return null

      const items = Array.isArray(tabs) ? tabs : []
      const tabsById = new Map(items.map(tab => [tab.id, tab]))
      const parentTab = tabsById.get(parentTabId)
      if (!parentTab) return null

      const childPosition = settingsStore.get('childPosition')

      if (childPosition === 'top') {
        return parentTab.index + 1
      }

      const treeState = treeStore.exportState()
      const subtreeIds = getSubtreeIds(parentTabId, treeState)

      let maxIndex = null
      for (const tabId of subtreeIds) {
        const tab = tabsById.get(tabId)
        if (!tab || !Number.isFinite(tab.index)) continue
        maxIndex = maxIndex == null ? tab.index : Math.max(maxIndex, tab.index)
      }

      if (maxIndex == null) {
        return parentTab.index + 1
      }

      return maxIndex + 1
    },

    getCreateSiblingIndex(tabId, tabs) {
      if (!treeStore.hasTab(tabId)) return null

      const items = Array.isArray(tabs) ? tabs : []
      const tabsById = new Map(items.map(tab => [tab.id, tab]))
      const treeState = treeStore.exportState()
      const subtreeIds = getSubtreeIds(tabId, treeState)

      let maxIndex = null
      for (const subtreeId of subtreeIds) {
        const tab = tabsById.get(subtreeId)
        if (!tab || !Number.isFinite(tab.index)) continue
        maxIndex = maxIndex == null ? tab.index : Math.max(maxIndex, tab.index)
      }

      if (maxIndex == null) {
        const currentTab = tabsById.get(tabId)
        return currentTab && Number.isFinite(currentTab.index) ? currentTab.index + 1 : null
      }

      return maxIndex + 1
    },

    getCloseTargetIds(tabId) {
      if (!treeStore.hasTab(tabId)) return []
      const treeState = treeStore.exportState()
      const node = treeState.nodesById && treeState.nodesById[tabId] ? treeState.nodesById[tabId] : null
      if (!node) return []

      if (node.collapsed) {
        return getSubtreeIds(tabId, treeState)
      }

      return [tabId]
    },

    getSubtreeTargetIds(tabIds) {
      const moveIds = normalizeTopLevelMoveIds(Array.isArray(tabIds) ? tabIds : [tabIds])
      if (moveIds.length === 0) return []

      const treeState = treeStore.exportState()
      const result = []
      const seen = new Set()

      for (const tabId of moveIds) {
        for (const subtreeId of getSubtreeIds(tabId, treeState)) {
          if (seen.has(subtreeId)) continue
          seen.add(subtreeId)
          result.push(subtreeId)
        }
      }

      return result
    },

    getWorkspaceMoveRecords(tabIds) {
      const moveIds = normalizeTopLevelMoveIds(Array.isArray(tabIds) ? tabIds : [tabIds])
      if (moveIds.length === 0) return []

      const treeState = treeStore.exportState()
      const records = []

      function walk(tabId, parentId, siblingIndex) {
        const node = treeState.nodesById && treeState.nodesById[tabId] ? treeState.nodesById[tabId] : null
        if (!node) return

        records.push({
          tabId,
          parentId: Number.isFinite(parentId) ? parentId : null,
          siblingIndex,
          rootIndex: parentId == null ? siblingIndex : null,
        })

        const childIds = Array.isArray(node.childIds) ? node.childIds : []
        childIds.forEach((childId, childIndex) => walk(childId, tabId, childIndex))
      }

      moveIds.forEach((tabId, rootIndex) => walk(tabId, null, rootIndex))
      return records
    },

    getBookmarkTree(tabId, tabs) {
      if (!treeStore.hasTab(tabId)) return null
      const treeState = treeStore.exportState()
      const tabsById = new Map((Array.isArray(tabs) ? tabs : []).map(tab => [tab.id, tab]))

      function buildNode(currentId) {
        const tab = tabsById.get(currentId)
        if (!tab || !tab.url) return null
        const node = treeState.nodesById && treeState.nodesById[currentId] ? treeState.nodesById[currentId] : null
        const childIds = Array.isArray(node && node.childIds) ? node.childIds : []
        return {
          title: tab.title || tab.url,
          url: tab.url,
          collapsed: !!(node && node.collapsed),
          isFolder: !!(tab.vivExtData && tab.vivExtData.isFolder),
          children: childIds.map(buildNode).filter(Boolean),
        }
      }

      return buildNode(tabId)
    },

    restoreBookmarkTree(nodes, tabs) {
      const items = Array.isArray(nodes) ? nodes : []
      if (items.length === 0) return false

      let changed = false
      for (const item of items) {
        if (!item || !Number.isFinite(item.tabId)) continue
        changed = treeStore.ensureTab(item.tabId) || changed
      }

      for (const item of items) {
        if (!item || !Number.isFinite(item.tabId)) continue
        const parentId = Number.isFinite(item.parentId) ? item.parentId : null
        if (parentId == null) {
          changed = treeStore.moveRoot(item.tabId) || changed
        } else {
          changed = treeStore.attachTab(item.tabId, parentId) || changed
        }
        if (item.collapsed) {
          changed = treeStore.setCollapsed(item.tabId, true) || changed
        }
      }

      if (changed) {
        invalidateDerivedView()
        persistCurrentTree(tabs)
      }
      return changed
    },

    async sync(options) {
      const {
        tabs,
        contextKey,
        currentContextKey,
        activeRegularTabId,
        sourceActiveTabId,
        pinnedTabs = [],
        unpinnedTabIds = [],
      } = options

      const liveTabs = (Array.isArray(tabs) ? tabs : []).filter(tab => !closingTabIds.has(tab.id))
      const contextChanged = await ensureContext(contextKey, liveTabs, currentContextKey)
      let persistenceDirty = false
      let structuralDirty = false

      if (pendingRemovalDirty) {
        persistenceDirty = true
        structuralDirty = true
        pendingRemovalDirty = false
      }

      // Pinning removes only the parent from the regular tree. Promote its
      // children in place before repair can treat them as orphaned roots.
      for (const tab of pinnedTabs) {
        if (treeStore.removeTab(tab.id)) {
          persistenceDirty = true
          structuralDirty = true
        }
      }

      // Closing tabs are also excluded from liveTabs. Promote their children in place.
      for (const tabId of closingTabIds) {
        if (treeStore.removeTab(tabId)) {
          persistenceDirty = true
          structuralDirty = true
        }
      }

      if (treeStore.repair(liveTabs.map(tab => tab.id))) {
        persistenceDirty = true
        structuralDirty = true
      }

      const tabsById = new Map(liveTabs.map(tab => [tab.id, tab]))

      function getFirstUnpinnedRootIndex() {
        const currentTreeState = treeStore.exportState()
        const rootIds = Array.isArray(currentTreeState.rootIds) ? currentTreeState.rootIds : []
        let index = 0
        for (const rootId of rootIds) {
          const tab = tabsById.get(rootId)
          if (tab && tab.vivExtData && tab.vivExtData.pinnedFolder) {
            index += 1
          } else {
            break
          }
        }
        return index
      }

      const now = Date.now()
      for (const [candidateTabId, candidate] of pendingRestoreCandidates.entries()) {
        const candidateTab = tabsById.get(candidateTabId)
        if (!candidateTab || !treeStore.hasTab(candidateTabId) || now - candidate.createdAt > 5000) {
          pendingRestoreCandidates.delete(candidateTabId)
          continue
        }
        const resolvedUrl = getTabMatchUrl(candidateTab, null)
        if (!resolvedUrl) continue

        pendingRestoreCandidates.delete(candidateTabId)
        const matched = findClosedTabMatch(candidateTab, candidate, false)
        if (matched) {
          const attached = attachRestoredTab(candidateTabId, matched)
          persistenceDirty = attached || persistenceDirty
          structuralDirty = attached || structuralDirty
        }
      }

      for (const tab of liveTabs) {
        if (treeStore.hasTab(tab.id)) continue

        treeStore.ensureTab(tab.id)
        persistenceDirty = true
        structuralDirty = true

        const pendingCreation = pendingCreatedTabs.get(tab.id) || null
        if (!pendingCreation) continue

        const expectedCreation = pendingCreation.expectedCreation || null
        let parentId = null
        let matchedClosedTab = null
        const matchUrl = getTabMatchUrl(tab, pendingCreation)

        if (!expectedCreation) {
          matchedClosedTab = findClosedTabMatch(tab, pendingCreation, true)
          if (!matchedClosedTab && !matchUrl && recentlyClosedTabs.length > 0) {
            pendingRestoreCandidates.set(tab.id, {
              createdAt: Date.now(),
              nativeIndex: pendingCreation.nativeIndex,
            })
          }
        }

        const isTopMode = settingsStore.get('newTabPlacement') === 'top'
        const firstUnpinnedRootIndex = getFirstUnpinnedRootIndex()
        const topRootTargetIndex = firstUnpinnedRootIndex
        const rootTargetIndex = isTopMode ? topRootTargetIndex : undefined

        if (matchedClosedTab) {
          const attached = attachRestoredTab(tab.id, matchedClosedTab)
          persistenceDirty = attached || persistenceDirty
          structuralDirty = attached || structuralDirty
          pendingCreatedTabs.delete(tab.id)
          continue
        } else if (expectedCreation && expectedCreation.kind === 'child' && Number.isFinite(expectedCreation.parentTabId)) {
          parentId = expectedCreation.parentTabId
        } else if (expectedCreation && expectedCreation.kind === 'sibling' && Number.isFinite(expectedCreation.parentTabId)) {
          const siblingAnchorId = expectedCreation.parentTabId
          const siblingParentId = treeStore.getParentId(siblingAnchorId)
          const isBefore = expectedCreation.position === 'before'

          if (Number.isFinite(siblingParentId)) {
            const attached = isBefore
              ? treeStore.attachBefore(tab.id, siblingAnchorId)
              : treeStore.attachAfter(tab.id, siblingAnchorId)
            persistenceDirty = attached || persistenceDirty
            structuralDirty = attached || structuralDirty
          } else {
            const currentTreeState = treeStore.exportState()
            const rootIds = Array.isArray(currentTreeState.rootIds) ? currentTreeState.rootIds : []
            const rootIndex = rootIds.indexOf(siblingAnchorId)
            const targetIndex = rootIndex === -1 ? undefined : (isBefore ? rootIndex : rootIndex + 1)
            const moved = treeStore.moveRoot(tab.id, targetIndex)
            persistenceDirty = moved || persistenceDirty
            structuralDirty = moved || structuralDirty
          }
        } else if (expectedCreation && expectedCreation.kind === 'root') {
          treeStore.moveRoot(tab.id, rootTargetIndex)
          persistenceDirty = true
          structuralDirty = true
        } else if (pendingCreation.fromPinnedTab) {
          treeStore.moveRoot(tab.id, topRootTargetIndex)
          persistenceDirty = true
          structuralDirty = true
        } else if (!(expectedCreation && expectedCreation.kind === 'root') && !matchedClosedTab) {
          const currentTreeState = treeStore.exportState()
          const looksLikeRootStartPage = isStartPageUrl(tab.url || '')
          parentId = resolveNewTabParent({
            newTab: tab,
            activeTab: tabsById.get(pendingCreation.sourceActiveTabId || sourceActiveTabId) || null,
            treeState: currentTreeState,
            openerTabId: pendingCreation.openerTabId != null ? pendingCreation.openerTabId : tab.openerTabId,
            preferRoot: looksLikeRootStartPage,
          })
          if (parentId == null && isTopMode) {
            treeStore.moveRoot(tab.id, topRootTargetIndex)
            persistenceDirty = true
            structuralDirty = true
          }
        }

        if (parentId != null) {
          const childPosition = settingsStore.get('childPosition')
          const attached = treeStore.attachTab(tab.id, parentId, childPosition === 'top' ? 0 : undefined)
          persistenceDirty = attached || persistenceDirty
          structuralDirty = attached || structuralDirty
        }

        pendingCreatedTabs.delete(tab.id)
      }

      // Unpinning is not a creation event. Place these tabs explicitly, keeping
      // their pinned-strip order and leaving previously promoted children alone.
      let unpinnedRootIndex = getFirstUnpinnedRootIndex()
      const unpinAtTop = settingsStore.get('newTabPlacement') === 'top'
      for (const tabId of unpinnedTabIds) {
        if (!tabsById.has(tabId)) continue
        if (treeStore.moveRoot(tabId, unpinAtTop ? unpinnedRootIndex++ : undefined)) {
          persistenceDirty = true
          structuralDirty = true
        }
      }

      if (activeRegularTabId != null) {
        persistenceDirty = treeStore.expandAncestors(activeRegularTabId) || persistenceDirty
      }

      if (!contextChanged && !persistenceDirty && !structuralDirty && cachedDerivedView && cachedDerivedView.contextKey === contextKey) {
        const restored = restoreDerivedViewFromCache(liveTabs)
        if (restored) {
          return {
            treeTabs: restored.treeTabs,
            treeContextKey: contextKey,
            fullTreeOrderIds: restored.fullTreeOrderIds,
            parentById: restored.parentById,
            structuralDirty: false,
          }
        }
      }

      const treeState = treeStore.exportState()
      const { treeTabs, fullTreeOrderIds, parentById } = buildDerivedSnapshot(liveTabs, treeState)

      if (contextChanged || persistenceDirty) {
        persistCurrentTree(liveTabs)
      }

      cachedDerivedView = createDerivedViewCache(contextKey, liveTabs, treeTabs, fullTreeOrderIds, parentById)

      return {
        treeTabs,
        treeContextKey: contextKey,
        fullTreeOrderIds,
        parentById,
        structuralDirty,
      }
    },

    toggleCollapsed(tabId, activeTabId, tabs) {
      const treeState = treeStore.exportState()
      const node = treeState.nodesById && treeState.nodesById[tabId] ? treeState.nodesById[tabId] : null
      const willCollapse = !!(node && !node.collapsed)
      const shouldActivateParent = willCollapse
        && Number.isFinite(activeTabId)
        && activeTabId !== tabId
        && isDescendantOf(activeTabId, tabId, treeState)

      if (!treeStore.toggleCollapsed(tabId)) return false

      const nextTreeState = treeStore.exportState()
      const { treeTabs, fullTreeOrderIds, parentById } = buildDerivedSnapshot(tabs, nextTreeState)
      const currentTreeState = treeStore.getState()
      const contextKey = currentTreeState.contextKey
      cachedDerivedView = createDerivedViewCache(contextKey, tabs, treeTabs, fullTreeOrderIds, parentById)
      scheduleDebouncedPersist(tabs, 400)

      return {
        activateTabId: shouldActivateParent ? tabId : null,
        treeTabs,
      }
    },

    collapseAll(activeTabId, tabs) {
      const treeState = treeStore.exportState()
      let activateTabId = null

      if (Number.isFinite(activeTabId)) {
        const ancestors = getAncestorIds(activeTabId, treeState)
        const collapsibleAncestors = ancestors.filter(id => {
          const node = treeState.nodesById && treeState.nodesById[id] ? treeState.nodesById[id] : null
          return !!(node && Array.isArray(node.childIds) && node.childIds.length > 0)
        })
        activateTabId = collapsibleAncestors.length ? collapsibleAncestors[collapsibleAncestors.length - 1] : null
      }

      if (!treeStore.collapseAll()) return false

      const nextTreeState = treeStore.exportState()
      const { treeTabs, fullTreeOrderIds, parentById } = buildDerivedSnapshot(tabs, nextTreeState)
      const currentTreeState = treeStore.getState()
      const contextKey = currentTreeState.contextKey
      cachedDerivedView = createDerivedViewCache(contextKey, tabs, treeTabs, fullTreeOrderIds, parentById)
      scheduleDebouncedPersist(tabs, 400)

      return {
        activateTabId,
        treeTabs,
      }
    },

    async moveTab(tabId, targetId, position, tabs) {
      if (!['before', 'inside', 'after'].includes(position)) return false
      if (!treeStore.hasTab(tabId) || !treeStore.hasTab(targetId)) return false
      if (tabId === targetId) return false

      const treeState = treeStore.exportState()
      if (isDescendantOf(targetId, tabId, treeState)) {
        return false
      }

      let changed = false
      if (position === 'before') {
        changed = treeStore.attachBefore(tabId, targetId)
      } else if (position === 'after') {
        changed = treeStore.attachAfter(tabId, targetId)
      } else {
        changed = treeStore.attachTab(tabId, targetId)
        if (changed) {
          treeStore.setCollapsed(targetId, false)
        }
      }

      if (!changed) return false
      invalidateDerivedView()
      persistCurrentTree(tabs)
      return {
        parentId: treeStore.getParentId(tabId),
      }
    },

    async moveTabs(tabIds, targetId, position, tabs) {
      if (!['before', 'inside', 'after'].includes(position)) return false

      const moveIds = normalizeTopLevelMoveIds(tabIds)
      if (moveIds.length === 0) return false
      if (!treeStore.hasTab(targetId)) return false
      if (moveIds.includes(targetId)) return false

      const treeState = treeStore.exportState()
      for (const tabId of moveIds) {
        if (isDescendantOf(targetId, tabId, treeState)) {
          return false
        }
      }

      const orderedMoveIds = position === 'after'
        ? moveIds.slice().reverse()
        : moveIds.slice()

      let changed = false
      for (const tabId of orderedMoveIds) {
        if (position === 'before') {
          changed = treeStore.attachBefore(tabId, targetId) || changed
          continue
        }

        if (position === 'after') {
          changed = treeStore.attachAfter(tabId, targetId) || changed
          continue
        }

        changed = treeStore.attachTab(tabId, targetId) || changed
      }

      if (position === 'inside' && changed) {
        treeStore.setCollapsed(targetId, false)
      }

      if (!changed) return false
      invalidateDerivedView()
      persistCurrentTree(tabs)
      return {
        movedIds: moveIds,
        parentId: position === 'inside' ? targetId : treeStore.getParentId(moveIds[0]),
      }
    },

    async moveTabsToTop(tabIds, tabs) {
      const moveIds = normalizeTopLevelMoveIds(Array.isArray(tabIds) ? tabIds : [tabIds])
      if (moveIds.length === 0) return false

      const treeState = treeStore.exportState()
      const rootIds = treeState.rootIds || []
      const tabsById = new Map((Array.isArray(tabs) ? tabs : []).map(t => [t.id, t]))

      const firstUnpinnedRootTabId = rootIds.find(id => {
        if (moveIds.includes(id)) return false
        const t = tabsById.get(id)
        return !(t && t.vivExtData && t.vivExtData.pinnedFolder)
      })

      let changed = false
      if (firstUnpinnedRootTabId != null) {
        for (const tabId of moveIds) {
          changed = treeStore.attachBefore(tabId, firstUnpinnedRootTabId) || changed
        }
      } else {
        const lastPinnedFolderId = rootIds.slice().reverse().find(id => {
          if (moveIds.includes(id)) return false
          const t = tabsById.get(id)
          return !!(t && t.vivExtData && t.vivExtData.pinnedFolder)
        })

        if (lastPinnedFolderId != null) {
          const orderedMoveIds = moveIds.slice().reverse()
          for (const tabId of orderedMoveIds) {
            changed = treeStore.attachAfter(tabId, lastPinnedFolderId) || changed
          }
        } else {
          for (let i = 0; i < moveIds.length; i += 1) {
            changed = treeStore.moveRoot(moveIds[i], i) || changed
          }
        }
      }

      if (!changed) return false
      invalidateDerivedView()
      persistCurrentTree(tabs)
      return { movedIds: moveIds }
    },

    async moveTabsToBottom(tabIds, tabs) {
      const moveIds = normalizeTopLevelMoveIds(Array.isArray(tabIds) ? tabIds : [tabIds])
      if (moveIds.length === 0) return false

      const treeState = treeStore.exportState()
      const rootIds = treeState.rootIds || []
      const lastRootId = rootIds.slice().reverse().find(id => !moveIds.includes(id))

      let changed = false
      if (lastRootId != null) {
        const orderedMoveIds = moveIds.slice().reverse()
        for (const tabId of orderedMoveIds) {
          changed = treeStore.attachAfter(tabId, lastRootId) || changed
        }
      } else {
        for (let i = 0; i < moveIds.length; i += 1) {
          changed = treeStore.moveRoot(moveIds[i], undefined) || changed
        }
      }

      if (!changed) return false
      invalidateDerivedView()
      persistCurrentTree(tabs)
      return { movedIds: moveIds }
    },

    markClosingTab,
    isClosing,

    getParentId(tabId) {
      return treeStore.getParentId(tabId)
    },
    getState() {
      return treeStore.exportState()
    },
  }
}

module.exports = { createTreeController }
