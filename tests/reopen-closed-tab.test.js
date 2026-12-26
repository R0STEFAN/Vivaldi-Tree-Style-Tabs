const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const { createTabStore } = require('../src/store/tab-store.js')
const { createTreeController } = require('../src/controllers/tree-controller.js')
const { settingsStore } = require('../src/store/settings-store.js')

function makeTab({ id, index, url, title, active = false, parentNodeId = null, order = index }) {
  return {
    id,
    windowId: 1,
    index,
    title: title || `Tab ${id}`,
    url,
    active,
    pinned: false,
    openerTabId: null,
    vivExtData: {
      svbTree: {
        version: 1,
        contextKey: 'window:1',
        nodeId: `node_${id}`,
        parentNodeId,
        collapsed: false,
        order,
      },
    },
  }
}

function createMockEnv(initialTabs) {
  let currentTabs = JSON.parse(JSON.stringify(initialTabs))
  let onCreatedListener = null
  let onUpdatedListener = null
  let onRemovedListener = null
  let onActivatedListener = null

  const mockApi = {
    getCurrentWindowId: async () => 1,
    getTabs: async () => JSON.parse(JSON.stringify(currentTabs)),
    getActiveWorkspaceId: () => undefined,
    getWorkspaces: async () => [],
    activateTab: async (tabId) => {
      for (const t of currentTabs) t.active = t.id === tabId
      if (onActivatedListener) onActivatedListener({ tabId, windowId: 1 })
    },
    closeTab: async (tabId) => {
      currentTabs = currentTabs.filter(t => t.id !== tabId)
      currentTabs.forEach((t, i) => { t.index = i })
      if (onRemovedListener) onRemovedListener(tabId, { windowId: 1 })
    },
    closeTabs: async (tabIds) => {
      const closing = new Set(tabIds)
      currentTabs = currentTabs.filter(t => !closing.has(t.id))
      currentTabs.forEach((t, i) => { t.index = i })
      if (onRemovedListener) {
        for (const id of tabIds) onRemovedListener(id, { windowId: 1 })
      }
    },
    moveTab: async () => {},
    setOpenerTab: async () => {},
    updateTab: async () => {},
    updateVivExtData: async () => {},
    onCreated: (fn) => { onCreatedListener = fn; return () => {} },
    onUpdated: (fn) => { onUpdatedListener = fn; return () => {} },
    onRemoved: (fn) => { onRemovedListener = fn; return () => {} },
    onMoved: () => () => {},
    onAttached: () => () => {},
    onDetached: () => () => {},
    onActivated: (fn) => { onActivatedListener = fn; return () => {} },
    onWindowFocusChanged: () => () => {},
    isVivaldi: () => true,
  }

  return {
    mockApi,
    getTabs: () => currentTabs,
    addTab: (tab, emit = true) => {
      const idx = Math.min(Math.max(0, tab.index ?? currentTabs.length), currentTabs.length)
      currentTabs.splice(idx, 0, tab)
      currentTabs.forEach((t, i) => { t.index = i })
      if (emit && onCreatedListener) onCreatedListener({ ...tab })
    },
    updateTab: (tabId, patch, emit = true) => {
      const target = currentTabs.find(t => t.id === tabId)
      if (!target) return
      Object.assign(target, patch)
      if (emit && onUpdatedListener) onUpdatedListener(tabId, patch, { ...target })
    },
    removeTabNative: (tabId) => {
      currentTabs = currentTabs.filter(t => t.id !== tabId)
      currentTabs.forEach((t, i) => { t.index = i })
      if (onRemovedListener) onRemovedListener(tabId, { windowId: 1 })
    },
  }
}

async function waitMs(ms) {
  await new Promise(resolve => setTimeout(resolve, ms))
}

describe('Reopen closed tab position restoration', () => {
  it('restores a child tab closed via store.closeTab to its exact previous sibling position', async () => {
    const initialTabs = [
      makeTab({ id: 10, index: 0, url: 'https://parent.example/', active: true, parentNodeId: null, order: 0 }),
      makeTab({ id: 11, index: 1, url: 'https://child-1.example/', parentNodeId: 'node_10', order: 0 }),
      makeTab({ id: 12, index: 2, url: 'https://child-2.example/', parentNodeId: 'node_10', order: 1 }),
      makeTab({ id: 13, index: 3, url: 'https://child-3.example/', parentNodeId: 'node_10', order: 2 }),
      makeTab({ id: 20, index: 4, url: 'https://other.example/', parentNodeId: null, order: 1 }),
    ]

    const env = createMockEnv(initialTabs)
    const store = createTabStore(env.mockApi)
    await store.init()

    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 11, 12, 13, 20])

    await store.closeTab(12)
    await waitMs(40)
    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 11, 13, 20])

    // Reopen closed tab (new ID 102, Vivaldi puts it at its old native index or end)
    env.addTab({
      id: 102,
      windowId: 1,
      index: 4,
      title: 'Tab 12',
      url: 'https://child-2.example/',
      active: true,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    })
    await waitMs(60)

    const treeTabs = store.getState().treeTabs
    assert.deepEqual(treeTabs.map(t => t.id), [10, 11, 102, 13, 20])
    assert.equal(treeTabs.find(t => t.id === 102).parentId, 10)
    store.dispose()
  })

  it('restores a root tab closed via store.closeTabIds to its exact previous position', async () => {
    const initialTabs = [
      makeTab({ id: 10, index: 0, url: 'https://a.example/', active: true, order: 0 }),
      makeTab({ id: 20, index: 1, url: 'https://b.example/', order: 1 }),
      makeTab({ id: 30, index: 2, url: 'https://c.example/', order: 2 }),
    ]

    const env = createMockEnv(initialTabs)
    const store = createTabStore(env.mockApi)
    await store.init()

    await store.closeTabIds([20])
    await waitMs(40)
    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 30])

    env.addTab({
      id: 202,
      windowId: 1,
      index: 2,
      title: 'Tab 20',
      url: 'https://b.example/',
      active: false,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    })
    await waitMs(60)

    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 202, 30])
    store.dispose()
  })

  it('falls back to next sibling when previous sibling was closed', async () => {
    const initialTabs = [
      makeTab({ id: 10, index: 0, url: 'https://parent.example/', active: true, order: 0 }),
      makeTab({ id: 11, index: 1, url: 'https://child-1.example/', parentNodeId: 'node_10', order: 0 }),
      makeTab({ id: 12, index: 2, url: 'https://child-2.example/', parentNodeId: 'node_10', order: 1 }),
      makeTab({ id: 13, index: 3, url: 'https://child-3.example/', parentNodeId: 'node_10', order: 2 }),
      makeTab({ id: 20, index: 4, url: 'https://other.example/', order: 1 }),
    ]

    const env = createMockEnv(initialTabs)
    const store = createTabStore(env.mockApi)
    await store.init()

    await store.closeTab(12)
    await waitMs(30)
    await store.closeTab(11)
    await waitMs(40)
    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 13, 20])

    env.addTab({
      id: 102,
      windowId: 1,
      index: 3,
      title: 'Tab 12',
      url: 'https://child-2.example/',
      active: true,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    })
    await waitMs(60)

    const treeTabs = store.getState().treeTabs
    assert.deepEqual(treeTabs.map(t => t.id), [10, 102, 13, 20])
    assert.equal(treeTabs.find(t => t.id === 102).parentId, 10)
    store.dispose()
  })

  it('does not attach under a wrong parent when the sibling anchor moved to another parent', async () => {
    const initialTabs = [
      makeTab({ id: 10, index: 0, url: 'https://parent-a.example/', active: true, order: 0 }),
      makeTab({ id: 11, index: 1, url: 'https://child-1.example/', parentNodeId: 'node_10', order: 0 }),
      makeTab({ id: 12, index: 2, url: 'https://child-2.example/', parentNodeId: 'node_10', order: 1 }),
      makeTab({ id: 20, index: 3, url: 'https://parent-b.example/', order: 1 }),
    ]

    const env = createMockEnv(initialTabs)
    const store = createTabStore(env.mockApi)
    await store.init()

    await store.closeTab(12)
    await waitMs(30)
    // Move previous sibling 11 under parent 20
    await store.moveTreeTab(11, 20, 'inside')
    await waitMs(30)

    env.addTab({
      id: 102,
      windowId: 1,
      index: 3,
      title: 'Tab 12',
      url: 'https://child-2.example/',
      active: false,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    })
    await waitMs(60)

    const treeTabs = store.getState().treeTabs
    const restored = treeTabs.find(t => t.id === 102)
    assert.equal(restored.parentId, 10, 'Restored tab must return to original parent 10, not moved sibling parent 20')
    store.dispose()
  })

  it('does not create a ghost node when the original parent was closed', async () => {
    const api = {
      updateVivExtData: async () => {},
    }
    const controller = createTreeController(api)
    const tabs = [
      makeTab({ id: 10, index: 0, url: 'https://parent.example/', active: true, order: 0 }),
      makeTab({ id: 11, index: 1, url: 'https://child-1.example/', parentNodeId: 'node_10', order: 0 }),
      makeTab({ id: 20, index: 2, url: 'https://other.example/', order: 1 }),
    ]
    await controller.sync({ tabs, contextKey: 'window:1', currentContextKey: null, activeRegularTabId: 10 })

    controller.recordClosedTab(tabs[1])
    controller.handleRemovedTab(11)
    controller.handleRemovedTab(10)

    const remaining = [tabs[2]]
    await controller.sync({ tabs: remaining, contextKey: 'window:1', currentContextKey: 'window:1', activeRegularTabId: 20 })

    const reopened = {
      id: 111,
      windowId: 1,
      index: 1,
      title: 'Tab 11',
      url: 'https://child-1.example/',
      active: true,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    }
    controller.capturePendingCreation(reopened, 20)
    const result = await controller.sync({
      tabs: [tabs[2], reopened],
      contextKey: 'window:1',
      currentContextKey: 'window:1',
      activeRegularTabId: 111,
    })

    assert.deepEqual(result.treeTabs.map(t => t.id), [20, 111])
    assert.equal(result.treeTabs.find(t => t.id === 111).parentId, null)
  })

  it('restores tab position when URL is initially empty on first sync and arrives on update', async () => {
    const initialTabs = [
      makeTab({ id: 10, index: 0, url: 'https://parent.example/', active: true, order: 0 }),
      makeTab({ id: 11, index: 1, url: 'https://child-1.example/', parentNodeId: 'node_10', order: 0 }),
      makeTab({ id: 12, index: 2, url: 'https://child-2.example/', parentNodeId: 'node_10', order: 1 }),
      makeTab({ id: 13, index: 3, url: 'https://child-3.example/', parentNodeId: 'node_10', order: 2 }),
      makeTab({ id: 20, index: 4, url: 'https://other.example/', order: 1 }),
    ]

    const env = createMockEnv(initialTabs)
    const store = createTabStore(env.mockApi)
    await store.init()

    // Close via native path so we test delayed URL independently too
    env.removeTabNative(12)
    await waitMs(40)
    assert.deepEqual(store.getState().treeTabs.map(t => t.id), [10, 11, 13, 20])

    // First onCreated arrives with empty url and no pendingUrl yet
    env.addTab({
      id: 102,
      windowId: 1,
      index: 4,
      title: 'New Tab',
      url: '',
      active: true,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    })
    await waitMs(50)

    // Actual URL arrives on update
    env.updateTab(102, { url: 'https://child-2.example/', title: 'Tab 12' })
    await waitMs(60)

    const treeTabs = store.getState().treeTabs
    assert.deepEqual(treeTabs.map(t => t.id), [10, 11, 102, 13, 20])
    assert.equal(treeTabs.find(t => t.id === 102).parentId, 10)
    store.dispose()
  })

  it('restores tab position when only pendingUrl is set on creation', async () => {
    const api = {
      updateVivExtData: async () => {},
    }
    const controller = createTreeController(api)
    const tabs = [
      makeTab({ id: 10, index: 0, url: 'https://a.example/', active: true, order: 0 }),
      makeTab({ id: 20, index: 1, url: 'https://b.example/', order: 1 }),
      makeTab({ id: 30, index: 2, url: 'https://c.example/', order: 2 }),
    ]
    await controller.sync({ tabs, contextKey: 'window:1', currentContextKey: null, activeRegularTabId: 10 })

    controller.recordClosedTab(tabs[1])
    controller.handleRemovedTab(20)
    await controller.sync({ tabs: [tabs[0], tabs[2]], contextKey: 'window:1', currentContextKey: 'window:1', activeRegularTabId: 10 })

    const reopened = {
      id: 202,
      windowId: 1,
      index: 2,
      title: '',
      url: '',
      pendingUrl: 'https://b.example/',
      active: true,
      pinned: false,
      openerTabId: null,
      vivExtData: null,
    }
    controller.capturePendingCreation(reopened, 10)
    const result = await controller.sync({
      tabs: [tabs[0], tabs[2], reopened],
      contextKey: 'window:1',
      currentContextKey: 'window:1',
      activeRegularTabId: 202,
    })

    assert.deepEqual(result.treeTabs.map(t => t.id), [10, 202, 30])
  })

  it('restores closed root tab in top mode instead of moving it to top', async () => {
    const previousPlacement = settingsStore.get('newTabPlacement')
    settingsStore.set('newTabPlacement', 'top')
    try {
      const api = { updateVivExtData: async () => {} }
      const controller = createTreeController(api)
      const tabs = [
        makeTab({ id: 10, index: 0, url: 'https://a.example/', active: true, order: 0 }),
        makeTab({ id: 20, index: 1, url: 'https://b.example/', order: 1 }),
        makeTab({ id: 30, index: 2, url: 'https://c.example/', order: 2 }),
      ]
      await controller.sync({ tabs, contextKey: 'window:1', currentContextKey: null, activeRegularTabId: 10 })

      controller.recordClosedTab(tabs[1])
      controller.handleRemovedTab(20)
      await controller.sync({ tabs: [tabs[0], tabs[2]], contextKey: 'window:1', currentContextKey: 'window:1', activeRegularTabId: 10 })

      const reopened = {
        id: 202,
        windowId: 1,
        index: 2,
        title: 'Tab 20',
        url: 'https://b.example/',
        active: false,
        pinned: false,
        openerTabId: null,
        vivExtData: null,
      }
      controller.capturePendingCreation(reopened, 10)
      const result = await controller.sync({
        tabs: [tabs[0], tabs[2], reopened],
        contextKey: 'window:1',
        currentContextKey: 'window:1',
        activeRegularTabId: 10,
      })

      assert.deepEqual(result.treeTabs.map(t => t.id), [10, 202, 30])
    } finally {
      settingsStore.set('newTabPlacement', previousPlacement)
    }
  })
})
