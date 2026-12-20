const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createTabStore } = require('../src/store/tab-store.js')

function makeTab(overrides = {}) {
  return {
    id: 1,
    index: 0,
    windowId: 1,
    title: 'Example',
    url: 'https://tattoozp.com/',
    pinned: false,
    active: true,
    loading: false,
    ...overrides,
  }
}

async function createStoreHarness(t, initialTabs) {
  let tabs = structuredClone(initialTabs)
  let getTabsCalls = 0
  let onUpdatedListener = null

  const api = {
    getCurrentWindowId: async () => 1,
    getTabs: async () => {
      getTabsCalls += 1
      return structuredClone(tabs)
    },
    getActiveWorkspaceId: () => undefined,
    getWorkspaces: async () => [],
    onCreated: () => () => {},
    onUpdated: fn => {
      onUpdatedListener = fn
      return () => { onUpdatedListener = null }
    },
    onRemoved: () => () => {},
    onMoved: () => () => {},
    onAttached: () => () => {},
    onDetached: () => () => {},
    onActivated: () => () => {},
  }

  const store = createTabStore(api)
  t.after(() => store.dispose())
  await store.init()
  const baseCalls = getTabsCalls

  return {
    store,
    setTabs: next => { tabs = structuredClone(next) },
    fireUpdated: (id, changeInfo, tab) => onUpdatedListener(id, changeInfo, tab),
    getSyncCount: () => getTabsCalls - baseCalls,
  }
}

test('coalesces rapid status loading/complete storms without triggering syncTabs when state settles unchanged', async t => {
  const baseTab = makeTab({ loading: false })
  const harness = await createStoreHarness(t, [baseTab])

  for (let i = 0; i < 20; i += 1) {
    const isLoading = i % 2 === 0
    const nextTab = makeTab({ loading: isLoading })
    harness.setTabs([nextTab])
    harness.fireUpdated(1, { status: isLoading ? 'loading' : 'complete' }, nextTab)
    await new Promise(resolve => setTimeout(resolve, 10))
  }

  assert.equal(harness.getSyncCount(), 0, 'status storm must not run syncTabs while flipping rapidly')

  // Wait past the 180ms status debounce window; final event was complete (loading: false) matching existing state
  await new Promise(resolve => setTimeout(resolve, 240))
  assert.equal(harness.getSyncCount(), 0, 'settled status matching existing tab state must not run syncTabs')
})

test('syncs sustained loading status change after debounce and syncs title updates immediately', async t => {
  const baseTab = makeTab({ loading: false })
  const harness = await createStoreHarness(t, [baseTab])

  const loadingTab = makeTab({ loading: true })
  harness.setTabs([loadingTab])
  harness.fireUpdated(1, { status: 'loading' }, loadingTab)

  await new Promise(resolve => setTimeout(resolve, 240))
  assert.equal(harness.getSyncCount(), 1, 'sustained status change should sync once after debounce')
  assert.equal(harness.store.getState().tabs[0].loading, true)

  const renamedTab = makeTab({ loading: true, title: 'Updated Title' })
  harness.setTabs([renamedTab])
  harness.fireUpdated(1, { title: 'Updated Title' }, renamedTab)

  await new Promise(resolve => setTimeout(resolve, 40))
  assert.equal(harness.getSyncCount(), 2, 'title update should sync on normal fast path')
  assert.equal(harness.store.getState().tabs[0].title, 'Updated Title')
})
