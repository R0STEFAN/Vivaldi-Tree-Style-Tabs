const { settingsStore } = require('../store/settings-store.js')
const { createTreeController } = require('../controllers/tree-controller.js')
const { createNativeReconcile } = require('../controllers/native-reconcile.js')
const { generateFolderPageUrl } = require('../ui/folder-page.js')
const { groupTabsWithAI, getProviderConfig } = require('../services/ai-api.js')

const TREE_NAMESPACE_KEY = 'svbTree'

const lastFolderUrlUpdates = new Map()

function createTreeNodeId() {
  return `svb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function createInitialState() {
  return {
    ready: false,
    windowId: null,
    activeTabId: null,
    activeWorkspaceId: null,
    filteredByWorkspace: false,
    outsideWorkspace: false,
    hasTabsOutsideWorkspace: false,
    canCloseVisibleTabs: true,
    pinnedTabs: [],
    tabs: [],
    treeTabs: [],
    treeContextKey: null,
    workspaces: [],
    savedBookmarkTrees: [],
  }
}

function sortTabs(tabs) {
  return tabs.slice().sort((a, b) => a.index - b.index)
}

function getTilingId(tab) {
  return tab && tab.vivExtData && tab.vivExtData.tiling && tab.vivExtData.tiling.id
    ? String(tab.vivExtData.tiling.id)
    : ''
}

function getTabColorKey(tab) {
  return tab && tab.vivExtData && typeof tab.vivExtData.tabColor === 'string'
    ? tab.vivExtData.tabColor
    : ''
}

function parseVivExtData(value) {
  if (!value) return null
  if (typeof value === 'object') return value
  if (typeof value !== 'string') return null
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch (_) {
    return null
  }
}

function stableSerialize(value) {
  if (Array.isArray(value)) {
    return `[${value.map(item => stableSerialize(item)).join(',')}]`
  }

  if (value && typeof value === 'object') {
    const entries = Object.keys(value)
      .sort()
      .map(key => `${JSON.stringify(key)}:${stableSerialize(value[key])}`)
    return `{${entries.join(',')}}`
  }

  return JSON.stringify(value)
}

function getVivExtDataSignature(tab) {
  const vivExtData = parseVivExtData(tab && tab.vivExtData)
  return vivExtData ? stableSerialize(vivExtData) : ''
}

function areTabsEquivalent(previousTabs, nextTabs) {
  const previous = Array.isArray(previousTabs) ? previousTabs : []
  const next = Array.isArray(nextTabs) ? nextTabs : []
  if (previous.length !== next.length) return false

  for (let index = 0; index < next.length; index += 1) {
    const left = previous[index]
    const right = next[index]
    if (!left || !right) return false
    if (left.id !== right.id) return false
    if (left.index !== right.index) return false
    if (!!left.active !== !!right.active) return false
    if (!!left.pinned !== !!right.pinned) return false
    if (!!left.hidden !== !!right.hidden) return false
    if (left.workspaceId !== right.workspaceId) return false
    if (left.title !== right.title) return false
    if (left.url !== right.url) return false
    if (left.favIconUrl !== right.favIconUrl) return false
    if (!!left.loading !== !!right.loading) return false
    if (!!left.muted !== !!right.muted) return false
    if (!!left.audible !== !!right.audible) return false
    if (!!left.discarded !== !!right.discarded) return false
    if (getTilingId(left) !== getTilingId(right)) return false
    if (getTabColorKey(left) !== getTabColorKey(right)) return false
    if (getVivExtDataSignature(left) !== getVivExtDataSignature(right)) return false
  }

  return true
}

function areAncestorListsEqual(previousAncestors, nextAncestors) {
  const previous = Array.isArray(previousAncestors) ? previousAncestors : []
  const next = Array.isArray(nextAncestors) ? nextAncestors : []
  if (previous.length !== next.length) return false
  for (let index = 0; index < next.length; index += 1) {
    if (previous[index] !== next[index]) return false
  }
  return true
}

function areTreeTabsEquivalent(previousTreeTabs, nextTreeTabs) {
  const previous = Array.isArray(previousTreeTabs) ? previousTreeTabs : []
  const next = Array.isArray(nextTreeTabs) ? nextTreeTabs : []
  if (previous.length !== next.length) return false

  for (let index = 0; index < next.length; index += 1) {
    const left = previous[index]
    const right = next[index]
    if (!left || !right) return false
    if (left.id !== right.id) return false
    if (left.depth !== right.depth) return false
    if (left.visibleIndex !== right.visibleIndex) return false
    if ((left.parentId ?? null) !== (right.parentId ?? null)) return false
    if (!!left.hasChildren !== !!right.hasChildren) return false
    if (!!left.collapsed !== !!right.collapsed) return false
    if ((left.childCount || 0) !== (right.childCount || 0)) return false
    if ((left.subtreeSize || 1) !== (right.subtreeSize || 1)) return false
    if ((left.visibleBranchSize || 1) !== (right.visibleBranchSize || 1)) return false
    if (!areAncestorListsEqual(left.ancestorIds, right.ancestorIds)) return false
    if (!areTabsEquivalent([left.tab], [right.tab])) return false
  }

  return true
}

function areWorkspacesEquivalent(previousWorkspaces, nextWorkspaces) {
  const previous = Array.isArray(previousWorkspaces) ? previousWorkspaces : []
  const next = Array.isArray(nextWorkspaces) ? nextWorkspaces : []
  if (previous.length !== next.length) return false

  for (let index = 0; index < next.length; index += 1) {
    const left = previous[index]
    const right = next[index]
    if (!left || !right) return false
    if (Number(left.id) !== Number(right.id)) return false
    if (String(left.name || '') !== String(right.name || '')) return false
    if (String(left.icon || '') !== String(right.icon || '')) return false
  }

  return true
}

function areSavedBookmarkTreesEquivalent(previousTrees, nextTrees) {
  const previous = Array.isArray(previousTrees) ? previousTrees : []
  const next = Array.isArray(nextTrees) ? nextTrees : []
  if (previous.length !== next.length) return false

  for (let index = 0; index < next.length; index += 1) {
    const left = previous[index]
    const right = next[index]
    if (!left || !right) return false
    if (String(left.id) !== String(right.id)) return false
    if (String(left.title || '') !== String(right.title || '')) return false
  }

  return true
}

function stabilizeTabsByPanelOrder(tabs, treeTabs) {
  const items = Array.isArray(tabs) ? tabs.slice() : []
  const previousOrder = new Map(
    (Array.isArray(treeTabs) ? treeTabs : []).map((item, index) => [item.id, index])
  )

  return items.sort((left, right) => {
    const leftOrder = previousOrder.has(left.id) ? previousOrder.get(left.id) : null
    const rightOrder = previousOrder.has(right.id) ? previousOrder.get(right.id) : null

    if (leftOrder != null || rightOrder != null) {
      if (leftOrder == null) return 1
      if (rightOrder == null) return -1
      if (leftOrder !== rightOrder) return leftOrder - rightOrder
    }

    return left.index - right.index
  })
}

function reuseEquivalentStateSlices(currentState, patch) {
  const nextPatch = { ...patch }

  if ('pinnedTabs' in nextPatch && areTabsEquivalent(currentState.pinnedTabs, nextPatch.pinnedTabs)) {
    nextPatch.pinnedTabs = currentState.pinnedTabs
  }

  if ('tabs' in nextPatch && areTabsEquivalent(currentState.tabs, nextPatch.tabs)) {
    nextPatch.tabs = currentState.tabs
  }

  if ('treeTabs' in nextPatch && areTreeTabsEquivalent(currentState.treeTabs, nextPatch.treeTabs)) {
    nextPatch.treeTabs = currentState.treeTabs
  }

  if ('workspaces' in nextPatch && areWorkspacesEquivalent(currentState.workspaces, nextPatch.workspaces)) {
    nextPatch.workspaces = currentState.workspaces
  }

  if ('savedBookmarkTrees' in nextPatch && areSavedBookmarkTreesEquivalent(currentState.savedBookmarkTrees, nextPatch.savedBookmarkTrees)) {
    nextPatch.savedBookmarkTrees = currentState.savedBookmarkTrees
  }

  return nextPatch
}

function tabHasWorkspace(tab) {
  return tab && tab.workspaceId != null
}

function deriveContextFromActiveTab(allTabs) {
  const activeTab = allTabs.find(tab => tab.active) || null
  const hasWorkspaceTabs = allTabs.some(tab => tab.workspaceId != null)

  // 1. Primary ground truth: the active tab
  if (activeTab && hasWorkspaceTabs) {
    const activeWorkspaceId = activeTab.workspaceId ?? null
    return {
      activeTab,
      activeWorkspaceId,
      outsideWorkspace: activeWorkspaceId == null,
      filteredByWorkspace: true,
      visibleTabs: null,
    }
  }

  // 2. Secondary: visible tabs (useful during transitions or when no tab is clearly active)
  const visibleTabs = allTabs.filter(tab => !tab.hidden)
  if (visibleTabs.length > 0 && hasWorkspaceTabs) {
    const visibleWorkspaceIds = Array.from(new Set(
      visibleTabs.map(tab => tab.workspaceId ?? null)
    ))

    if (visibleWorkspaceIds.length === 1) {
      const visibleWorkspaceId = visibleWorkspaceIds[0]
      const visibleActiveTab = visibleTabs.find(tab => tab.active) || visibleTabs[0] || activeTab

      return {
        activeTab: visibleActiveTab || null,
        activeWorkspaceId: visibleWorkspaceId,
        outsideWorkspace: visibleWorkspaceId == null,
        filteredByWorkspace: true,
        visibleTabs,
      }
    }
  }

  // 3. Fallback
  const activeWorkspaceId = activeTab && activeTab.workspaceId != null ? activeTab.workspaceId : null
  const outsideWorkspace = activeWorkspaceId == null && hasWorkspaceTabs

  return {
    activeTab,
    activeWorkspaceId,
    outsideWorkspace,
    filteredByWorkspace: activeWorkspaceId != null || outsideWorkspace,
    visibleTabs: null,
  }
}

// Build context from Vivaldi's native active-workspace id (the source of
// truth). Unlike deriveContextFromActiveTab this works for empty workspaces,
// where there is no tab to infer from.
function deriveContextFromNativeWorkspace(allTabs, nativeWorkspaceId) {
  const activeTab = allTabs.find(tab => tab.active) || null
  const hasWorkspaceTabs = allTabs.some(tab => tab.workspaceId != null)
  const activeWorkspaceId = nativeWorkspaceId == null ? null : Number(nativeWorkspaceId)
  return {
    activeTab,
    activeWorkspaceId,
    outsideWorkspace: activeWorkspaceId == null && hasWorkspaceTabs,
    filteredByWorkspace: activeWorkspaceId != null || hasWorkspaceTabs,
    visibleTabs: null,
  }
}

function getVisibleTabsForContext(allTabs, context) {
  if (context.outsideWorkspace) {
    return allTabs.filter(tab => tab.workspaceId == null)
  }

  if (context.activeWorkspaceId == null) {
    return allTabs
  }

  return allTabs.filter(tab => tab.workspaceId === context.activeWorkspaceId)
}

function isTabInContext(tab, context) {
  if (!tab) return false

  if (context.outsideWorkspace) {
    return tab.workspaceId == null
  }

  if (context.activeWorkspaceId == null) {
    return true
  }

  return tab.workspaceId === context.activeWorkspaceId
}

function getCreateVivExtDataForState(state) {
  if (!state.filteredByWorkspace || state.outsideWorkspace) {
    return null
  }

  if (state.activeWorkspaceId == null) {
    return null
  }

  return {
    workspaceId: state.activeWorkspaceId,
  }
}

function getCreateVivExtDataForChild(state, parentTabId) {
  const base = getCreateVivExtDataForState(state)
  const allTabs = state.pinnedTabs.concat(state.tabs)
  const parentTab = allTabs.find(tab => tab.id === parentTabId) || null
  const parentVivExtData = parentTab && parentTab.vivExtData && typeof parentTab.vivExtData === 'object'
    ? parentTab.vivExtData
    : null

  if (parentVivExtData && typeof parentVivExtData.group !== 'undefined' && parentVivExtData.group != null) {
    return {
      ...(base || {}),
      group: parentVivExtData.group,
    }
  }

  return base
}

function normalizeUniqueIds(values) {
  const seen = new Set()
  const result = []
  for (const value of Array.isArray(values) ? values : []) {
    const tabId = Number(value)
    if (!Number.isFinite(tabId) || seen.has(tabId)) continue
    seen.add(tabId)
    result.push(tabId)
  }
  return result
}

function normalizeTabColor(colorKey) {
  const value = typeof colorKey === 'string' ? colorKey.trim().toLowerCase() : ''
  const allowed = new Set(['rose', 'amber', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink'])
  return allowed.has(value) ? value : ''
}

function createTabStore(api) {
  let state = createInitialState()
  let unsubs = []
  const listeners = new Set()
  const treeController = createTreeController(api)
  const nativeReconcile = createNativeReconcile(api)
  let contextLock = null
  let pendingActiveRepairTabId = null
  const pendingPreactivatedCloseTimers = new Map()
  let pendingNativeReconcileReason = null
  let bookmarkSyncTimer = null
  let statusSyncTimer = null
  const pendingStatusUpdates = new Map()
  let scheduledSyncTimer = null
  let scheduledSyncOptions = null
  let scheduledSyncReason = null
  let scheduledSyncPromise = null
  let scheduledSyncResolve = null
  let scheduledSyncReject = null
  const reconciledContextKeys = new Set()
  const pendingDeletedBookmarkTreeIds = new Set()

  function mergeSyncOptions(currentOptions, nextOptions) {
    const base = currentOptions ? { ...currentOptions } : {}
    if (!nextOptions || typeof nextOptions !== 'object') return base

    if ('preserveContext' in nextOptions) {
      if ('preserveContext' in base) {
        base.preserveContext = !!(base.preserveContext && nextOptions.preserveContext)
      } else {
        base.preserveContext = !!nextOptions.preserveContext
      }
    }

    if (Number.isFinite(nextOptions.activeRegularTabIdOverride)) {
      base.activeRegularTabIdOverride = nextOptions.activeRegularTabIdOverride
    }

    return base
  }

  function finalizeScheduledSync(error) {
    const reject = scheduledSyncReject
    const resolve = scheduledSyncResolve
    scheduledSyncPromise = null
    scheduledSyncResolve = null
    scheduledSyncReject = null
    if (error) {
      if (reject) reject(error)
      return
    }
    if (resolve) resolve()
  }

  function scheduleSync(options = {}, reason = 'event', delay = 0) {
    if (statusSyncTimer) {
      clearTimeout(statusSyncTimer)
      statusSyncTimer = null
    }
    pendingStatusUpdates.clear()
    scheduledSyncOptions = mergeSyncOptions(scheduledSyncOptions, options)
    scheduledSyncReason = reason || scheduledSyncReason || 'event'

    if (!scheduledSyncPromise) {
      scheduledSyncPromise = new Promise((resolve, reject) => {
        scheduledSyncResolve = resolve
        scheduledSyncReject = reject
      })
    }

    if (scheduledSyncTimer) {
      clearTimeout(scheduledSyncTimer)
    }

    scheduledSyncTimer = setTimeout(() => {
      scheduledSyncTimer = null
      const nextOptions = scheduledSyncOptions || {}
      const nextReason = scheduledSyncReason || 'event'
      scheduledSyncOptions = null
      scheduledSyncReason = null
      syncTabs(nextOptions, nextReason)
        .then(() => finalizeScheduledSync(null))
        .catch(error => finalizeScheduledSync(error))
    }, Math.max(0, delay))

    return scheduledSyncPromise
  }

  function emit() {
    for (const listener of listeners) listener(state)
  }

  function setState(patch) {
    const nextPatch = reuseEquivalentStateSlices(state, patch)
    const nextState = { ...state, ...nextPatch }
    if (
      nextState.ready === state.ready
      && nextState.windowId === state.windowId
      && nextState.activeTabId === state.activeTabId
      && nextState.activeWorkspaceId === state.activeWorkspaceId
      && nextState.filteredByWorkspace === state.filteredByWorkspace
      && nextState.outsideWorkspace === state.outsideWorkspace
      && nextState.canCloseVisibleTabs === state.canCloseVisibleTabs
      && nextState.pinnedTabs === state.pinnedTabs
      && nextState.tabs === state.tabs
      && nextState.treeTabs === state.treeTabs
      && nextState.treeContextKey === state.treeContextKey
      && nextState.workspaces === state.workspaces
      && nextState.savedBookmarkTrees === state.savedBookmarkTrees
    ) {
      return false
    }
    state = nextState
    emit()
    return true
  }

  function createContextSnapshot() {
    return {
      activeWorkspaceId: state.activeWorkspaceId,
      outsideWorkspace: state.outsideWorkspace,
      filteredByWorkspace: state.filteredByWorkspace,
    }
  }

  function isSameContext(a, b) {
    return !!a
      && !!b
      && a.activeWorkspaceId === b.activeWorkspaceId
      && a.outsideWorkspace === b.outsideWorkspace
      && a.filteredByWorkspace === b.filteredByWorkspace
  }

  function lockCurrentContext() {
    if (!state.filteredByWorkspace) return
    contextLock = {
      context: createContextSnapshot(),
      expiresAt: Date.now() + 800,
    }
  }

  function getLockedContext() {
    if (!contextLock) return null
    if (Date.now() > contextLock.expiresAt) {
      contextLock = null
      return null
    }
    return contextLock.context
  }

  function releaseContextLock() {
    contextLock = null
  }

  function getPanelOrderIds() {
    return state.pinnedTabs.map(tab => tab.id).concat(state.treeTabs.map(item => item.id))
  }

  function getAllVisibleTabs() {
    return state.pinnedTabs.concat(state.tabs)
  }

  function getActionTargetIds(tabId, selectedIds) {
    const targetId = Number(tabId)
    if (!Number.isFinite(targetId)) return []
    const visibleIds = new Set(getPanelOrderIds())
    const normalizedSelectedIds = normalizeUniqueIds(selectedIds).filter(id => visibleIds.has(id))
    if (normalizedSelectedIds.includes(targetId) && normalizedSelectedIds.length > 1) {
      return normalizedSelectedIds
    }
    return [targetId]
  }

  function getTreeActionTargetIds(tabId, selectedIds) {
    return treeController.getSubtreeTargetIds(getActionTargetIds(tabId, selectedIds))
  }

  function getTabById(tabId) {
    return getAllVisibleTabs().find(tab => tab.id === tabId) || null
  }

  function markTabsPreactivatedBeforeClose(tabIds) {
    for (const tabId of tabIds) {
      const previousTimer = pendingPreactivatedCloseTimers.get(tabId)
      if (previousTimer) clearTimeout(previousTimer)
      const timer = setTimeout(() => pendingPreactivatedCloseTimers.delete(tabId), 1500)
      if (timer && typeof timer.unref === 'function') timer.unref()
      pendingPreactivatedCloseTimers.set(tabId, timer)
    }
  }

  function consumePreactivatedClose(tabId) {
    const timer = pendingPreactivatedCloseTimers.get(tabId)
    if (!timer) return false
    clearTimeout(timer)
    pendingPreactivatedCloseTimers.delete(tabId)
    return true
  }

  function clearPreactivatedCloseMarks(tabIds) {
    for (const tabId of tabIds) {
      const timer = pendingPreactivatedCloseTimers.get(tabId)
      if (timer) clearTimeout(timer)
      pendingPreactivatedCloseTimers.delete(tabId)
    }
  }

  function getActivationTargetBeforeClose(targetIds) {
    const activeTabId = state.activeTabId
    if (!Number.isFinite(activeTabId)) return null

    const closeIds = new Set(normalizeUniqueIds(targetIds))
    if (!closeIds.has(activeTabId)) return null

    const activateAfterClose = settingsStore.get('activateAfterClose')
    const adaptiveActivation = settingsStore.get('adaptiveActivation')

    if (adaptiveActivation) {
      const activeTreeItem = state.treeTabs.find(item => item.id === activeTabId)
      if (activeTreeItem) {
        const parentId = activeTreeItem.parentId
        const siblings = state.treeTabs.filter(item => item.parentId === parentId && !closeIds.has(item.id))
        const activeIndexInTree = state.treeTabs.indexOf(activeTreeItem)

        // Check if there are unclosed children under this active tab
        const unclosedChildren = state.treeTabs.filter(item => item.parentId === activeTabId && !closeIds.has(item.id))

        if (unclosedChildren.length > 0 && activateAfterClose === 'below') {
          return unclosedChildren[0].id
        }

        if (siblings.length > 0) {
          // Rule: Sibling prioritization
          if (activateAfterClose === 'below') {
            // Try sibling BELOW
            const siblingBelow = siblings.find(s => state.treeTabs.indexOf(s) > activeIndexInTree)
            if (siblingBelow) return siblingBelow.id
            // Bounce: Try sibling ABOVE
            const siblingAbove = siblings.slice().reverse().find(s => state.treeTabs.indexOf(s) < activeIndexInTree)
            if (siblingAbove) return siblingAbove.id
          } else {
            // Default: Try sibling ABOVE
            const siblingAbove = siblings.slice().reverse().find(s => state.treeTabs.indexOf(s) < activeIndexInTree)
            if (siblingAbove) return siblingAbove.id
            // Bounce: Try sibling BELOW
            const siblingBelow = siblings.find(s => state.treeTabs.indexOf(s) > activeIndexInTree)
            if (siblingBelow) return siblingBelow.id
          }
        }

        if (unclosedChildren.length > 0) {
          return unclosedChildren[0].id
        }

        // If no sibling/children, walk up ancestors to find the nearest non-closed parent
        let ancestorId = parentId
        while (Number.isFinite(ancestorId)) {
          if (!closeIds.has(ancestorId)) {
            return ancestorId
          }
          const ancestorItem = state.treeTabs.find(item => item.id === ancestorId)
          ancestorId = ancestorItem ? ancestorItem.parentId : null
        }
      }
    }

    const orderIds = getPanelOrderIds()
    const activeIndex = orderIds.indexOf(activeTabId)
    if (activeIndex < 0) return null

    if (activateAfterClose === 'below') {
      // Try to find the first non-closed tab BELOW
      for (let index = activeIndex + 1; index < orderIds.length; index += 1) {
        if (!closeIds.has(orderIds[index])) return orderIds[index]
      }
      // Fallback to ABOVE if no tab found below
      for (let index = activeIndex - 1; index >= 0; index -= 1) {
        if (!closeIds.has(orderIds[index])) return orderIds[index]
      }
    } else {
      // Default: Try to find the first non-closed tab ABOVE
      for (let index = activeIndex - 1; index >= 0; index -= 1) {
        if (!closeIds.has(orderIds[index])) return orderIds[index]
      }
      // Fallback to BELOW if no tab found above
      for (let index = activeIndex + 1; index < orderIds.length; index += 1) {
        if (!closeIds.has(orderIds[index])) return orderIds[index]
      }
    }

    return null
  }

  function getActivationTargetForHibernate(targetId) {
    const activeTabId = Number.isFinite(targetId) ? targetId : state.activeTabId
    if (!Number.isFinite(activeTabId)) return null

    // Collect all descendants of activeTabId so we never switch to them
    const excludedIds = new Set([activeTabId])
    if (treeController && typeof treeController.getSubtreeTargetIds === 'function') {
      for (const id of treeController.getSubtreeTargetIds(activeTabId)) {
        excludedIds.add(id)
      }
    }
    for (const item of state.treeTabs) {
      if (item.ancestorIds && item.ancestorIds.includes(activeTabId)) {
        excludedIds.add(item.id)
      }
    }

    const activateAfterClose = settingsStore.get('activateAfterClose') || 'above'
    const activeTreeItem = state.treeTabs.find(item => item.id === activeTabId)

    if (activeTreeItem) {
      const parentId = activeTreeItem.parentId
      const activeIndexInTree = state.treeTabs.indexOf(activeTreeItem)

      // 1. Prioritize sibling tabs at the same hierarchy level
      const siblings = state.treeTabs.filter(item => item.parentId === parentId && !excludedIds.has(item.id))

      if (siblings.length > 0) {
        if (activateAfterClose === 'below') {
          const siblingBelow = siblings.find(s => state.treeTabs.indexOf(s) > activeIndexInTree)
          if (siblingBelow) return siblingBelow.id
          const siblingAbove = siblings.slice().reverse().find(s => state.treeTabs.indexOf(s) < activeIndexInTree)
          if (siblingAbove) return siblingAbove.id
        } else {
          const siblingAbove = siblings.slice().reverse().find(s => state.treeTabs.indexOf(s) < activeIndexInTree)
          if (siblingAbove) return siblingAbove.id
          const siblingBelow = siblings.find(s => state.treeTabs.indexOf(s) > activeIndexInTree)
          if (siblingBelow) return siblingBelow.id
        }
      }

      // 2. If no siblings at this level, find nearest non-excluded ancestor higher in the hierarchy
      let ancestorId = parentId
      while (Number.isFinite(ancestorId)) {
        if (!excludedIds.has(ancestorId)) {
          const ancestorItem = state.treeTabs.find(item => item.id === ancestorId)
          if (ancestorItem) return ancestorId
        }
        const ancestorItem = state.treeTabs.find(item => item.id === ancestorId)
        ancestorId = ancestorItem ? ancestorItem.parentId : null
      }
    }

    // 3. Fallback: Any other visible non-descendant tab in panel order (e.g. pinned tabs or other branches)
    const orderIds = getPanelOrderIds()
    const activeIndex = orderIds.indexOf(activeTabId)

    if (activeIndex >= 0) {
      if (activateAfterClose === 'below') {
        for (let i = activeIndex + 1; i < orderIds.length; i++) {
          if (!excludedIds.has(orderIds[i])) return orderIds[i]
        }
        for (let i = activeIndex - 1; i >= 0; i--) {
          if (!excludedIds.has(orderIds[i])) return orderIds[i]
        }
      } else {
        for (let i = activeIndex - 1; i >= 0; i--) {
          if (!excludedIds.has(orderIds[i])) return orderIds[i]
        }
        for (let i = activeIndex + 1; i < orderIds.length; i++) {
          if (!excludedIds.has(orderIds[i])) return orderIds[i]
        }
      }
    }

    // 4. Ultimate fallback: if no other non-descendant tabs exist in the window
    for (const id of orderIds) {
      if (id !== activeTabId) return id
    }

    return null
  }

  async function activateBeforeCloseIfNeeded(targetIds, options = {}) {
    const activateTabId = options.forHibernate
      ? getActivationTargetForHibernate(targetIds[0])
      : getActivationTargetBeforeClose(targetIds)
    if (!Number.isFinite(activateTabId)) return
    pendingActiveRepairTabId = null

    let resolveActivation
    const activationEvent = new Promise(resolve => { resolveActivation = resolve })
    const unsubscribe = api.onActivated
      ? api.onActivated(activeInfo => {
        if (activeInfo && activeInfo.tabId === activateTabId) resolveActivation(true)
      })
      : () => {}
    let activationTimeout

    try {
      await api.activateTab(activateTabId)
      const tabs = await api.getTabs(state.windowId)
      if (tabs.some(tab => tab.id === activateTabId && tab.active)) return

      const activated = await Promise.race([
        activationEvent,
        new Promise(resolve => {
          activationTimeout = setTimeout(() => resolve(false), 1500)
          if (activationTimeout && typeof activationTimeout.unref === 'function') activationTimeout.unref()
        }),
      ])
      if (!activated) {
        const latestTabs = await api.getTabs(state.windowId)
        if (!latestTabs.some(tab => tab.id === activateTabId && tab.active)) {
          throw new Error(`Tab ${activateTabId} did not become active before closing the current tab`)
        }
      }
    } finally {
      if (activationTimeout) clearTimeout(activationTimeout)
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }

  async function closeTabIds(tabIds) {
    const targetIds = normalizeUniqueIds(tabIds)
    if (targetIds.length === 0) return
    
    const allIds = state.pinnedTabs.map(tab => tab.id).concat(state.tabs.map(tab => tab.id))
    if (allIds.length <= 1) return
    
    const validTargetIds = targetIds.filter(tabId => allIds.includes(tabId))
    if (validTargetIds.length === 0) return
    if (validTargetIds.length >= allIds.length) return

    pendingNativeReconcileReason = 'close'
    lockCurrentContext()
    await activateBeforeCloseIfNeeded(validTargetIds)
    markTabsPreactivatedBeforeClose(validTargetIds)
    if (typeof treeController.recordClosedTab === 'function') {
      for (const id of validTargetIds) {
        const closingTab = getTabById(id)
        if (closingTab) {
          treeController.recordClosedTab(closingTab)
        }
      }
    }
    if (typeof treeController.markClosingTab === 'function') {
      treeController.markClosingTab(validTargetIds)
    }
    const closingSet = new Set(validTargetIds)
    const nextTabs = state.tabs.filter(t => !closingSet.has(t.id))
    const nextPinnedTabs = state.pinnedTabs.filter(t => !closingSet.has(t.id))
    const nextTreeTabs = state.treeTabs.filter(item => !closingSet.has(item.id))
    setState({ tabs: nextTabs, pinnedTabs: nextPinnedTabs, treeTabs: nextTreeTabs })
    try {
      if (validTargetIds.length === 1 && typeof api.closeTab === 'function') {
        await api.closeTab(validTargetIds[0])
        return
      }
      if (typeof api.closeTabs === 'function') {
        await api.closeTabs(validTargetIds)
      } else if (typeof api.closeTab === 'function') {
        await Promise.all(validTargetIds.map(id => api.closeTab(id)))
      }
    } catch (error) {
      clearPreactivatedCloseMarks(validTargetIds)
      throw error
    }
  }

  async function updateTabs(tabIds, properties) {
    const targetIds = normalizeUniqueIds(tabIds)
    await Promise.all(targetIds.map(tabId => api.updateTab(tabId, properties)))
    await syncTabs({ preserveContext: true })
  }

  async function updateVivExtDataForTabs(tabIds, buildVivExtData) {
    const targetIds = normalizeUniqueIds(tabIds)
    if (targetIds.length === 0 || !api.updateVivExtData) return

    const tabsById = new Map(getAllVisibleTabs().map(tab => [tab.id, tab]))
    const tasks = []

    for (const tabId of targetIds) {
      const tab = tabsById.get(tabId)
      if (!tab) continue
      const nextData = buildVivExtData(tab)
      tab.vivExtData = nextData
      tasks.push(api.updateVivExtData(tabId, nextData))
    }

    await Promise.all(tasks)
    
    // Give Vivaldi backend a moment to commit the vivExtData so getTabs doesn't return stale data
    await new Promise(resolve => setTimeout(resolve, 150))
    await syncTabs({ preserveContext: true })
  }

  async function moveTabsToWorkspace(tabIds, workspaceId) {
    const targetIds = normalizeUniqueIds(tabIds)
    if (targetIds.length === 0) return
    const targetWorkspaceId = workspaceId == null || workspaceId === '' ? null : Number(workspaceId)
    const targetContextKey = targetWorkspaceId == null ? 'outside' : `workspace:${targetWorkspaceId}`
    const movedIdSet = new Set(targetIds)
    const moveRecords = treeController.getWorkspaceMoveRecords(targetIds)
    const moveRecordById = new Map(moveRecords.map(record => [record.tabId, record]))
    const visibleTabsById = new Map(getAllVisibleTabs().map(tab => [tab.id, tab]))
    const nodeIdByTabId = new Map()

    for (const tabId of targetIds) {
      const tab = visibleTabsById.get(tabId)
      const record = tab
        && tab.vivExtData
        && tab.vivExtData[TREE_NAMESPACE_KEY]
        && typeof tab.vivExtData[TREE_NAMESPACE_KEY] === 'object'
        ? tab.vivExtData[TREE_NAMESPACE_KEY]
        : null
      nodeIdByTabId.set(tabId, typeof record?.nodeId === 'string' && record.nodeId ? record.nodeId : createTreeNodeId())
    }

    const isTopMode = settingsStore.get('newTabPlacement') === 'top'
    let targetRootStartOrder = 0
    try {
      const allTabs = await api.getTabs(state.windowId)
      const targetTabsInWorkspace = allTabs.filter(tab => !movedIdSet.has(tab.id) && (targetWorkspaceId == null ? tab.workspaceId == null : tab.workspaceId === targetWorkspaceId))
      const targetRootRecords = targetTabsInWorkspace.map(tab => {
        const record = tab
          && tab.vivExtData
          && tab.vivExtData[TREE_NAMESPACE_KEY]
          && typeof tab.vivExtData[TREE_NAMESPACE_KEY] === 'object'
          ? tab.vivExtData[TREE_NAMESPACE_KEY]
          : null
        const isPinnedFolder = !!(tab.vivExtData && tab.vivExtData.pinnedFolder)
        const order = record && record.contextKey === targetContextKey && record.parentNodeId == null && Number.isFinite(Number(record.order))
          ? Number(record.order)
          : null
        return { order, isPinnedFolder }
      })

      const rootOrders = targetRootRecords.map(r => r.order).filter(Number.isFinite)

      if (isTopMode) {
        const regularOrders = targetRootRecords.filter(r => !r.isPinnedFolder && r.order != null).map(r => r.order)
        if (regularOrders.length > 0) {
          targetRootStartOrder = Math.min(...regularOrders) - targetIds.length
        } else {
          const pinnedOrders = targetRootRecords.filter(r => r.isPinnedFolder && r.order != null).map(r => r.order)
          targetRootStartOrder = pinnedOrders.length > 0 ? Math.max(...pinnedOrders) + 1 : 0
        }
      } else {
        targetRootStartOrder = rootOrders.length ? Math.max(...rootOrders) + 1 : targetTabsInWorkspace.length
      }
    } catch (error) {
      console.warn('[svb] cannot inspect target workspace order', error)
    }

    pendingNativeReconcileReason = 'move-workspace'
    await updateVivExtDataForTabs(targetIds, tab => {
      const previousData = tab && tab.vivExtData && typeof tab.vivExtData === 'object' ? tab.vivExtData : {}
      const previousTreeData = previousData[TREE_NAMESPACE_KEY] && typeof previousData[TREE_NAMESPACE_KEY] === 'object'
        ? previousData[TREE_NAMESPACE_KEY]
        : null
      const moveRecord = moveRecordById.get(tab.id) || null
      const parentNodeId = moveRecord && Number.isFinite(moveRecord.parentId)
        ? nodeIdByTabId.get(moveRecord.parentId) || null
        : null
      const order = moveRecord
        ? (parentNodeId == null ? targetRootStartOrder + moveRecord.rootIndex : moveRecord.siblingIndex)
        : (previousTreeData && Number.isFinite(Number(previousTreeData.order)) ? Number(previousTreeData.order) : targetRootStartOrder)
      const nextData = {
        ...previousData,
        workspaceId: targetWorkspaceId,
      }
      if (targetWorkspaceId == null) {
        delete nextData.workspaceId
      }
      nextData[TREE_NAMESPACE_KEY] = {
        ...(previousTreeData || {}),
        version: (previousTreeData && Number(previousTreeData.version)) || 1,
        contextKey: targetContextKey,
        nodeId: nodeIdByTabId.get(tab.id) || createTreeNodeId(),
        parentNodeId,
        collapsed: !!(previousTreeData && previousTreeData.collapsed),
        order,
      }
      return nextData
    })

    if (api.moveTabsToWorkspace) {
      await api.moveTabsToWorkspace(targetIds, targetWorkspaceId, state.windowId)
    }
  }

  async function syncTabs(options = {}, reason = 'direct') {
    if (state.windowId == null) return

    const { preserveContext = false, activeRegularTabIdOverride = undefined } = options
    const rawTabs = await api.getTabs(state.windowId)
    const allTabs = sortTabs(typeof treeController.isClosing === 'function' ? rawTabs.filter(tab => !treeController.isClosing(tab.id)) : rawTabs)
    let workspaces = state.workspaces
    let savedBookmarkTrees = state.savedBookmarkTrees

    // Vivaldi's native active-workspace id is the source of truth (stable, and
    // it handles empty workspaces). Fall back to active-tab inference only when
    // the native store is unavailable.
    let nativeWorkspaceId
    if (api.getActiveWorkspaceId) {
      try { nativeWorkspaceId = api.getActiveWorkspaceId(state.windowId) } catch (error) { nativeWorkspaceId = undefined }
    }
    const useNativeWorkspace = nativeWorkspaceId !== undefined

    // Re-read the workspace list on init/reload, explicit workspace events, and
    // always in native mode (a cheap store read) — so a newly created/removed
    // workspace shows up immediately no matter which event triggered the sync.
    const isWorkspaceEvent = reason === 'workspaces'
    const isBookmarkEvent = reason === 'bookmark'
    const isFullSync = reason === 'init' || reason === 'reload' || !workspaces.length

    if ((isFullSync || isWorkspaceEvent || useNativeWorkspace) && api.getWorkspaces) {
      try {
        workspaces = await api.getWorkspaces()
      } catch (error) {
        console.warn('[svb] cannot read workspaces', error)
      }
    }
    if ((isFullSync || isBookmarkEvent) && api.getSavedBookmarkTrees) {
      try {
        savedBookmarkTrees = await api.getSavedBookmarkTrees()
      } catch (error) {
        console.warn('[svb] cannot read saved bookmark trees', error)
      }
    }
    if (pendingDeletedBookmarkTreeIds.size > 0) {
      const returnedIds = new Set(
        (Array.isArray(savedBookmarkTrees) ? savedBookmarkTrees : []).map(tree => String(tree.id))
      )
      for (const deletedId of Array.from(pendingDeletedBookmarkTreeIds)) {
        if (!returnedIds.has(deletedId)) pendingDeletedBookmarkTreeIds.delete(deletedId)
      }
      savedBookmarkTrees = (Array.isArray(savedBookmarkTrees) ? savedBookmarkTrees : [])
        .filter(tree => !pendingDeletedBookmarkTreeIds.has(String(tree.id)))
    }
    treeController.clearStalePendingCreations(allTabs)

    let effectiveNativeWorkspaceId = nativeWorkspaceId
    const currentActiveTab = allTabs.find(tab => tab.active) || null
    const activeTabWs = currentActiveTab && currentActiveTab.workspaceId != null
      ? Number(currentActiveTab.workspaceId)
      : (currentActiveTab ? null : undefined)

    if (useNativeWorkspace && currentActiveTab && !currentActiveTab.hidden) {
      const nativeWs = nativeWorkspaceId == null ? null : Number(nativeWorkspaceId)
      const hasTabsInNativeWs = allTabs.some(tab => {
        const ws = tab.workspaceId != null ? Number(tab.workspaceId) : null
        return ws === nativeWs
      })

      // Active-Tab-First Resolution (GEMINI.md #2):
      // When a tab in another workspace is newly activated (e.g. settings singleton tab,
      // quick commands, external link, or tab activation event), follow the active tab
      // to its workspace and notify native workspace manager.
      const isActiveTabInDifferentWorkspace = activeTabWs !== undefined && activeTabWs !== nativeWs
      const isActiveTabNewlyActivated = reason === 'event-active' || (Number.isFinite(state.activeTabId) && currentActiveTab.id !== state.activeTabId)

      if (hasTabsInNativeWs && isActiveTabInDifferentWorkspace && isActiveTabNewlyActivated) {
        effectiveNativeWorkspaceId = activeTabWs
        releaseContextLock()
        pendingActiveRepairTabId = null
        if (api.activateWorkspace && state.windowId != null) {
          try {
            api.activateWorkspace(state.windowId, activeTabWs)
          } catch (e) {
            console.warn('[svb] sync native activateWorkspace failed', e)
          }
        }
        if (api.notifyActiveWorkspace && state.windowId != null) {
          api.notifyActiveWorkspace(state.windowId, activeTabWs).catch(() => {})
        }
      }
    }

    const derivedContext = useNativeWorkspace
      ? deriveContextFromNativeWorkspace(allTabs, effectiveNativeWorkspaceId)
      : deriveContextFromActiveTab(allTabs)
    let nextContext = derivedContext

    const lockedContext = getLockedContext()
    // With the native id we never need to preserve a stale context.
    const shouldPreserveContext = !useNativeWorkspace && (preserveContext || !!lockedContext)

    if (shouldPreserveContext && state.filteredByWorkspace) {
      const preservedContext = lockedContext || createContextSnapshot()
      
      // If the active tab has moved to a DIFFERENT workspace, we should NOT preserve the old context.
      // This allows following the tab when it's moved or when the user explicitly switches.
      const activeTabMoved = derivedContext.activeTab && 
                             (derivedContext.activeTab.workspaceId ?? null) !== (preservedContext.activeWorkspaceId ?? null)

      if (!activeTabMoved) {
        const preservedTabs = getVisibleTabsForContext(allTabs, preservedContext)

        if (preservedTabs.length > 0) {
          nextContext = preservedContext
        }
      }
    }

    const activeTab = derivedContext.activeTab
    let visibleTabs = !shouldPreserveContext && Array.isArray(derivedContext.visibleTabs)
      ? derivedContext.visibleTabs
      : getVisibleTabsForContext(allTabs, nextContext)

    // Auto-adopt orphaned tabs in a window when all tabs would otherwise be hidden due to stale workspace IDs
    if (allTabs.length > 0 && visibleTabs.length === 0) {
      const activeTab = allTabs.find(t => t.active) || allTabs[0]
      if (activeTab && activeTab.workspaceId != null && nextContext.outsideWorkspace) {
        for (const tab of allTabs) {
          tab.workspaceId = null
          const existing = parseVivExtData(tab.vivExtData)
          if (existing) {
            const nextVivExt = { ...existing }
            delete nextVivExt.workspaceId
            tab.vivExtData = nextVivExt
            api.updateVivExtData(tab.id, nextVivExt).catch(() => {})
          }
        }
        visibleTabs = allTabs
      }
    }

    const pinnedTabs = visibleTabs.filter(tab => tab.pinned)
    const tabs = stabilizeTabsByPanelOrder(
      visibleTabs.filter(tab => !tab.pinned),
      state.treeTabs
    )
    const canCloseVisibleTabs = visibleTabs.length > 1
    const contextKey = treeController.makeContextKey({
      windowId: state.windowId,
      activeWorkspaceId: nextContext.activeWorkspaceId,
      outsideWorkspace: nextContext.outsideWorkspace,
    })

    const activeVisibleTab = visibleTabs.find(tab => tab.active) || null
    const previousVisibleActiveTab = Number.isFinite(state.activeTabId)
      ? visibleTabs.find(tab => tab.id === state.activeTabId) || null
      : null
    const fallbackVisibleTab = visibleTabs[0] || null
    const derivedActiveRegularTabId = activeVisibleTab && !activeVisibleTab.pinned
      ? activeVisibleTab.id
      : fallbackVisibleTab && !fallbackVisibleTab.pinned
        ? fallbackVisibleTab.id
        : null
    const activeRegularTabId = Number.isFinite(activeRegularTabIdOverride)
      ? activeRegularTabIdOverride
      : derivedActiveRegularTabId

    if (lockedContext && isSameContext(nextContext, derivedContext)) {
      releaseContextLock()
    }

    const shouldRepairVisibleActivation = nextContext.filteredByWorkspace
      && visibleTabs.length > 0
      && !activeVisibleTab
      && (!activeTab || !isTabInContext(activeTab, nextContext) || activeTab.hidden)

    if (shouldRepairVisibleActivation && fallbackVisibleTab && pendingActiveRepairTabId !== fallbackVisibleTab.id) {
      pendingActiveRepairTabId = fallbackVisibleTab.id
      api.activateTab(fallbackVisibleTab.id)
    } else if (activeVisibleTab && pendingActiveRepairTabId === activeVisibleTab.id) {
      pendingActiveRepairTabId = null
    } else if (!shouldRepairVisibleActivation && activeTab && pendingActiveRepairTabId === activeTab.id) {
      pendingActiveRepairTabId = null
    }

    const treeResult = await treeController.sync({
      tabs,
      pinnedTabs,
      unpinnedTabIds: state.pinnedTabs
        .filter(previousTab => tabs.some(tab => tab.id === previousTab.id))
        .map(tab => tab.id),
      contextKey,
      currentContextKey: state.treeContextKey,
      activeRegularTabId,
      sourceActiveTabId: state.activeTabId,
    })

    nativeReconcile.updateSnapshot({
      contextKey: treeResult.treeContextKey,
      tabs,
      fullTreeOrderIds: treeResult.fullTreeOrderIds,
      parentById: treeResult.parentById,
    })

    const shouldScheduleStartupReconcile = !!treeResult.treeContextKey
      && !reconciledContextKeys.has(treeResult.treeContextKey)
    if (shouldScheduleStartupReconcile) {
      reconciledContextKeys.add(treeResult.treeContextKey)
    }

    const actionReconcileReason = pendingNativeReconcileReason
      || (treeResult.structuralDirty && !shouldScheduleStartupReconcile ? 'tree-structural' : null)
    pendingNativeReconcileReason = null

    setState({
      ready: true,
      pinnedTabs,
      tabs,
      treeTabs: treeResult.treeTabs,
      treeContextKey: treeResult.treeContextKey,
      workspaces,
      savedBookmarkTrees,
      activeTabId: activeVisibleTab
        ? activeVisibleTab.id
        : previousVisibleActiveTab
          ? previousVisibleActiveTab.id
          : (fallbackVisibleTab ? fallbackVisibleTab.id : (activeTab ? activeTab.id : null)),
      activeWorkspaceId: nextContext.activeWorkspaceId,
      filteredByWorkspace: nextContext.filteredByWorkspace,
      outsideWorkspace: nextContext.outsideWorkspace,
      hasTabsOutsideWorkspace: allTabs.some(tab => tab.workspaceId == null),
      canCloseVisibleTabs,
    })

    // Update folder dashboard if it's the active tab
    const nextActiveTabId = state.activeTabId
    if (nextActiveTabId && previousVisibleActiveTab && previousVisibleActiveTab.id === nextActiveTabId) {
      // It was already active, or we just activated it
      const activeTab = state.tabs.find(t => t.id === nextActiveTabId)
      if (activeTab && activeTab.vivExtData && activeTab.vivExtData.isFolder) {
        const newUrl = generateFolderPageUrl(state, nextActiveTabId)
        if (activeTab.url !== newUrl && lastFolderUrlUpdates.get(nextActiveTabId) !== newUrl) {
          lastFolderUrlUpdates.set(nextActiveTabId, newUrl)
          api.updateTab(nextActiveTabId, { url: newUrl }).catch(() => {})
        }
      }
    } else if (nextActiveTabId) {
      // It's a new active tab
      const activeTab = state.tabs.find(t => t.id === nextActiveTabId)
      if (activeTab && activeTab.vivExtData && activeTab.vivExtData.isFolder) {
        const newUrl = generateFolderPageUrl(state, nextActiveTabId)
        if (activeTab.url !== newUrl && lastFolderUrlUpdates.get(nextActiveTabId) !== newUrl) {
          lastFolderUrlUpdates.set(nextActiveTabId, newUrl)
          api.updateTab(nextActiveTabId, { url: newUrl }).catch(() => {})
        }
      }
    }

    if (actionReconcileReason) {
      nativeReconcile.scheduleAfterAction(actionReconcileReason)
    } else if (shouldScheduleStartupReconcile) {
      nativeReconcile.scheduleStartup()
    }

    if (isWorkspaceEvent) {
      runAutoCloseJob().catch(error => console.warn('[svb] auto-close workspace sync failed', error))
    }
  }

  function resetListeners() {
    for (const unsub of unsubs) unsub()
    unsubs = []
    if (bookmarkSyncTimer) {
      clearTimeout(bookmarkSyncTimer)
      bookmarkSyncTimer = null
    }
    if (statusSyncTimer) {
      clearTimeout(statusSyncTimer)
      statusSyncTimer = null
    }
    pendingStatusUpdates.clear()
    if (scheduledSyncTimer) {
      clearTimeout(scheduledSyncTimer)
      scheduledSyncTimer = null
    }
    scheduledSyncOptions = null
    scheduledSyncReason = null
    finalizeScheduledSync(null)
  }

  function isForeignWindowEvent(eventWindowId) {
    return Number.isFinite(eventWindowId) && Number.isFinite(state.windowId) && eventWindowId !== state.windowId
  }

  function bindEvents() {
    resetListeners()

    const refreshPreservingContext = (...args) => {
      void args
      scheduleSync({ preserveContext: true }, 'event-preserve', 12).catch(error => console.error('[svb] sync failed', error))
    }

    const isStatusOnlyChangeInfo = changeInfo => {
      if (!changeInfo || typeof changeInfo !== 'object') return false
      const keys = Object.keys(changeInfo)
      return keys.length === 1 && keys[0] === 'status'
    }

    const scheduleStatusSync = (tabId, status, tab) => {
      pendingStatusUpdates.set(tabId, { status, tab })
      if (statusSyncTimer) {
        clearTimeout(statusSyncTimer)
      }
      statusSyncTimer = setTimeout(() => {
        statusSyncTimer = null
        const entries = Array.from(pendingStatusUpdates.entries())
        pendingStatusUpdates.clear()

        let needsSync = false
        for (const [updatedTabId, entry] of entries) {
          const existing = getTabById(updatedTabId)
          if (!existing) {
            const incomingTab = entry.tab
            if (incomingTab && state.filteredByWorkspace) {
              const incomingWs = incomingTab.workspaceId == null ? null : Number(incomingTab.workspaceId)
              const activeWs = state.activeWorkspaceId == null ? null : Number(state.activeWorkspaceId)
              if (state.outsideWorkspace ? incomingWs != null : incomingWs !== activeWs) {
                continue
              }
            }
            needsSync = true
            break
          }

          const nextLoading = entry.tab && typeof entry.tab.loading === 'boolean'
            ? entry.tab.loading
            : entry.status === 'loading'
          if (nextLoading !== !!existing.loading) {
            needsSync = true
            break
          }

          if (entry.tab && !areTabsEquivalent([existing], [entry.tab])) {
            needsSync = true
            break
          }
        }

        if (needsSync) {
          refreshPreservingContext()
        }
      }, 180)
      if (statusSyncTimer && typeof statusSyncTimer.unref === 'function') {
        statusSyncTimer.unref()
      }
    }

    const handleUpdated = (tabId, changeInfo, tab) => {
      if (tab && isForeignWindowEvent(tab.windowId)) {
        return
      }
      if (api.isOwnVivExtUpdate && api.isOwnVivExtUpdate(tabId, changeInfo)) {
        return
      }
      if (nativeReconcile.isOwnOpenerUpdate(tabId, changeInfo)) {
        return
      }
      
      // Intercept clicks on dashboard cards
      if (changeInfo && changeInfo.url && changeInfo.url.includes('#svb-activate:')) {
        const match = changeInfo.url.match(/#svb-activate:(\d+)/)
        if (match) {
          const targetId = parseInt(match[1], 10)
          lastFolderUrlUpdates.delete(tabId)
          api.activateTab(targetId)
        }
      }

      if (isStatusOnlyChangeInfo(changeInfo)) {
        scheduleStatusSync(tabId, changeInfo.status, tab)
        return
      }

      refreshPreservingContext(tabId, changeInfo)
    }

    const refreshFromActiveTab = (activeInfo) => {
      if (activeInfo && isForeignWindowEvent(activeInfo.windowId)) {
        return
      }
      const prevActiveId = state.activeTabId
      scheduleSync({ preserveContext: false }, 'event-active', 0).catch(error => console.error('[svb] sync failed', error))

      const updateTabTime = (tabId, time) => {
        const tab = state.tabs.find(t => t.id === tabId) || state.pinnedTabs.find(t => t.id === tabId)
        if (tab && tab.vivExtData && typeof tab.vivExtData === 'object') {
          const record = tab.vivExtData['svbTree']
          if (record) {
            const nextVivExtData = JSON.parse(JSON.stringify(tab.vivExtData))
            nextVivExtData['svbTree'] = { ...record, createdAt: time }
            api.updateVivExtData(tab.id, nextVivExtData).catch(error => console.error('[svb] failed to update active tab time', error))
          }
        }
      }

      const now = Date.now()
      if (activeInfo && activeInfo.tabId) {
        updateTabTime(activeInfo.tabId, now)
      }
      if (prevActiveId && (!activeInfo || prevActiveId !== activeInfo.tabId)) {
        updateTabTime(prevActiveId, now)
      }
    }

    const refreshBookmarks = () => {
      if (bookmarkSyncTimer) clearTimeout(bookmarkSyncTimer)
      bookmarkSyncTimer = setTimeout(() => {
        bookmarkSyncTimer = null
        scheduleSync({ preserveContext: true }, 'bookmark', 0).catch(error => console.error('[svb] bookmark sync failed', error))
      }, 120)
    }

    const handleCreated = tab => {
      if (!tab || isForeignWindowEvent(tab.windowId)) {
        return
      }
      const pinnedIds = new Set(state.pinnedTabs.map(pinnedTab => pinnedTab.id))
      const pendingRecord = treeController.capturePendingCreation(tab, state.activeTabId, {
        fromPinnedTab: pinnedIds.has(state.activeTabId) || pinnedIds.has(tab.openerTabId),
      })

      const isExpected = !!(pendingRecord && pendingRecord.expectedCreation)
      const existingVivExt = parseVivExtData(tab.vivExtData) || {}

      if (!tab.pinned && state.activeWorkspaceId != null && !state.outsideWorkspace) {
        const targetWs = state.activeWorkspaceId
        const hasWorkspace = tab.workspaceId != null || existingVivExt.workspaceId != null

        if (!hasWorkspace || isExpected) {
          tab.workspaceId = targetWs
          const nextVivExt = { ...existingVivExt, workspaceId: targetWs }
          tab.vivExtData = nextVivExt

          if (existingVivExt.workspaceId !== targetWs && api.updateVivExtData) {
            api.updateVivExtData(tab.id, nextVivExt).catch(() => {})
          }

          if (!hasWorkspace && !isExpected && api.moveTabsToWorkspace) {
            api.moveTabsToWorkspace([tab.id], targetWs, state.windowId).catch(err => {
              console.warn('[svb] moveTabsToWorkspace in handleCreated failed', err)
            })
          }
        }
      }
      refreshPreservingContext(tab)
    }

    const handleRemoved = (tabId, removeInfo) => {
      if (removeInfo && isForeignWindowEvent(removeInfo.windowId)) {
        return
      }
      if (typeof treeController.markClosingTab === 'function') {
        treeController.markClosingTab(tabId)
      }
      lastFolderUrlUpdates.delete(tabId)
      const closedTab = state.tabs.find(t => t.id === tabId) || state.pinnedTabs.find(t => t.id === tabId)
      if (closedTab && treeController.recordClosedTab) {
        treeController.recordClosedTab(closedTab)
      }

      const wasActive = state.activeTabId === tabId
      const targetActiveId = wasActive ? getActivationTargetBeforeClose([tabId]) : null
      const wasPreactivatedForClose = consumePreactivatedClose(tabId)

      treeController.handleRemovedTab(tabId)

      const nextTabs = state.tabs.filter(t => t.id !== tabId)
      const nextPinnedTabs = state.pinnedTabs.filter(t => t.id !== tabId)
      const nextTreeTabs = state.treeTabs.filter(item => item.id !== tabId)
      if (nextTabs.length !== state.tabs.length || nextTreeTabs.length !== state.treeTabs.length || nextPinnedTabs.length !== state.pinnedTabs.length) {
        setState({ tabs: nextTabs, pinnedTabs: nextPinnedTabs, treeTabs: nextTreeTabs })
      }

      if (!wasPreactivatedForClose && Number.isFinite(targetActiveId)) {
        api.activateTab(targetActiveId)
      }

      refreshPreservingContext(tabId)
    }

    const handleReplaced = (addedTabId, removedTabId) => {
      lastFolderUrlUpdates.delete(removedTabId)
      treeController.handleReplacedTab(addedTabId, removedTabId)
      refreshPreservingContext(addedTabId)
    }

    unsubs = [
      api.onCreated(handleCreated),
      api.onUpdated(handleUpdated),
      api.onRemoved(handleRemoved),
      api.onReplaced ? api.onReplaced(handleReplaced) : () => {},
      api.onMoved((tabId, moveInfo) => {
        if (moveInfo && isForeignWindowEvent(moveInfo.windowId)) return
        nativeReconcile.isOwnMove(tabId)
        refreshPreservingContext(tabId, moveInfo)
      }),
      api.onAttached(async (tabId, attachInfo) => {
        if (attachInfo && isForeignWindowEvent(attachInfo.newWindowId)) return
        try {
          const allTabs = await api.getTabs(state.windowId)
          const attachedTab = allTabs.find(t => t.id === tabId)
          if (attachedTab) {
            const targetWorkspaceId = state.activeWorkspaceId
            if (attachedTab.workspaceId !== targetWorkspaceId) {
              attachedTab.workspaceId = targetWorkspaceId
              const nextVivExt = { ...(parseVivExtData(attachedTab.vivExtData) || {}) }
              if (targetWorkspaceId == null) {
                delete nextVivExt.workspaceId
              } else {
                nextVivExt.workspaceId = targetWorkspaceId
              }
              attachedTab.vivExtData = nextVivExt
              await api.updateVivExtData(tabId, nextVivExt).catch(() => {})
            }
          }
        } catch (e) {
          console.warn('[svb] onAttached workspace sync failed', e)
        }
        refreshPreservingContext(tabId)
      }),
      api.onDetached((tabId, detachInfo) => {
        if (detachInfo && isForeignWindowEvent(detachInfo.oldWindowId)) return
        refreshPreservingContext(tabId, detachInfo)
      }),
      api.onActivated(refreshFromActiveTab),
      api.onWorkspacesChanged ? api.onWorkspacesChanged(() => {
        scheduleSync({ preserveContext: true }, 'workspaces', 12).catch(error => console.error('[svb] sync failed', error))
      }) : () => {},
      api.onBookmarksChanged ? api.onBookmarksChanged(refreshBookmarks) : () => {},
      settingsStore.subscribe(() => {
        runAutoCloseJob().catch(error => console.warn('[svb] auto-close failed', error))
      }),
    ]
  }

  let isRunningAutoCloseJob = false

  function isTabOrAncestorPinnedFolder(tabId) {
    let currentId = tabId
    const visited = new Set()
    while (currentId != null && !visited.has(currentId)) {
      visited.add(currentId)
      const tab = getTabById(currentId)
      if (tab && tab.vivExtData && typeof tab.vivExtData === 'object' && tab.vivExtData.pinnedFolder) {
        return true
      }
      currentId = treeController.getParentId(currentId)
    }
    return false
  }

  async function runAutoCloseJob() {
    const days = Number(settingsStore.get('autoCloseTabsDays'))
    if (!days || days <= 0) return
    if (isRunningAutoCloseJob) return
    isRunningAutoCloseJob = true

    try {
      const thresholdMs = days * 24 * 60 * 60 * 1000
      const now = Date.now()
      const candidateIds = new Set()

      // Check all visible unpinned tabs in the current panel (both root tabs and child tabs)
      for (const tab of state.tabs) {
        if (!tab || tab.pinned || isTabOrAncestorPinnedFolder(tab.id)) continue
        if (tab.id === state.activeTabId || tab.active) continue

        const record = tab.vivExtData && typeof tab.vivExtData === 'object' && tab.vivExtData['svbTree']
        if (record && record.createdAt) {
          const age = now - Number(record.createdAt)
          if (age > thresholdMs) {
            const isFolder = !!(tab.vivExtData && tab.vivExtData.isFolder)
            const closeIds = isFolder
              ? treeController.getSubtreeTargetIds(tab.id)
              : treeController.getCloseTargetIds(tab.id)
            const safeCloseIds = (closeIds.length ? closeIds : [tab.id]).filter(id => {
              if (id === state.activeTabId) return false
              const t = getTabById(id)
              if (!t || t.pinned || t.active || isTabOrAncestorPinnedFolder(id)) return false
              return true
            })
            for (const id of safeCloseIds) {
              candidateIds.add(id)
            }
          }
        }
      }

      const targetIds = Array.from(candidateIds)
      if (targetIds.length > 0) {
        await closeTabIds(targetIds)
      }
    } finally {
      isRunningAutoCloseJob = false
    }
  }

  return {
    getState() {
      return state
    },
    subscribe(listener) {
      listeners.add(listener)
      listener(state)
      return () => listeners.delete(listener)
    },

    async init() {
      const windowId = await api.getCurrentWindowId()
      state = { ...state, windowId }
      bindEvents()
      await syncTabs({}, 'init')
      this.startAutoCloseJob()
    },

    async reload() {
      await syncTabs({ preserveContext: true }, 'reload')
    },

    dispose() {
      resetListeners()
      listeners.clear()
      releaseContextLock()
      if (this._autoCloseTimer) clearInterval(this._autoCloseTimer)
    },

    startAutoCloseJob() {
      if (this._autoCloseTimer) clearInterval(this._autoCloseTimer)
      this.repairMissingCreatedAt().catch(err => console.warn('[svb] repairMissingCreatedAt error', err)).then(() => {
        runAutoCloseJob().catch(error => console.warn('[svb] auto-close failed', error))
      })
      // Check every hour
      this._autoCloseTimer = setInterval(() => {
        runAutoCloseJob().catch(error => console.warn('[svb] auto-close failed', error))
      }, 3600 * 1000)
      if (this._autoCloseTimer && typeof this._autoCloseTimer.unref === 'function') {
        this._autoCloseTimer.unref()
      }
    },

    async repairMissingCreatedAt() {
      const now = Date.now()
      const allTabs = state.tabs.concat(state.pinnedTabs)
      const payloads = []

      for (const tab of allTabs) {
        if (!tab.vivExtData || typeof tab.vivExtData !== 'object') continue
        const record = tab.vivExtData['svbTree']
        if (record && !record.createdAt) {
          const nextVivExtData = JSON.parse(JSON.stringify(tab.vivExtData))
          nextVivExtData['svbTree'] = { ...record, createdAt: now }
          payloads.push({ tabId: tab.id, vivExtData: nextVivExtData })
        }
      }

      for (let i = 0; i < payloads.length; i += 10) {
        const chunk = payloads.slice(i, i + 10)
        await Promise.all(chunk.map(p => api.updateVivExtData(p.tabId, p.vivExtData)))
      }
    },

    runAutoCloseJob() {
      return runAutoCloseJob()
    },

    activateTab(tabId) {
      releaseContextLock()
      pendingActiveRepairTabId = null
      api.activateTab(tabId)
    },

    async closeTab(tabId) {
      if (!state.canCloseVisibleTabs) return
      
      const tab = getTabById(tabId)
      const isFolder = tab && tab.vivExtData && tab.vivExtData.isFolder
      const closeTargetIds = isFolder ? treeController.getSubtreeTargetIds(tabId) : treeController.getCloseTargetIds(tabId)
      
      if (closeTargetIds.length === 0) return
      pendingNativeReconcileReason = 'close'
      lockCurrentContext()
      await activateBeforeCloseIfNeeded(closeTargetIds)
      markTabsPreactivatedBeforeClose(closeTargetIds)
      if (typeof treeController.recordClosedTab === 'function') {
        for (const id of closeTargetIds) {
          const closingTab = getTabById(id)
          if (closingTab) {
            treeController.recordClosedTab(closingTab)
          }
        }
      }
      if (typeof treeController.markClosingTab === 'function') {
        treeController.markClosingTab(closeTargetIds)
      }
      const closingSet = new Set(closeTargetIds)
      const nextTabs = state.tabs.filter(t => !closingSet.has(t.id))
      const nextPinnedTabs = state.pinnedTabs.filter(t => !closingSet.has(t.id))
      const nextTreeTabs = state.treeTabs.filter(item => !closingSet.has(item.id))
      setState({ tabs: nextTabs, pinnedTabs: nextPinnedTabs, treeTabs: nextTreeTabs })
      try {
        if (closeTargetIds.length === 1) {
          await api.closeTab(closeTargetIds[0])
          return
        }
        await api.closeTabs(closeTargetIds)
      } catch (error) {
        clearPreactivatedCloseMarks(closeTargetIds)
        throw error
      }
    },

    closeTabIds,

    createTab(arg1, arg2) {
      if (state.windowId == null) return
      const options = (arg2 && typeof arg2 === 'object')
        ? arg2
        : (arg1 && typeof arg1 === 'object')
          ? arg1
          : (typeof arg1 === 'string' ? { url: arg1 } : {})

      treeController.registerExpectedCreation({ kind: 'root' })
      pendingNativeReconcileReason = 'create-root'
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        const activeTab = (state.tabs || []).find(t => t.active) || (state.pinnedTabs || []).find(t => t.active)
        if (activeTab && activeTab.workspaceId != null) {
          targetWorkspaceId = Number(activeTab.workspaceId)
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createTab(state.windowId, {
        url: options.url,
        workspaceId: targetWorkspaceId,
        vivExtData: {
          ...getCreateVivExtDataForState(effectiveState),
          ...(options.vivExtData || {}),
        },
      })
    },

    createTabAt(url, targetId, position) {
      if (state.windowId == null || !Number.isFinite(targetId) || !position) return
      
      const kind = position === 'inside' ? 'child' : 'sibling'
      treeController.registerExpectedCreation({
        kind,
        parentTabId: targetId,
        position,
      })

      const targetTab = getTabById(targetId)
      const index = position === 'inside' 
        ? treeController.getCreateChildIndex(targetId, state.tabs)
        : position === 'before'
          ? (targetTab ? targetTab.index : undefined)
          : treeController.getCreateSiblingIndex(targetId, state.tabs)

      pendingNativeReconcileReason = `create-${kind}-at`
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        if (targetTab && targetTab.workspaceId != null) {
          targetWorkspaceId = Number(targetTab.workspaceId)
        } else {
          const activeTab = (state.tabs || []).find(t => t.active) || (state.pinnedTabs || []).find(t => t.active)
          if (activeTab && activeTab.workspaceId != null) {
            targetWorkspaceId = Number(activeTab.workspaceId)
          }
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createChildTab(state.windowId, targetId, {
        url,
        index,
        workspaceId: targetWorkspaceId,
        vivExtData: kind === 'child' 
          ? getCreateVivExtDataForChild(effectiveState, targetId)
          : getCreateVivExtDataForState(effectiveState),
      })
    },

    createFolderTab() {
      if (state.windowId == null) return
      const folderName = 'New Folder'
      const folderColor = 'blue'
      const url = new URL('svb-folder.html', location.href).href + '#svb-folder:color=' + folderColor
      
      const vivExtData = {
        isFolder: true,
        folderColor,
        fixedTitle: folderName
      }
      
      treeController.registerExpectedCreation({ kind: 'root' })
      pendingNativeReconcileReason = 'create-root'
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        const activeTab = (state.tabs || []).find(t => t.active) || (state.pinnedTabs || []).find(t => t.active)
        if (activeTab && activeTab.workspaceId != null) {
          targetWorkspaceId = Number(activeTab.workspaceId)
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createTab(state.windowId, {
        url,
        workspaceId: targetWorkspaceId,
        vivExtData: {
          ...getCreateVivExtDataForState(effectiveState),
          ...vivExtData
        }
      })
    },

    createFolderTabAt(targetId, position) {
      if (state.windowId == null || !Number.isFinite(targetId) || !position) return
      
      const folderName = 'New Folder'
      const folderColor = 'blue'
      const url = new URL('svb-folder.html', location.href).href + '#svb-folder:color=' + folderColor
      
      const vivExtData = {
        isFolder: true,
        folderColor,
        fixedTitle: folderName
      }
      
      const kind = position === 'inside' ? 'child' : 'sibling'
      treeController.registerExpectedCreation({
        kind,
        parentTabId: targetId,
        position,
      })

      const targetTab = getTabById(targetId)
      const index = position === 'inside' 
        ? treeController.getCreateChildIndex(targetId, state.tabs)
        : position === 'before'
          ? (targetTab ? targetTab.index : undefined)
          : treeController.getCreateSiblingIndex(targetId, state.tabs)

      pendingNativeReconcileReason = `create-${kind}-at`
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        if (targetTab && targetTab.workspaceId != null) {
          targetWorkspaceId = Number(targetTab.workspaceId)
        } else {
          const activeTab = (state.tabs || []).find(t => t.active) || (state.pinnedTabs || []).find(t => t.active)
          if (activeTab && activeTab.workspaceId != null) {
            targetWorkspaceId = Number(activeTab.workspaceId)
          }
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createChildTab(state.windowId, targetId, {
        url,
        index,
        workspaceId: targetWorkspaceId,
        vivExtData: {
          ...(kind === 'child' ? getCreateVivExtDataForChild(effectiveState, targetId) : getCreateVivExtDataForState(effectiveState)),
          ...vivExtData
        }
      })
    },

    async aiGroupTabs(options = {}) {
      const providerId = settingsStore.get('aiProvider') || 'gemini'
      const providerConfig = getProviderConfig(providerId)
      const apiKey = settingsStore.get(providerConfig.keySetting)
      if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
        return { success: false, reason: 'missing-key' }
      }

      if (state.windowId == null) {
        return { success: false, reason: 'no-window' }
      }

      const existingFolders = []
      const candidateTabs = []
      const tabById = new Map(state.tabs.map(t => [t.id, t]))

      for (const item of state.treeTabs) {
        const tab = tabById.get(item.id) || item.tab
        if (!tab || tab.pinned) continue

        const isFolder = !!(tab.vivExtData && tab.vivExtData.isFolder) || (typeof tab.url === 'string' && tab.url.includes('svb-folder.html'))
        if (isFolder) {
          const title = (tab.vivExtData && tab.vivExtData.fixedTitle) || tab.title || 'Folder'
          existingFolders.push({ id: item.id, title })
        } else if (item.depth === 0) {
          candidateTabs.push(tab)
        }
      }

      if (candidateTabs.length < 2) {
        return { success: false, reason: 'not-enough-tabs', count: candidateTabs.length }
      }

      const model = settingsStore.get(providerConfig.modelSetting) || providerConfig.defaultModel
      const language = settingsStore.get('geminiFolderLanguage') || 'uk'
      const fetchFn = options.fetchFn || globalThis.fetch

      let result
      try {
        result = await groupTabsWithAI({
          provider: providerConfig.id,
          apiKey,
          model,
          language,
          ungroupedTabs: candidateTabs,
          existingFolders,
          fetchFn,
        })
      } catch (error) {
        console.error(`[svb-ai] ${providerConfig.id} grouping failed`, error)
        return { success: false, reason: 'api-error', error: error.message }
      }

      const groups = Array.isArray(result?.groups) ? result.groups : []
      if (groups.length === 0) {
        return { success: true, count: 0, foldersCount: 0 }
      }

      const candidateIdSet = new Set(candidateTabs.map(t => t.id))
      let movedCount = 0
      let foldersCount = 0

      for (const group of groups) {
        const targetTabIds = (group.tabIds || []).filter(id => candidateIdSet.has(id))
        if (targetTabIds.length === 0) continue

        if (group.folderId != null) {
          const existingFolder = existingFolders.find(f => f.id === group.folderId)
          if (existingFolder) {
            await treeController.moveTabs(targetTabIds, existingFolder.id, 'inside', state.tabs)
            for (const id of targetTabIds) candidateIdSet.delete(id)
            movedCount += targetTabIds.length
            foldersCount++
          }
        } else if (group.newFolderName && targetTabIds.length >= 2) {
          const folderName = group.newFolderName
          const folderColor = group.color || 'blue'
          const folderBase = typeof location !== 'undefined' ? location.href : 'http://localhost/'
          const folderUrl = new URL('svb-folder.html', folderBase).href + '#svb-folder:color=' + folderColor

          const vivExtData = {
            ...getCreateVivExtDataForState(state),
            isFolder: true,
            folderColor,
            fixedTitle: folderName,
          }

          let newFolderTab = null
          if (api.createRestoredTab) {
            newFolderTab = await api.createRestoredTab(state.windowId, {
              url: folderUrl,
              active: false,
              vivExtData,
            })
          }

          if (newFolderTab && Number.isFinite(newFolderTab.id)) {
            await syncTabs({ preserveContext: true }, 'create-folder')
            await treeController.moveTabs(targetTabIds, newFolderTab.id, 'inside', state.tabs)
            for (const id of targetTabIds) candidateIdSet.delete(id)
            movedCount += targetTabIds.length
            foldersCount++
          }
        }
      }

      if (movedCount > 0) {
        pendingNativeReconcileReason = 'ai-group-tabs'
        await syncTabs({ preserveContext: true }, 'ai-group-tabs')
      }

      return { success: true, count: movedCount, foldersCount }
    },

    createChildTab(parentTabId) {
      if (state.windowId == null) return
      if (!Number.isFinite(parentTabId)) return
      treeController.registerExpectedCreation({
        kind: 'child',
        parentTabId,
      })
      const index = treeController.getCreateChildIndex(parentTabId, state.tabs)
      pendingNativeReconcileReason = 'create-child'
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        const parentTab = getTabById(parentTabId)
        if (parentTab && parentTab.workspaceId != null) {
          targetWorkspaceId = Number(parentTab.workspaceId)
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createChildTab(state.windowId, parentTabId, {
        index,
        workspaceId: targetWorkspaceId,
        vivExtData: getCreateVivExtDataForChild(effectiveState, parentTabId),
      })
    },

    createSiblingTab(tabId) {
      if (state.windowId == null) return
      if (!Number.isFinite(tabId)) return
      treeController.registerExpectedCreation({
        kind: 'sibling',
        parentTabId: tabId,
      })
      const index = treeController.getCreateSiblingIndex(tabId, state.tabs)
      pendingNativeReconcileReason = 'create-sibling'
      let targetWorkspaceId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (targetWorkspaceId == null && !state.outsideWorkspace) {
        const siblingTab = getTabById(tabId)
        if (siblingTab && siblingTab.workspaceId != null) {
          targetWorkspaceId = Number(siblingTab.workspaceId)
        }
      }

      const effectiveState = {
        ...state,
        activeWorkspaceId: targetWorkspaceId,
        outsideWorkspace: targetWorkspaceId == null && state.outsideWorkspace,
      }

      api.createChildTab(state.windowId, tabId, {
        index,
        workspaceId: targetWorkspaceId,
        vivExtData: getCreateVivExtDataForState(effectiveState),
      })
    },

    toggleCollapsed(tabId) {
      const result = treeController.toggleCollapsed(tabId, state.activeTabId, state.tabs)
      if (!result) return

      const targetTab = state.tabs.find(t => t.id === tabId)
      if (targetTab && targetTab.vivExtData && targetTab.vivExtData.svbTree) {
        targetTab.vivExtData.svbTree.collapsed = !targetTab.vivExtData.svbTree.collapsed
      }

      const patch = {
        treeTabs: result.treeTabs,
      }

      if (Number.isFinite(result.activateTabId)) {
        releaseContextLock()
        pendingActiveRepairTabId = null
        patch.activeTabId = result.activateTabId
        api.activateTab(result.activateTabId)
      }

      setState(patch)
    },

    collapseAll() {
      const result = treeController.collapseAll(state.activeTabId, state.tabs)
      if (!result) return

      for (const t of state.tabs) {
        if (t && t.vivExtData && t.vivExtData.svbTree) {
          t.vivExtData.svbTree.collapsed = true
        }
      }

      const patch = {
        treeTabs: result.treeTabs,
      }

      if (Number.isFinite(result.activateTabId)) {
        releaseContextLock()
        pendingActiveRepairTabId = null
        patch.activeTabId = result.activateTabId
        api.activateTab(result.activateTabId)
      }

      setState(patch)
    },

    async moveTreeTab(tabId, targetId, position) {
      if (!await treeController.moveTab(tabId, targetId, position, state.tabs)) return false
      pendingNativeReconcileReason = 'move-tree-tab'
      await syncTabs({ preserveContext: true }, 'move-tree-tab')
      return true
    },

    async moveTreeTabs(tabIds, targetId, position) {
      if (!await treeController.moveTabs(tabIds, targetId, position, state.tabs)) return false
      pendingNativeReconcileReason = 'move-tree-tabs'
      await syncTabs({ preserveContext: true }, 'move-tree-tabs')
      return true
    },

    async moveSelectionToTop(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      if (targetIds.length === 0) return false
      if (!await treeController.moveTabsToTop(targetIds, state.tabs)) return false
      pendingNativeReconcileReason = 'move-top'
      await syncTabs({ preserveContext: true }, 'move-top')
      return true
    },

    async moveSelectionToBottom(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      if (targetIds.length === 0) return false
      if (!await treeController.moveTabsToBottom(targetIds, state.tabs)) return false
      pendingNativeReconcileReason = 'move-bottom'
      await syncTabs({ preserveContext: true }, 'move-bottom')
      return true
    },

    restoreLastClosedTab() {
      if (!api.restoreLastClosedTab) return
      api.restoreLastClosedTab().catch(error => console.error('[svb] cannot restore tab', error))
    },

    async moveSelectionToNewWindow(tabId, selectedIds) {
      const targetIds = getTreeActionTargetIds(tabId, selectedIds)
      if (targetIds.length === 0 || !api.moveTabsToNewWindow) return

      try {
        await api.moveTabsToNewWindow(targetIds)
      } catch (error) {
        console.error('[svb] moveSelectionToNewWindow failed', error)
      } finally {
        await syncTabs({ preserveContext: true }, 'move-window')
      }
    },

    async moveSelectionToWorkspace(tabId, selectedIds, workspaceId) {
      const targetId = workspaceId == null || workspaceId === '' ? null : Number(workspaceId)
      if (targetId !== null && !Number.isFinite(targetId)) return
      try {
        await moveTabsToWorkspace(getTreeActionTargetIds(tabId, selectedIds), targetId)
      } catch (error) {
        console.error('[svb] moveSelectionToWorkspace failed', error)
      } finally {
        await syncTabs({ preserveContext: true }, 'move-workspace')
      }
    },

    // Switch the panel (and the browser) to another workspace. Vivaldi has no
    // "activate workspace" API exposed here, so we activate a tab that belongs
    // to the target workspace; the active-tab change drives the context switch.
    // Switch the active workspace via Vivaldi's native manager. Works for empty
    // workspaces too; the workspace-store change re-syncs the panel.
    switchToWorkspace(workspaceId) {
      if (state.windowId == null || !api.activateWorkspace) return
      const targetId = workspaceId == null ? null : Number(workspaceId)
      const currentId = state.outsideWorkspace ? null : (state.activeWorkspaceId ?? null)
      if (currentId === targetId) return

      releaseContextLock()
      pendingActiveRepairTabId = null
      api.activateWorkspace(state.windowId, targetId)
    },

    async createWorkspaceAndMoveSelection(tabId, selectedIds, name) {
      if (state.windowId == null || !api.createWorkspace) return
      const targetIds = getTreeActionTargetIds(tabId, selectedIds)
      if (targetIds.length === 0) return

      const workspaceName = typeof name === 'string' && name.trim() ? name.trim() : 'New Workspace'
      const existingWorkspaces = api.getWorkspaces ? await api.getWorkspaces() : (state.workspaces || [])
      const existingIds = new Set(existingWorkspaces.map(w => Number(w.id)))

      releaseContextLock()
      pendingActiveRepairTabId = null
      try {
        const created = await api.createWorkspace(workspaceName)

        let newWorkspaceId = created && typeof created === 'object' && Number.isFinite(Number(created.id))
          ? Number(created.id)
          : (typeof created === 'number' && Number.isFinite(created) ? created : null)

        if (newWorkspaceId == null && api.getWorkspaces) {
          for (let attempt = 0; attempt < 10; attempt++) {
            const latest = await api.getWorkspaces()
            const found = latest.find(w => !existingIds.has(Number(w.id)))
            if (found && Number.isFinite(Number(found.id))) {
              newWorkspaceId = Number(found.id)
              break
            }
            await new Promise(r => setTimeout(r, 50))
          }
        }

        if (newWorkspaceId != null) {
          await moveTabsToWorkspace(targetIds, newWorkspaceId)
          if (api.activateWorkspace) {
            api.activateWorkspace(state.windowId, newWorkspaceId)
          }
        }
      } catch (error) {
        console.error('[svb] createWorkspaceAndMoveSelection failed', error)
      } finally {
        await syncTabs({ preserveContext: true }, 'move-workspace')
      }
    },

    // Create a workspace natively (Vivaldi assigns the id, persists it, and
    // switches to the new empty workspace — same as the native "+").
    createWorkspace(name) {
      if (!api.createWorkspace) return
      const workspaceName = typeof name === 'string' && name.trim() ? name.trim() : 'New Workspace'
      releaseContextLock()
      pendingActiveRepairTabId = null
      api.createWorkspace(workspaceName)
    },

    async renameWorkspace(workspaceId, name) {
      if (!api.setWorkspaceName) return
      const targetId = Number(workspaceId)
      const nextName = typeof name === 'string' ? name.trim() : ''
      if (!Number.isFinite(targetId) || !nextName) return
      api.setWorkspaceName(targetId, nextName)
      await syncTabs({ preserveContext: true }, 'workspaces')
    },

    // Delete a workspace natively: Vivaldi switches away, closes the
    // workspace's tabs, and removes it ("Delete Workspace").
    async deleteWorkspace(workspaceId) {
      if (state.windowId == null || !api.deleteWorkspace) return
      const targetId = Number(workspaceId)
      if (!Number.isFinite(targetId)) return

      releaseContextLock()
      pendingActiveRepairTabId = null
      await api.deleteWorkspace(state.windowId, targetId)
      await syncTabs({ preserveContext: false }, 'workspaces')
    },

    async togglePinnedForSelection(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const tab = getTabById(tabId)
      const isFolder = tab && tab.vivExtData && tab.vivExtData.isFolder

      if (isFolder) {
        const currentlyPinned = tab.vivExtData && tab.vivExtData.pinnedFolder
        const nextPinned = !currentlyPinned

        // Store pinnedFolder at top level of vivExtData (not inside svbTree)
        // so tree persistence doesn't overwrite it
        await updateVivExtDataForTabs([tabId], targetTab => {
          const previousData = targetTab && targetTab.vivExtData && typeof targetTab.vivExtData === 'object' ? targetTab.vivExtData : {}
          return {
            ...previousData,
            pinnedFolder: nextPinned
          }
        })

        // If pinning, physically move folder to the very top of the tree
        if (nextPinned) {
          const firstRootTab = state.treeTabs.find(item => item.depth === 0 && item.id !== tabId)
          if (firstRootTab) {
            await treeController.moveTab(tabId, firstRootTab.id, 'before', state.tabs)
          }
        } else {
          // If unpinning, physically move folder below the last pinned folder
          const firstUnpinnedRootTab = state.treeTabs.find(item => {
            if (item.depth !== 0 || item.id === tabId) return false
            const t = getTabById(item.id)
            return !(t && t.vivExtData && t.vivExtData.pinnedFolder)
          })
          if (firstUnpinnedRootTab) {
            await treeController.moveTab(tabId, firstUnpinnedRootTab.id, 'before', state.tabs)
          } else {
            const lastRootTab = state.treeTabs.slice().reverse().find(item => item.depth === 0 && item.id !== tabId)
            if (lastRootTab) {
              await treeController.moveTab(tabId, lastRootTab.id, 'after', state.tabs)
            }
          }
        }

        pendingNativeReconcileReason = 'toggle-pinned-folder'
        await syncTabs({ preserveContext: true }, 'toggle-pinned-folder')
      } else {
        await updateTabs(targetIds, { pinned: !(tab && tab.pinned) })
      }
    },

    async toggleMutedForSelection(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const tab = getTabById(tabId)
      const muted = !(tab && tab.muted)
      await updateTabs(targetIds, { muted })
    },

    async refreshWorkspaces() {
      if (!api.getWorkspaces) return
      try {
        const workspaces = await api.getWorkspaces()
        if (Array.isArray(workspaces)) {
          state = { ...state, workspaces }
          notify()
        }
      } catch (e) {
        console.warn('[svb] manual refreshWorkspaces failed', e)
      }
    },

    async renameTab(tabId, title) {
      if (!Number.isFinite(tabId) || !api.updateVivExtData) return

      const nextTitle = typeof title === 'string' ? title.trim() : ''
      await updateVivExtDataForTabs([tabId], tab => {
        const nextData = {
          ...(tab.vivExtData && typeof tab.vivExtData === 'object' ? tab.vivExtData : {}),
        }

        if (nextTitle) {
          nextData.fixedTitle = nextTitle
        } else {
          nextData.fixedTitle = null
        }

        return nextData
      })
    },

    async setColorForSelection(tabId, selectedIds, colorKey) {
      const nextColor = normalizeTabColor(colorKey)
      const targetIds = getActionTargetIds(tabId, selectedIds)
      await updateVivExtDataForTabs(targetIds, tab => {
        const nextData = {
          ...(tab.vivExtData && typeof tab.vivExtData === 'object' ? tab.vivExtData : {}),
        }

        if (nextColor) {
          nextData.tabColor = nextColor
        } else {
          nextData.tabColor = null
        }

        return nextData
      })
    },

    async duplicateTab(tabId) {
      if (!api.duplicateTab) return
      const beforeIds = new Set(getAllVisibleTabs().map(tab => tab.id))
      pendingNativeReconcileReason = 'duplicate'
      const duplicatedTab = await api.duplicateTab(tabId)
      let duplicatedTabId = duplicatedTab && Number(duplicatedTab.id)
      await syncTabs({ preserveContext: true })

      if (!Number.isFinite(duplicatedTabId)) {
        const duplicatedVisibleTab = getAllVisibleTabs().find(tab => !beforeIds.has(tab.id) && tab.active)
          || getAllVisibleTabs().find(tab => !beforeIds.has(tab.id))
        duplicatedTabId = duplicatedVisibleTab ? duplicatedVisibleTab.id : null
      }

      if (!Number.isFinite(duplicatedTabId)) return
      if (!state.tabs.some(tab => tab.id === tabId) || !state.tabs.some(tab => tab.id === duplicatedTabId)) return
      if (!await treeController.moveTab(duplicatedTabId, tabId, 'after', state.tabs)) return
      pendingNativeReconcileReason = 'duplicate-position'
      await syncTabs({ preserveContext: true })
    },

    reloadSelection(tabId, selectedIds) {
      if (!api.reloadTab) return
      const targetIds = getActionTargetIds(tabId, selectedIds)
      for (const id of targetIds) api.reloadTab(id)
    },

    async discardTabSafely(id) {
      if (!api.discardTab) return
      const tab = getTabById(id)
      if (!tab) return

      const oldIndex = tab.index
      let oldSiblingAnchorId = null
      let isBefore = false
      let oldParentId = null

      const nodeIndex = state.treeTabs.findIndex(t => t.id === id)
      if (nodeIndex !== -1) {
        const node = state.treeTabs[nodeIndex]
        oldParentId = node.parentId
        const siblings = state.treeTabs.filter(t => t.parentId === node.parentId)
        const siblingIndex = siblings.findIndex(t => t.id === id)

        if (siblingIndex > 0) {
          oldSiblingAnchorId = siblings[siblingIndex - 1].id
          isBefore = false
        } else if (siblingIndex === 0 && siblings.length > 1) {
          oldSiblingAnchorId = siblings[1].id
          isBefore = true
        }
      } else if (typeof treeController.getParentId === 'function') {
        oldParentId = treeController.getParentId(id)
      }

      const newTabId = await api.discardTab(id)
      if (newTabId && newTabId !== id) {
        if (oldSiblingAnchorId != null) {
          treeController.registerExpectedCreation({
            kind: 'sibling',
            parentTabId: oldSiblingAnchorId,
            position: isBefore ? 'before' : 'after'
          })
        } else if (oldParentId != null) {
          treeController.registerExpectedCreation({
            kind: 'child',
            parentTabId: oldParentId
          })
        }

        if (api.moveTab && oldIndex != null) {
          await api.moveTab(newTabId, oldIndex).catch(() => {})
        }

        const tryAttach = () => {
          if (oldSiblingAnchorId != null) {
            treeController.moveTab(newTabId, oldSiblingAnchorId, isBefore ? 'before' : 'after', state.tabs).catch(() => {})
          } else if (oldParentId != null) {
            treeController.moveTab(newTabId, oldParentId, 'inside', state.tabs).catch(() => {})
          }
        }

        tryAttach()
        setTimeout(tryAttach, 50)
        setTimeout(tryAttach, 200)
      }
    },

    // Hibernate the active tab (switches to an adjacent tab first since Chromium cannot discard the active tab)
    async hibernateActiveTab(tabId) {
      if (!api.discardTab) return
      const targetId = Number.isFinite(state.activeTabId) ? state.activeTabId : tabId
      if (!Number.isFinite(targetId)) return
      const tab = getTabById(targetId)
      if (!tab) return

      if (tab.active) {
        await activateBeforeCloseIfNeeded([targetId], { forHibernate: true })
        await syncTabs({ preserveContext: true }, 'hibernate-active')
      }

      const updatedTab = getTabById(targetId)
      if (updatedTab && !updatedTab.active && !updatedTab.discarded) {
        await this.discardTabSafely(targetId)
      }
    },

    // Hibernate all other non-active tabs in the panel
    async hibernateOtherTabs(tabId) {
      if (!api.discardTab) return
      const keepId = Number.isFinite(tabId) ? tabId : state.activeTabId
      const orderIds = getPanelOrderIds()
      for (const id of orderIds) {
        if (id === keepId || id === state.activeTabId) continue
        const tab = getTabById(id)
        if (tab && !tab.discarded && !tab.active) {
          await this.discardTabSafely(id)
        }
      }
    },

    // Hibernate (discard) background tabs without switching focus away from the active tab.
    // On a collapsed branch, hibernate the parent and all non-active descendants;
    // on an expanded parent, hibernate only the clicked tab.
    async hibernateSelection(tabId, selectedIds) {
      if (!api.discardTab) return
      const baseIds = getActionTargetIds(tabId, selectedIds)
      const targetIds = []
      const seen = new Set()

      for (const id of baseIds) {
        const expandedIds = typeof treeController.getCloseTargetIds === 'function'
          ? treeController.getCloseTargetIds(id)
          : []
        const idsToQueue = expandedIds.length > 0 ? expandedIds : [id]
        for (const targetId of idsToQueue) {
          if (seen.has(targetId)) continue
          seen.add(targetId)
          targetIds.push(targetId)
        }
      }

      let discardedAny = false
      for (const id of targetIds.slice().reverse()) {
        const tab = getTabById(id)
        if (tab && !tab.active && !tab.discarded) {
          await this.discardTabSafely(id)
          discardedAny = true
        }
      }

      if (discardedAny) {
        await syncTabs({ preserveContext: true }, 'hibernate-selection')
      }
    },

    copySelectionUrl(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const text = targetIds.map(id => getTabById(id)).filter(t => t && t.url).map(t => t.url).join('\n')
      if (text) navigator.clipboard.writeText(text).catch(() => {})
    },

    copySelectionTitle(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const text = targetIds.map(id => getTabById(id)).filter(t => t && t.title).map(t => t.title).join('\n')
      if (text) navigator.clipboard.writeText(text).catch(() => {})
    },

    copySelectionMarkdown(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const text = targetIds.map(id => getTabById(id)).filter(t => t && t.url).map(t => `[${t.title || t.url}](${t.url})`).join('\n')
      if (text) navigator.clipboard.writeText(text).catch(() => {})
    },

    async bookmarkTab(tabId) {
      if (!api.bookmarkTab) return
      const tab = getTabById(tabId)
      if (!tab || !tab.url) return
      await api.bookmarkTab({ title: tab.title || tab.url, url: tab.url })
    },

    async bookmarkSelection(tabId, selectedIds) {
      if (!api.bookmarkTab) return
      const targetIds = getActionTargetIds(tabId, selectedIds)
      for (const id of targetIds) {
        const tab = getTabById(id)
        if (tab && tab.url) {
          await api.bookmarkTab({ title: tab.title || tab.url, url: tab.url })
        }
      }
    },

    async saveTreeAsBookmark(tabId) {
      if (!api.saveBookmarkTree) return
      const tree = treeController.getBookmarkTree(tabId, state.tabs)
      if (!tree) return
      await api.saveBookmarkTree(tree)
      await syncTabs({ preserveContext: true })
    },

    async openSavedBookmarkTree(bookmarkTreeId) {
      if (state.windowId == null || !api.getSavedBookmarkTree || !api.createRestoredTab) return
      const tree = await api.getSavedBookmarkTree(bookmarkTreeId)
      if (!tree || !tree.url) return

      const baseVivExtData = getCreateVivExtDataForState(state) || {}
      const restoredNodes = []
      let createdCount = 0

      async function createNode(node, parentId) {
        let folderUrl = node.url
        if (node.isFolder) {
          folderUrl = new URL('svb-folder.html', location.href).href + '#svb-folder:color=blue'
        }

        const tab = await api.createRestoredTab(state.windowId, {
          url: folderUrl,
          active: createdCount === 0 && !node.isFolder,
          vivExtData: {
            ...baseVivExtData,
            fixedTitle: node.title,
            ...(node.isFolder ? { isFolder: true, folderColor: 'blue' } : {})
          },
        })
        const tabId = tab && Number(tab.id)
        if (!Number.isFinite(tabId)) return null

        createdCount += 1
        restoredNodes.push({
          tabId,
          parentId: Number.isFinite(parentId) ? parentId : null,
          collapsed: !!node.collapsed,
        })

        for (const child of Array.isArray(node.children) ? node.children : []) {
          await createNode(child, tabId)
        }

        return tabId
      }

      await createNode(tree, null)
      if (restoredNodes.length === 0) return

      await syncTabs({ preserveContext: true })
      if (treeController.restoreBookmarkTree(restoredNodes, state.tabs)) {
        pendingNativeReconcileReason = 'restore-bookmark-tree'
      }
      await syncTabs({ preserveContext: true })
    },

    async deleteSavedBookmarkTree(bookmarkTreeId) {
      if (!api.deleteSavedBookmarkTree) return
      const id = bookmarkTreeId == null ? '' : String(bookmarkTreeId)
      if (!id) return

      pendingDeletedBookmarkTreeIds.add(id)
      setState({
        savedBookmarkTrees: state.savedBookmarkTrees.filter(tree => String(tree.id) !== id),
      })

      try {
        await api.deleteSavedBookmarkTree(id)
        await syncTabs({ preserveContext: true })
      } catch (error) {
        pendingDeletedBookmarkTreeIds.delete(id)
        await syncTabs({ preserveContext: true })
        throw error
      }
    },

    closeSelection(tabId, selectedIds) {
      const targetIds = getActionTargetIds(tabId, selectedIds)
      const expandedTargetIds = []
      for (const targetId of targetIds) {
        const tab = getTabById(targetId)
        const isFolder = tab && tab.vivExtData && tab.vivExtData.isFolder
        const closeIds = isFolder ? treeController.getSubtreeTargetIds(targetId) : treeController.getCloseTargetIds(targetId)
        expandedTargetIds.push(...(closeIds.length ? closeIds : [targetId]))
      }
      closeTabIds(expandedTargetIds)
    },

    closeOtherTabs(tabId, selectedIds) {
      const keepIds = new Set(getActionTargetIds(tabId, selectedIds))
      closeTabIds(getPanelOrderIds().filter(id => !keepIds.has(id)))
    },

    closeTabsBelow(tabId) {
      const orderIds = getPanelOrderIds()
      const index = orderIds.indexOf(tabId)
      if (index === -1) return
      closeTabIds(orderIds.slice(index + 1))
    },

    closeTabsAbove(tabId) {
      const orderIds = state.treeTabs.map(item => item.id)
      const index = orderIds.indexOf(tabId)
      if (index === -1) return
      closeTabIds(orderIds.slice(0, index))
    },
  }
}

module.exports = { createTabStore }
