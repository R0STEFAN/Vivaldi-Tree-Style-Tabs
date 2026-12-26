const {
  getInternalPageFaviconUrl,
  getInternalPageTitle,
  isStartPageUrl,
  isSettingsUrl,
} = require('./internal-page-meta.js')
const { createVivaldiBridge } = require('./vivaldi-bridge.js')
const { settingsStore } = require('../store/settings-store.js')

function promisifyChromeApi(fn, ...args) {
  return new Promise((resolve, reject) => {
    try {
      let resolved = false
      const maybePromise = fn(...args, result => {
        if (resolved) return
        resolved = true
        const runtimeError = chrome.runtime && chrome.runtime.lastError
        if (runtimeError) {
          reject(new Error(runtimeError.message))
          return
        }
        resolve(result)
      })
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(
          res => {
            if (!resolved) {
              resolved = true
              resolve(res)
            }
          },
          err => {
            if (!resolved) {
              resolved = true
              reject(err)
            }
          }
        )
      }
    } catch (error) {
      reject(error)
    }
  })
}

const VIVALDI_START_PAGE_URL = 'chrome://vivaldi-webui/startpage?section=Speed-dials'
const VIVALDI_BLANK_PAGE_URL = 'about:blank'
const VIVALDI_HOMEPAGE_PREF = 'vivaldi.homepage'
const VIVALDI_NEW_PAGE_LINK_PREF = 'vivaldi.tabs.new_page.link'
const VIVALDI_NEW_PAGE_CUSTOM_URL_PREF = 'vivaldi.tabs.new_page.custom_url'
const VIVALDI_WORKSPACES_PREF = 'vivaldi.workspaces.list'
const TREE_BOOKMARK_PREFIX = '[TTV] '
const TREE_BOOKMARK_CONTAINER_TITLE = 'TreeTabsVivaldi'
const VIVALDI_DEFAULT_WORKSPACE_ICON = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M3.5 8.5V11.9648C3.5 12.2992 3.66819 12.6099 3.97304 12.7472C4.63034 13.0433 5.97266 13.5 8 13.5C10.0273 13.5 11.3697 13.0433 12.027 12.7472C12.3318 12.6099 12.5 12.2992 12.5 11.9648V8.5M14.4182 5.54402L8.0237 8.98724C8.00891 8.9952 7.99109 8.9952 7.9763 8.98724L1.58176 5.54402C1.5467 5.52515 1.5467 5.47485 1.58176 5.45598L7.9763 2.01276C7.99109 2.0048 8.00891 2.0048 8.0237 2.01276L14.4182 5.45598C14.4533 5.47485 14.4533 5.52515 14.4182 5.54402Z" stroke-linecap="round"/>
  <path d="M14.5 5.5V10.5" stroke-linecap="round"/>
  <path d="M14.5 12.5V13.5" stroke-linecap="round"/>
</svg>
`

function serializeVivExtData(vivExtData) {
  if (!vivExtData || typeof vivExtData !== 'object') {
    return undefined
  }
  const payload = { ...vivExtData }
  return Object.keys(payload).length ? JSON.stringify(payload) : undefined
}

function parseVivExtData(value) {
  if (!value) return null

  if (typeof value === 'object') {
    return value
  }

  if (typeof value !== 'string') {
    return null
  }

  try {
    return JSON.parse(value)
  } catch (_error) {
    return null
  }
}

// Vivaldi backs web panels (and dashboard web widgets) with real tabs tagged
// with vivExtData.panelId; its own tab strip hides them, so we must too.
function isPanelTab(tab) {
  const vivExtData = parseVivExtData(tab && tab.vivExtData)
  return !!(vivExtData && vivExtData.panelId)
}

function getUrlFallbackTitle(url) {
  if (!url) return 'Untitled'
  const internalTitle = getInternalPageTitle(url)
  if (internalTitle) return internalTitle

  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'chrome:' || parsed.protocol === 'vivaldi:') {
      return parsed.hostname || parsed.pathname.replace(/^\//, '') || 'Internal Page'
    }

    return parsed.hostname || url
  } catch (_error) {
    return url
  }
}

function getDisplayTitle(tab) {
  const url = tab.url || ''
  const vivExtData = parseVivExtData(tab.vivExtData)
  const fixedTitle = vivExtData && typeof vivExtData.fixedTitle === 'string'
    ? vivExtData.fixedTitle.trim()
    : ''
  const title = tab.title && tab.title.trim() ? tab.title.trim() : ''

  if (fixedTitle) return fixedTitle
  if (isStartPageUrl(url) || isSettingsUrl(url)) {
    return getInternalPageTitle(url)
  }
  if (title && title !== url) return title
  return getUrlFallbackTitle(url)
}

function getFallbackFaviconUrl(tab) {
  const url = tab.url || ''
  const internalFaviconUrl = getInternalPageFaviconUrl(url)

  if (internalFaviconUrl) {
    return internalFaviconUrl
  }

  if (tab.favIconUrl) return tab.favIconUrl

  if (!url) return ''
  return `chrome://favicon/size/16@2x/${url}`
}

function normalizeTab(tab) {
  let vivExtData = parseVivExtData(tab.vivExtData)
  
  // Intercept Folder restoration from bookmarks via URL hash
  if (tab.url && tab.url.startsWith('data:text/html') && tab.url.includes('#svb-folder:')) {
    const isFolder = true
    let folderColor = 'blue'
    const colorMatch = tab.url.match(/#svb-folder:color=([^&]+)/)
    if (colorMatch) folderColor = colorMatch[1]

    if (!vivExtData || typeof vivExtData !== 'object') vivExtData = {}
    if (!vivExtData.isFolder) {
      vivExtData.isFolder = isFolder
      vivExtData.folderColor = folderColor
    }
  }

  return {
    id: tab.id,
    windowId: tab.windowId,
    index: tab.index,
    openerTabId: Number.isFinite(tab.openerTabId) ? tab.openerTabId : null,
    title: getDisplayTitle(tab),
    url: tab.url || '',
    pendingUrl: tab.pendingUrl || '',
    favIconUrl: getFallbackFaviconUrl(tab),
    active: !!tab.active,
    pinned: !!tab.pinned,
    audible: !!tab.audible,
    muted: !!(tab.mutedInfo && tab.mutedInfo.muted),
    discarded: !!tab.discarded,
    hidden: !!tab.hidden,
    loading: tab.status === 'loading',
    vivExtData: vivExtData && typeof vivExtData === 'object' ? vivExtData : null,
    workspaceId: (typeof tab.workspaceId !== 'undefined' && tab.workspaceId != null)
      ? tab.workspaceId
      : (vivExtData && typeof vivExtData.workspaceId !== 'undefined')
        ? vivExtData.workspaceId
        : null,
  }
}

function unwrapPrefValue(result) {
  if (result && typeof result === 'object' && !Array.isArray(result) && 'value' in result) {
    return result.value
  }
  return result
}

function normalizeCustomUrl(url) {
  const trimmed = typeof url === 'string' ? url.trim() : ''
  if (!trimmed) {
    return VIVALDI_BLANK_PAGE_URL
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) {
    return trimmed
  }
  return `http://${trimmed}`
}

function getVivaldiPrefsApi() {
  return typeof vivaldi !== 'undefined' && vivaldi && vivaldi.prefs ? vivaldi.prefs : null
}

async function fetchPrefRaw(prefsApi, path) {
  let maybePromise
  try {
    maybePromise = prefsApi.get(path)
  } catch (_error) {
    maybePromise = undefined
  }
  return maybePromise && typeof maybePromise.then === 'function'
    ? await maybePromise
    : await promisifyChromeApi(prefsApi.get, path)
}

async function getVivaldiPref(path) {
  const prefsApi = getVivaldiPrefsApi()
  if (!prefsApi || typeof prefsApi.get !== 'function') return undefined
  return unwrapPrefValue(await fetchPrefRaw(prefsApi, path))
}

async function setVivaldiPref(path, value) {
  const prefsApi = getVivaldiPrefsApi()
  if (!prefsApi || typeof prefsApi.set !== 'function') return false

  const result = prefsApi.set({ path, value })
  if (result && typeof result.then === 'function') {
    await result
  }

  return true
}

async function getConfiguredNewTabUrl() {
  let linkType = 'startpage'

  try {
    const value = await getVivaldiPref(VIVALDI_NEW_PAGE_LINK_PREF)
    linkType = typeof value === 'string' ? value : String(value ?? 'startpage')
  } catch (_error) {
    linkType = 'startpage'
  }

  if (linkType === 'homepage' || linkType === '1') {
    try {
      const homepage = await getVivaldiPref(VIVALDI_HOMEPAGE_PREF)
      return typeof homepage === 'string' && homepage ? homepage : VIVALDI_START_PAGE_URL
    } catch (_error) {
      return VIVALDI_START_PAGE_URL
    }
  }

  if (linkType === 'blankpage' || linkType === '2') {
    return VIVALDI_BLANK_PAGE_URL
  }

  if (linkType === 'extension' || linkType === '3') {
    return ''
  }

  if (linkType === 'custom' || linkType === '4') {
    try {
      const customUrl = await getVivaldiPref(VIVALDI_NEW_PAGE_CUSTOM_URL_PREF)
      return normalizeCustomUrl(customUrl)
    } catch (_error) {
      return VIVALDI_BLANK_PAGE_URL
    }
  }

  return VIVALDI_START_PAGE_URL
}

function isTreeBookmarkFolder(node) {
  return !!(node && !node.url && typeof node.title === 'string' && node.title.startsWith(TREE_BOOKMARK_PREFIX))
}

function getTreeBookmarkTitle(title) {
  const value = typeof title === 'string' ? title : ''
  return value.startsWith(TREE_BOOKMARK_PREFIX) ? value.slice(TREE_BOOKMARK_PREFIX.length) : value
}

function getBookmarksBarNode(roots) {
  const root = Array.isArray(roots) ? roots[0] : null
  const children = Array.isArray(root && root.children) ? root.children : []
  return children.find(child => child && child.folderType === 'bookmarks-bar')
    || children.find(child => child && child.id === '1')
    || children.find(child => child && child.folderType === 'other')
    || children.find(child => child && child.id === '2')
    || null
}

function findTreeBookmarkContainerNode(roots) {
  const bookmarksBar = getBookmarksBarNode(roots)
  const parentChildren = Array.isArray(bookmarksBar && bookmarksBar.children) ? bookmarksBar.children : []
  return parentChildren.find(child => {
    return child && !child.url && child.title === TREE_BOOKMARK_CONTAINER_TITLE
  }) || null
}

function createTabsApi() {
  const tabsApi = chrome.tabs
  const windowsApi = chrome.windows
  const sessionsApi = chrome.sessions
  const bookmarksApi = chrome.bookmarks
  const pendingVivExtUpdateTabIds = new Set()
  const vivaldiBridge = createVivaldiBridge({
    getPrefsApi: getVivaldiPrefsApi,
    setPref: setVivaldiPref,
    promisifyChromeApi,
    workspacesPrefPath: VIVALDI_WORKSPACES_PREF,
    defaultWorkspaceIcon: VIVALDI_DEFAULT_WORKSPACE_ICON,
  })

  return {
    async getCurrentWindowId() {
      if (typeof window !== 'undefined' && Number.isFinite(window.vivaldiWindowId)) {
        return window.vivaldiWindowId
      }
      const win = await promisifyChromeApi(windowsApi.getCurrent, { populate: false })
      return win.id
    },

    async newTab(windowId, url, options = {}) {
      return vivaldiBridge.newTab(windowId, url, options)
    },

    async notifyActiveWorkspace(windowId, workspaceId) {
      return vivaldiBridge.notifyActiveWorkspace(windowId, workspaceId)
    },

    async getTabs(windowId) {
      const tabs = await promisifyChromeApi(tabsApi.query, { windowId })
      return tabs.filter(tab => !isPanelTab(tab)).map(normalizeTab)
    },

    async getWorkspaces() {
      return vivaldiBridge.getWorkspaces()
    },

    getActiveWorkspaceId(windowId) {
      return vivaldiBridge.getActiveWorkspaceId(windowId)
    },

    createWorkspace(name = 'New Workspace') {
      return vivaldiBridge.createWorkspace(name)
    },

    createWorkspaceWithId(workspaceId, name = 'New Workspace') {
      return vivaldiBridge.createWorkspaceWithId(workspaceId, name)
    },

    async deleteWorkspace(windowId, workspaceId) {
      return vivaldiBridge.deleteWorkspace(windowId, workspaceId)
    },

    activateWorkspace(windowId, workspaceId) {
      return vivaldiBridge.activateWorkspace(windowId, workspaceId)
    },

    setWorkspaceName(workspaceId, name) {
      return vivaldiBridge.setWorkspaceName(workspaceId, name)
    },

    onWorkspacesChanged(listener) {
      return vivaldiBridge.onWorkspacesChanged(listener)
    },

    async moveTabsToWorkspace(tabIds, workspaceId, windowId) {
      return vivaldiBridge.moveTabsToWorkspace(tabIds, workspaceId, windowId)
    },

    async activateTab(tabId) {
      if (!Number.isFinite(tabId)) return null
      return promisifyChromeApi(tabsApi.update, tabId, { active: true })
    },

    async updateTab(tabId, properties) {
      if (!Number.isFinite(tabId) || !properties || typeof properties !== 'object') return null
      return promisifyChromeApi(tabsApi.update, tabId, properties)
    },

    setOpenerTab(tabId, openerTabId) {
      if (!Number.isFinite(tabId) || !Number.isFinite(openerTabId)) return
      tabsApi.update(tabId, { openerTabId })
    },

    async moveTab(tabId, index) {
      if (!Number.isFinite(tabId) || !Number.isFinite(index)) return null
      return promisifyChromeApi(tabsApi.move, tabId, { index })
    },

    async closeTab(tabId) {
      if (!Number.isFinite(tabId)) return null
      return promisifyChromeApi(tabsApi.remove, tabId)
    },

    async closeTabs(tabIds) {
      if (!Array.isArray(tabIds) || tabIds.length === 0) return null
      return promisifyChromeApi(tabsApi.remove, tabIds)
    },

    async duplicateTab(tabId) {
      if (!Number.isFinite(tabId) || typeof tabsApi.duplicate !== 'function') return null
      return promisifyChromeApi(tabsApi.duplicate, tabId)
    },

    reloadTab(tabId, bypassCache = false) {
      if (!Number.isFinite(tabId) || typeof tabsApi.reload !== 'function') return
      tabsApi.reload(tabId, { bypassCache: !!bypassCache })
    },

    async discardTab(tabId) {
      if (!Number.isFinite(tabId) || typeof tabsApi.discard !== 'function') return null
      try {
        const newTab = await tabsApi.discard(tabId)
        return newTab ? newTab.id : null
      } catch (err) {
        try {
          const newTab = await promisifyChromeApi(tabsApi.discard, tabId)
          return newTab ? newTab.id : null
        } catch (fallbackErr) {
          console.error('[svb] discardTab failed:', err, fallbackErr)
          return null
        }
      }
    },

    async bookmarkTab({ title, url } = {}) {
      if (!bookmarksApi || typeof bookmarksApi.create !== 'function' || !url) return null
      let parentId
      try {
        if (typeof bookmarksApi.getTree === 'function') {
          const roots = await promisifyChromeApi(bookmarksApi.getTree)
          const bookmarksBar = getBookmarksBarNode(roots)
          parentId = bookmarksBar ? bookmarksBar.id : undefined
        }
      } catch (error) {}
      const properties = { title: title || url, url }
      if (parentId) properties.parentId = parentId
      return promisifyChromeApi(bookmarksApi.create, properties)
    },

    async tileTabs(tabIds, layout) {
      return vivaldiBridge.tileTabs(tabIds, layout)
    },

    syncNativeSelection(tabIds) {
      return vivaldiBridge.setSelectedTabs(tabIds)
    },

    async restoreLastClosedTab() {
      if (!sessionsApi || typeof sessionsApi.restore !== 'function') return null
      return new Promise((resolve, reject) => {
        try {
          sessionsApi.restore(result => {
            const runtimeError = chrome.runtime && chrome.runtime.lastError
            if (runtimeError) {
              reject(new Error(runtimeError.message))
              return
            }
            resolve(result)
          })
        } catch (error) {
          reject(error)
        }
      })
    },

    async getSavedBookmarkTrees() {
      if (!bookmarksApi || typeof bookmarksApi.getTree !== 'function') return []
      const roots = await promisifyChromeApi(bookmarksApi.getTree)
      const container = findTreeBookmarkContainerNode(roots)
      if (!container) return []
      const result = (Array.isArray(container.children) ? container.children : [])
        .filter(child => isTreeBookmarkFolder(child))
        .map(child => ({
          id: child.id,
          title: getTreeBookmarkTitle(child.title),
        }))
      return result.sort((left, right) => String(left.title || '').localeCompare(String(right.title || '')))
    },

    async saveBookmarkTree(tree) {
      if (!bookmarksApi || typeof bookmarksApi.create !== 'function') return null
      if (!tree || !tree.url) return null

      async function getTreeBookmarkContainerId() {
        if (typeof bookmarksApi.getTree !== 'function') return undefined
        const roots = await promisifyChromeApi(bookmarksApi.getTree)
        const bookmarksBar = getBookmarksBarNode(roots)
        const parentId = bookmarksBar ? bookmarksBar.id : undefined
        const existingContainer = findTreeBookmarkContainerNode(roots)
        if (existingContainer) return existingContainer.id

        const container = await promisifyChromeApi(bookmarksApi.create, {
          ...(parentId ? { parentId } : {}),
          title: TREE_BOOKMARK_CONTAINER_TITLE,
        })
        return container.id
      }

      async function createTreeFolder(node, parentId) {
        const titleSuffix = node.isFolder ? '[Folder] ' : ''
        const folder = await promisifyChromeApi(bookmarksApi.create, {
          ...(parentId ? { parentId } : {}),
          title: `${TREE_BOOKMARK_PREFIX}${titleSuffix}${node.title || 'Saved Tree'}`,
        })
        await promisifyChromeApi(bookmarksApi.create, {
          parentId: folder.id,
          title: node.title || node.url,
          url: node.url,
        })

        for (const child of Array.isArray(node.children) ? node.children : []) {
          if (child && Array.isArray(child.children) && child.children.length > 0) {
            await createTreeFolder(child, folder.id)
            continue
          }

          if (child && child.url) {
            await promisifyChromeApi(bookmarksApi.create, {
              parentId: folder.id,
              title: child.title || child.url,
              url: child.url,
            })
          }
        }

        return folder
      }

      return createTreeFolder(tree, await getTreeBookmarkContainerId())
    },

    async getSavedBookmarkTree(folderId) {
      if (!bookmarksApi || typeof bookmarksApi.getSubTree !== 'function') return null
      if (folderId == null || folderId === '') return null
      const nodes = await promisifyChromeApi(bookmarksApi.getSubTree, String(folderId))
      const root = Array.isArray(nodes) ? nodes[0] : null
      if (!isTreeBookmarkFolder(root)) return null

      function parseFolder(folder) {
        const children = Array.isArray(folder && folder.children) ? folder.children : []
        const parentBookmark = children.find(child => child && child.url)
        if (!parentBookmark) return null

        const parsed = {
          title: parentBookmark.title || getTreeBookmarkTitle(folder.title) || parentBookmark.url,
          url: parentBookmark.url,
          isFolder: !!(parentBookmark.url && parentBookmark.url.includes('#svb-folder:data=')),
          children: [],
        }
        let skippedParent = false

        for (const child of children) {
          if (!skippedParent && child.id === parentBookmark.id) {
            skippedParent = true
            continue
          }

          if (isTreeBookmarkFolder(child)) {
            const subtree = parseFolder(child)
            if (subtree) parsed.children.push(subtree)
            continue
          }

          if (child && child.url) {
            parsed.children.push({
              title: child.title || child.url,
              url: child.url,
              isFolder: !!(child.url && child.url.includes('#svb-folder:data=')),
              children: [],
            })
          }
        }

        return parsed
      }

      return parseFolder(root)
    },

    async deleteSavedBookmarkTree(folderId) {
      if (!bookmarksApi || typeof bookmarksApi.removeTree !== 'function') return false
      if (folderId == null || folderId === '') return false
      await promisifyChromeApi(bookmarksApi.removeTree, String(folderId))
      return true
    },

    async moveTabsToNewWindow(tabIds) {
      const ids = Array.isArray(tabIds) ? tabIds.filter(Number.isFinite) : []
      if (ids.length === 0) return null

      if (await vivaldiBridge.detachTabsToNewWindow(ids)) return { native: true }
      if (!windowsApi || typeof windowsApi.create !== 'function') return null

      // 1. Strip workspaceId from metadata on tabs so Vivaldi allows cross-window transfer
      for (const id of ids) {
        try {
          const tab = await promisifyChromeApi(tabsApi.get, id)
          if (tab && tab.vivExtData) {
            const parsed = typeof tab.vivExtData === 'string' ? JSON.parse(tab.vivExtData) : { ...tab.vivExtData }
            if (parsed && typeof parsed === 'object' && parsed.workspaceId != null) {
              delete parsed.workspaceId
              await promisifyChromeApi(tabsApi.update, id, { vivExtData: JSON.stringify(parsed) })
            }
          }
        } catch (_e) {}
      }

      // 2. Try moving live tabs to a new window (keeps video playing, webview state, history)
      try {
        const newWindow = await promisifyChromeApi(windowsApi.create, { tabId: ids[0] })
        if (newWindow && newWindow.id) {
          const newWindowId = newWindow.id

          // Move the existing live tabs into the new window
          for (let i = 1; i < ids.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 80))
            await promisifyChromeApi(tabsApi.move, ids[i], {
              windowId: newWindowId,
              index: -1,
            })
          }

          // Close any default blank startpage tab created alongside the new window
          try {
            const newWinTabs = await promisifyChromeApi(tabsApi.query, { windowId: newWindowId })
            const dummyTabs = newWinTabs.filter(t => !ids.includes(t.id) && !isPanelTab(t))
            if (dummyTabs.length > 0 && newWinTabs.length > dummyTabs.length) {
              await promisifyChromeApi(tabsApi.remove, dummyTabs.map(t => t.id))
            }
          } catch (_err) {}

          // Activate first moved tab
          await promisifyChromeApi(tabsApi.update, ids[0], { active: true }).catch(() => {})

          return { windowId: newWindowId }
        }
      } catch (liveMoveError) {
        console.warn('[svb] live tab move failed, falling back to URL creation:', liveMoveError)
      }

      // 3. Fallback: recreate via URL if live move fails
      try {
        const tabObjects = await Promise.all(ids.map(id => promisifyChromeApi(tabsApi.get, id).catch(() => null)))
        const validTabs = tabObjects.filter(tab => tab && typeof tab.url === 'string' && tab.url)
        if (validTabs.length > 0) {
          const firstTab = validTabs[0]
          const newWindow = await promisifyChromeApi(windowsApi.create, {
            url: firstTab.url,
            incognito: !!firstTab.incognito
          })
          if (newWindow && newWindow.id) {
            if (validTabs.length > 1) {
              for (const childTab of validTabs.slice(1)) {
                try {
                  await promisifyChromeApi(tabsApi.create, {
                    windowId: newWindow.id,
                    url: childTab.url,
                    vivExtData: serializeVivExtData(childTab.vivExtData),
                  })
                } catch (_err) {}
              }
            }
            await promisifyChromeApi(tabsApi.remove, ids).catch(() => {})
            return { windowId: newWindow.id }
          }
        }
      } catch (fallbackError) {
        console.error('[svb] fallback window creation failed:', fallbackError)
      }

      return null
    },

    async updateVivExtData(tabId, vivExtData) {
      pendingVivExtUpdateTabIds.add(tabId)
      try {
        return await promisifyChromeApi(
          tabsApi.update,
          tabId,
          { vivExtData: JSON.stringify(vivExtData || {}) }
        )
      } catch (error) {
        pendingVivExtUpdateTabIds.delete(tabId)
        throw error
      }
    },

    async createRestoredTab(windowId, options = {}) {
      if (windowId == null) return null
      const targetWorkspaceId = options.workspaceId !== undefined
        ? options.workspaceId
        : (options.vivExtData && typeof options.vivExtData === 'object' && options.vivExtData.workspaceId !== undefined
            ? options.vivExtData.workspaceId
            : undefined)

      if (targetWorkspaceId != null && vivaldiBridge.notifyActiveWorkspace) {
        await vivaldiBridge.notifyActiveWorkspace(windowId, Number(targetWorkspaceId))
      }

      const vivExtData = serializeVivExtData(options.vivExtData)

      if (vivaldiBridge && typeof vivaldiBridge.newTab === 'function') {
        try {
          const tabId = await vivaldiBridge.newTab(windowId, options.url || null, {
            index: Number.isFinite(options.index) ? options.index : undefined,
            active: !!options.active,
            workspaceId: targetWorkspaceId != null ? Number(targetWorkspaceId) : undefined,
            vivExtData: vivExtData ? parseVivExtData(vivExtData) : options.vivExtData,
          })
          if (tabId) {
            if (vivExtData && typeof tabsApi.update === 'function') {
              await promisifyChromeApi(tabsApi.update, tabId, { vivExtData }).catch(() => {})
            }
            const tabObj = await promisifyChromeApi(tabsApi.get, tabId).catch(() => null)
            if (tabObj) return normalizeTab(tabObj)
            return { id: tabId, windowId, workspaceId: targetWorkspaceId, vivExtData: parseVivExtData(vivExtData) }
          }
        } catch (nativeError) {
          console.warn('[svb] native newTab failed in createRestoredTab, falling back to chrome.tabs.create', nativeError)
        }
      }

      const createProperties = {
        windowId,
        active: !!options.active,
        transition: 'auto_bookmark',
        ignoreLinkRouting: true,
      }

      if (targetWorkspaceId != null) {
        createProperties.workspaceId = Number(targetWorkspaceId)
      }

      if (typeof options.url === 'string' && options.url) {
        createProperties.url = options.url
      }

      if (Number.isFinite(options.index)) {
        createProperties.index = options.index
      }

      if (vivExtData) {
        createProperties.vivExtData = vivExtData
      }

      return normalizeTab(await promisifyChromeApi(tabsApi.create, createProperties))
    },

    isOwnVivExtUpdate(tabId, changeInfo) {
      if (!pendingVivExtUpdateTabIds.has(tabId)) return false
      const info = changeInfo && typeof changeInfo === 'object' ? changeInfo : {}
      // If substantive tab properties like URL or title changed, this is not just our metadata update.
      if (info.url !== undefined || info.title !== undefined) {
        return false
      }
      pendingVivExtUpdateTabIds.delete(tabId)
      return true
    },

    createTab(windowId, options = {}) {
      tabsApi.query({ windowId }, async tabs => {
        const isTopMode = settingsStore.get('newTabPlacement') === 'top'
        const targetWorkspaceId = options.workspaceId !== undefined
          ? options.workspaceId
          : (options.vivExtData && typeof options.vivExtData === 'object' && options.vivExtData.workspaceId !== undefined
              ? options.vivExtData.workspaceId
              : undefined)

        let index
        if (Number.isFinite(options.index)) {
          index = options.index
        } else if (targetWorkspaceId != null) {
          const workspaceTabs = Array.isArray(tabs)
            ? tabs.filter(t => {
                const ws = t.workspaceId != null
                  ? t.workspaceId
                  : (parseVivExtData(t.vivExtData)?.workspaceId)
                return ws != null && Number(ws) === Number(targetWorkspaceId)
              })
            : []
          if (isTopMode) {
            index = workspaceTabs.length > 0 ? workspaceTabs[0].index : undefined
          } else {
            index = workspaceTabs.length > 0 ? workspaceTabs[workspaceTabs.length - 1].index + 1 : undefined
          }
        } else {
          const pinnedCount = Array.isArray(tabs) ? tabs.filter(t => t.pinned).length : 0
          index = isTopMode ? pinnedCount : (Array.isArray(tabs) ? tabs.length : undefined)
        }

        const url = typeof options.url === 'string' && options.url
          ? options.url
          : await getConfiguredNewTabUrl()

        const vivExtData = serializeVivExtData(options.vivExtData)

        // Ensure Vivaldi knows about the active workspace before creating the tab
        if (targetWorkspaceId != null && vivaldiBridge.notifyActiveWorkspace) {
          await vivaldiBridge.notifyActiveWorkspace(windowId, Number(targetWorkspaceId))
        }

        // Try native PageActions.newTab first if available
        if (vivaldiBridge.newTab) {
          try {
            const tabId = await vivaldiBridge.newTab(windowId, url || null, {
              index: Number.isFinite(index) ? index : undefined,
              workspaceId: targetWorkspaceId != null ? Number(targetWorkspaceId) : undefined,
            })
            if (tabId) {
              if (vivExtData && typeof tabsApi.update === 'function') {
                promisifyChromeApi(tabsApi.update, tabId, { vivExtData }).catch(() => {})
              }
              return
            }
          } catch (nativeError) {
            console.warn('[svb] native newTab failed, falling back to chrome.tabs.create', nativeError)
          }
        }

        const createProperties = {
          windowId,
          active: true,
          transition: 'auto_bookmark',
          ignoreLinkRouting: true,
        }

        if (Number.isFinite(index)) {
          createProperties.index = index
        }

        if (targetWorkspaceId != null) {
          createProperties.workspaceId = Number(targetWorkspaceId)
        }

        if (url) {
          createProperties.url = url
        }

        if (vivExtData) {
          createProperties.vivExtData = vivExtData
        }

        tabsApi.create(createProperties, createdTab => {
          if (createdTab && createdTab.id && vivExtData && typeof tabsApi.update === 'function') {
            promisifyChromeApi(tabsApi.update, createdTab.id, { vivExtData }).catch(() => {})
          }
        })
      })
    },

    createChildTab(windowId, openerTabId, options = {}) {
      void (async () => {
        const targetWorkspaceId = options.workspaceId !== undefined
          ? options.workspaceId
          : (options.vivExtData && typeof options.vivExtData === 'object' && options.vivExtData.workspaceId !== undefined
              ? options.vivExtData.workspaceId
              : undefined)

        const url = typeof options.url === 'string' && options.url
          ? options.url
          : await getConfiguredNewTabUrl()

        const vivExtData = serializeVivExtData(options.vivExtData)

        // Ensure Vivaldi knows about the active workspace before creating the tab
        if (targetWorkspaceId != null && vivaldiBridge.notifyActiveWorkspace) {
          await vivaldiBridge.notifyActiveWorkspace(windowId, Number(targetWorkspaceId))
        }

        if (vivaldiBridge && typeof vivaldiBridge.newTab === 'function') {
          try {
            const tabId = await vivaldiBridge.newTab(windowId, url, {
              index: Number.isFinite(options.index) ? options.index : undefined,
              active: options.active !== undefined ? !!options.active : true,
              workspaceId: targetWorkspaceId != null ? Number(targetWorkspaceId) : undefined,
              vivExtData: vivExtData ? parseVivExtData(vivExtData) : options.vivExtData,
              openerTabId: Number.isFinite(openerTabId) ? openerTabId : undefined,
            })
            if (tabId) {
              if (vivExtData && typeof tabsApi.update === 'function') {
                promisifyChromeApi(tabsApi.update, tabId, { vivExtData }).catch(() => {})
              }
              return
            }
          } catch (nativeError) {
            console.warn('[svb] native newTab failed in createChildTab, falling back to chrome.tabs.create', nativeError)
          }
        }

        const createProperties = {
          windowId,
          active: options.active !== undefined ? !!options.active : true,
          openerTabId: Number.isFinite(openerTabId) ? openerTabId : undefined,
          transition: 'link',
          ignoreLinkRouting: true,
        }

        if (targetWorkspaceId != null) {
          createProperties.workspaceId = Number(targetWorkspaceId)
        }

        if (url) {
          createProperties.url = url
        }

        if (Number.isFinite(options.index)) {
          createProperties.index = options.index
        }

        if (vivExtData) {
          createProperties.vivExtData = vivExtData
        }

        tabsApi.create(createProperties, createdTab => {
          if (createdTab && createdTab.id && vivExtData && typeof tabsApi.update === 'function') {
            promisifyChromeApi(tabsApi.update, createdTab.id, { vivExtData }).catch(() => {})
          }
        })
      })()
    },

    onCreated(listener) {
      const wrapped = tab => {
        if (isPanelTab(tab)) return
        listener(normalizeTab(tab))
      }
      tabsApi.onCreated.addListener(wrapped)
      return () => tabsApi.onCreated.removeListener(wrapped)
    },

    onUpdated(listener) {
      const wrapped = (tabId, changeInfo, tab) => {
        if (isPanelTab(tab)) return
        listener(tabId, changeInfo, normalizeTab(tab))
      }
      tabsApi.onUpdated.addListener(wrapped)
      return () => tabsApi.onUpdated.removeListener(wrapped)
    },

    onRemoved(listener) {
      tabsApi.onRemoved.addListener(listener)
      return () => tabsApi.onRemoved.removeListener(listener)
    },

    onReplaced(listener) {
      if (tabsApi.onReplaced) {
        tabsApi.onReplaced.addListener(listener)
        return () => tabsApi.onReplaced.removeListener(listener)
      }
      return () => {}
    },

    onMoved(listener) {
      tabsApi.onMoved.addListener(listener)
      return () => tabsApi.onMoved.removeListener(listener)
    },

    onAttached(listener) {
      tabsApi.onAttached.addListener(listener)
      return () => tabsApi.onAttached.removeListener(listener)
    },

    onDetached(listener) {
      tabsApi.onDetached.addListener(listener)
      return () => tabsApi.onDetached.removeListener(listener)
    },

    onActivated(listener) {
      tabsApi.onActivated.addListener(listener)
      return () => tabsApi.onActivated.removeListener(listener)
    },

    onBookmarksChanged(listener) {
      if (!bookmarksApi) return () => {}
      const eventNames = ['onCreated', 'onRemoved', 'onChanged', 'onMoved', 'onChildrenReordered', 'onImportEnded']
      const removers = []

      for (const eventName of eventNames) {
        const event = bookmarksApi[eventName]
        if (!event || typeof event.addListener !== 'function' || typeof event.removeListener !== 'function') {
          continue
        }

        event.addListener(listener)
        removers.push(() => event.removeListener(listener))
      }

      return () => removers.forEach(remove => remove())
    },
  }
}

module.exports = {
  createTabsApi,
  getConfiguredNewTabUrl,
  getVivaldiPref,
  unwrapPrefValue,
  normalizeCustomUrl,
  parseVivExtData,
  serializeVivExtData,
  isPanelTab,
}
