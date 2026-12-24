const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createTabStore } = require('../src/store/tab-store.js')

function createTab(id, parentId, order, extra = {}) {
  return {
    id,
    index: id,
    windowId: 1,
    title: `Tab ${id}`,
    url: `https://example.com/${id}`,
    pinned: false,
    active: id === 1,
    discarded: false,
    vivExtData: {
      svbTree: {
        contextKey: 'window:1',
        nodeId: `n${id}`,
        parentNodeId: parentId == null ? null : `n${parentId}`,
        order,
        collapsed: false,
      },
    },
    ...extra,
  }
}

async function setup(t, initialTabs) {
  let currentTabs = structuredClone(initialTabs)
  const discardedTabIds = []
  let activatedTabId = null

  const api = {
    getCurrentWindowId: async () => 1,
    getTabs: async () => structuredClone(currentTabs),
    getActiveWorkspaceId: () => undefined,
    getWorkspaces: async () => [],
    isVivaldi: () => true,
    updateTab: async (id, patch) => {
      const target = currentTabs.find(tab => tab.id === id)
      if (target) Object.assign(target, patch)
    },
    updateVivExtData: async (id, data) => {
      const target = currentTabs.find(tab => tab.id === id)
      if (target) target.vivExtData = data
    },
    discardTab: async (id) => {
      discardedTabIds.push(id)
      const target = currentTabs.find(tab => tab.id === id)
      if (target) target.discarded = true
      return id
    },
    activateTab: async (id) => {
      activatedTabId = id
      for (const tab of currentTabs) {
        tab.active = tab.id === id
      }
      if (onActivatedListener) {
        onActivatedListener({ tabId: id, windowId: 1 })
      }
    },
    onCreated: () => () => {},
    onUpdated: () => () => {},
    onRemoved: () => () => {},
    onMoved: () => () => {},
    onAttached: () => () => {},
    onDetached: () => () => {},
    onActivated: (cb) => {
      onActivatedListener = cb
      return () => { onActivatedListener = null }
    },
    onWindowFocusChanged: () => () => {},
  }

  const store = createTabStore(api)
  t.after(() => { store.dispose() })
  await store.init()

  return {
    store,
    api,
    getDiscardedIds: () => [...discardedTabIds],
    getActivatedTabId: () => activatedTabId,
    getCurrentTabs: () => currentTabs,
  }
}

test('hibernateActiveTab switches away from active tab to sibling, not child, and discards it', async t => {
  const tabs = [
    createTab(1, null, 0, { active: true }),
    createTab(2, 1, 0, { active: false }),
    createTab(3, null, 1, { active: false }),
  ]

  const { store, getDiscardedIds, getActivatedTabId } = await setup(t, tabs)

  await store.hibernateActiveTab(1)

  assert.strictEqual(getActivatedTabId(), 3, 'Should have activated sibling tab 3, not child tab 2')
  assert.deepEqual(getDiscardedIds(), [1], 'Active tab 1 should have been discarded')
})

test('hibernateActiveTab on parent tab without siblings activates higher ancestor tab, not child', async t => {
  const tabs = [
    createTab(10, null, 0, { active: false }),
    createTab(1, 10, 0, { active: true }),
    createTab(2, 1, 0, { active: false }),
  ]

  const { store, getDiscardedIds, getActivatedTabId } = await setup(t, tabs)

  await store.hibernateActiveTab(1)

  assert.strictEqual(getActivatedTabId(), 10, 'Should have activated parent tab 10 higher in hierarchy')
  assert.deepEqual(getDiscardedIds(), [1], 'Active tab 1 should have been discarded')
})

test('hibernateActiveTab respects activateAfterClose setting when choosing siblings', async t => {
  const { settingsStore } = require('../src/store/settings-store.js')
  const tabs = [
    createTab(1, null, 0, { active: false }),
    createTab(2, null, 1, { active: true }),
    createTab(21, 2, 0, { active: false }),
    createTab(3, null, 2, { active: false }),
  ]

  settingsStore.set('activateAfterClose', 'above')
  const session1 = await setup(t, tabs)
  await session1.store.hibernateActiveTab(2)
  assert.strictEqual(session1.getActivatedTabId(), 1, 'In above mode, should activate sibling 1 above')

  settingsStore.set('activateAfterClose', 'below')
  const session2 = await setup(t, tabs)
  await session2.store.hibernateActiveTab(2)
  assert.strictEqual(session2.getActivatedTabId(), 3, 'In below mode, should activate sibling 3 below')

  settingsStore.set('activateAfterClose', 'above')
})

test('hibernateOtherTabs discards all background non-discarded tabs', async t => {
  const tabs = [
    createTab(1, null, 0, { active: true }),
    createTab(2, 1, 0, { active: false }),
    createTab(3, null, 1, { active: false, discarded: true }),
    createTab(4, null, 2, { active: false }),
  ]

  const { store, getDiscardedIds } = await setup(t, tabs)

  await store.hibernateOtherTabs(1)

  // Tab 1 is active (kept), tab 3 is already discarded
  assert.deepEqual(getDiscardedIds().sort(), [2, 4], 'Tabs 2 and 4 should be discarded')
})

test('hibernateSelection discards background tab without switching active tab', async t => {
  const tabs = [
    createTab(1, null, 0, { active: true }),
    createTab(2, null, 1, { active: false }),
    createTab(3, null, 2, { active: false, discarded: true }),
  ]

  const { store, getDiscardedIds, getActivatedTabId } = await setup(t, tabs)

  await store.hibernateSelection(2, [2])

  assert.strictEqual(getActivatedTabId(), null, 'Must not switch away from the active tab')
  assert.deepEqual(getDiscardedIds(), [2], 'Only background tab 2 should be discarded')
  assert.strictEqual(store.getState().tabs.find(tab => tab.id === 2).discarded, true)

  // Calling again on already-discarded or active tab must be a no-op
  await store.hibernateSelection(2, [2])
  await store.hibernateSelection(1, [1])
  assert.deepEqual(getDiscardedIds(), [2], 'Must not re-discard discarded or active tabs')
})

test('hibernateSelection on collapsed branch hibernates parent and all non-active descendants while staying collapsed', async t => {
  const tabs = [
    createTab(1, null, 0, { active: true }),
    createTab(2, null, 1, {
      active: false,
      vivExtData: {
        svbTree: { contextKey: 'window:1', nodeId: 'n2', parentNodeId: null, order: 1, collapsed: true },
      },
    }),
    createTab(3, 2, 0, { active: false }),
    createTab(4, 3, 0, { active: false }),
    createTab(5, 2, 1, { active: false, discarded: true }),
  ]

  const { store, getDiscardedIds, getActivatedTabId } = await setup(t, tabs)

  await store.hibernateSelection(2, [2])

  assert.strictEqual(getActivatedTabId(), null, 'Must not activate any tab')
  assert.deepEqual(getDiscardedIds().sort((a, b) => a - b), [2, 3, 4], 'Collapsed parent and all non-discarded children must be discarded')
  const parentTreeItem = store.getState().treeTabs.find(item => item.id === 2)
  assert.strictEqual(parentTreeItem.collapsed, true, 'Collapsed branch must remain collapsed')
})

test('hibernateSelection on expanded parent hibernates only the parent tab, not its children', async t => {
  const tabs = [
    createTab(1, null, 0, { active: true }),
    createTab(2, null, 1, { active: false }),
    createTab(3, 2, 0, { active: false }),
    createTab(4, 3, 0, { active: false }),
  ]

  const { store, getDiscardedIds, getActivatedTabId } = await setup(t, tabs)

  await store.hibernateSelection(2, [2])

  assert.strictEqual(getActivatedTabId(), null, 'Must not activate any tab')
  assert.deepEqual(getDiscardedIds(), [2], 'Only expanded parent tab 2 should be discarded')
  const child3 = store.getState().tabs.find(tab => tab.id === 3)
  const child4 = store.getState().tabs.find(tab => tab.id === 4)
  assert.strictEqual(child3.discarded, false)
  assert.strictEqual(child4.discarded, false)
})

test('renderContextMenu renders This Tab / Selected Tabs item in Hibernate submenu with proper disabled states', () => {
  const { renderContextMenu } = require('../src/ui/render.js')

  const activeTab = createTab(1, null, 0, { active: true })
  const bgTab = createTab(2, null, 1, { active: false })
  const discardedTab = createTab(3, null, 2, { active: false, discarded: true })
  const collapsedDiscardedParent = createTab(4, null, 3, {
    active: false,
    discarded: true,
    vivExtData: {
      svbTree: { contextKey: 'window:1', nodeId: 'n4', parentNodeId: null, order: 3, collapsed: true },
    },
  })
  const awakeChild = createTab(5, 4, 0, { active: false, discarded: false })

  const baseState = {
    pinnedTabs: [],
    tabs: [activeTab, bgTab, discardedTab, collapsedDiscardedParent, awakeChild],
    treeTabs: [
      { id: 1, hasChildren: false, collapsed: false },
      { id: 2, hasChildren: false, collapsed: false },
      { id: 3, hasChildren: false, collapsed: false },
      { id: 4, hasChildren: true, collapsed: true },
    ],
    workspaces: [],
    selectedIds: [],
    canCloseVisibleTabs: true,
  }

  const bgHtml = renderContextMenu(bgTab, baseState, { x: 10, y: 10, tabId: 2 })
  assert.match(bgHtml, /data-action="hibernate"/)
  assert.match(bgHtml, /This Tab/)
  assert.doesNotMatch(bgHtml, /class="svb-menu__item is-disabled"[^>]*data-action="hibernate"/)

  const activeHtml = renderContextMenu(activeTab, baseState, { x: 10, y: 10, tabId: 1 })
  assert.match(activeHtml, /class="svb-menu__item is-disabled"[^>]*data-action="hibernate"/)

  const discardedHtml = renderContextMenu(discardedTab, baseState, { x: 10, y: 10, tabId: 3 })
  assert.match(discardedHtml, /class="svb-menu__item is-disabled"[^>]*data-action="hibernate"/)

  // Collapsed parent already discarded, but has an awake child -> enabled
  const collapsedHtml = renderContextMenu(collapsedDiscardedParent, baseState, { x: 10, y: 10, tabId: 4 })
  assert.doesNotMatch(collapsedHtml, /class="svb-menu__item is-disabled"[^>]*data-action="hibernate"/)

  // Multi-selection shows Selected Tabs (2)
  const multiHtml = renderContextMenu(bgTab, { ...baseState, selectedIds: [1, 2] }, { x: 10, y: 10, tabId: 2 })
  assert.match(multiHtml, /Selected Tabs \(2\)/)
  assert.doesNotMatch(multiHtml, /class="svb-menu__item is-disabled"[^>]*data-action="hibernate"/)
})
