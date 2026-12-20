const { describe, it } = require('node:test')
const assert = require('node:assert')
const fs = require('node:fs')
const path = require('node:path')
const { buildTreeView, computeRoundedGuideMap } = require('../src/store/tree-selectors.js')

describe('computeRoundedGuideMap - Zen-style rounded branches', () => {
  it('draws stub on expanded parent, full lines on middle siblings, and rounded elbow on last child', () => {
    const tabs = [
      { id: 1, index: 0, title: 'P' },
      { id: 2, index: 1, title: 'C1' },
      { id: 3, index: 2, title: 'C2' },
      { id: 4, index: 3, title: 'C2a' },
      { id: 5, index: 4, title: 'C3' },
    ]
    const treeState = {
      rootIds: [1],
      nodesById: {
        1: { parentId: null, childIds: [2, 3, 5], collapsed: false },
        2: { parentId: 1, childIds: [], collapsed: false },
        3: { parentId: 1, childIds: [4], collapsed: false },
        4: { parentId: 3, childIds: [], collapsed: false },
        5: { parentId: 1, childIds: [], collapsed: false },
      },
    }

    const { visibleTabs } = buildTreeView({ tabs, treeState })
    const guides = computeRoundedGuideMap(visibleTabs, 3)

    // Root P: lit stub leading to active child C2
    assert.deepStrictEqual(guides.get(1), [{ kind: 'stub', level: 0, lit: true }])

    // Middle child C1 before active C2: lit full vertical line
    assert.deepStrictEqual(guides.get(2), [{ kind: 'full', level: 1, lit: true }])

    // Active middle child C2: unlit continuing line to C3, lit elbow into C2, unlit stub to C2a
    assert.deepStrictEqual(guides.get(3), [
      { kind: 'full', level: 1, lit: false },
      { kind: 'elbow', level: 1, lit: true },
      { kind: 'stub', level: 0, lit: false },
    ])

    // Grandchild C2a (last child of C2, while P continues to C3): level-2 full line + level-1 rounded elbow
    assert.deepStrictEqual(guides.get(4), [
      { kind: 'full', level: 2, lit: false },
      { kind: 'elbow', level: 1, lit: false },
    ])

    // Last child C3 of P: rounded elbow only
    assert.deepStrictEqual(guides.get(5), [{ kind: 'elbow', level: 1, lit: false }])
  })

  it('lights the entire ancestor path when a deeply nested last child is active', () => {
    const tabs = [
      { id: 1, index: 0, title: 'P' },
      { id: 2, index: 1, title: 'C1' },
      { id: 3, index: 2, title: 'C1a' },
    ]
    const treeState = {
      rootIds: [1],
      nodesById: {
        1: { parentId: null, childIds: [2], collapsed: false },
        2: { parentId: 1, childIds: [3], collapsed: false },
        3: { parentId: 2, childIds: [], collapsed: false },
      },
    }

    const { visibleTabs } = buildTreeView({ tabs, treeState })
    const guides = computeRoundedGuideMap(visibleTabs, 3)

    assert.deepStrictEqual(guides.get(1), [{ kind: 'stub', level: 0, lit: true }])
    assert.deepStrictEqual(guides.get(2), [
      { kind: 'elbow', level: 1, lit: true },
      { kind: 'stub', level: 0, lit: true },
    ])
    assert.deepStrictEqual(guides.get(3), [
      { kind: 'elbow', level: 1, lit: true },
    ])
  })

  it('defines rounded branch settings UI and CSS rules', () => {
    const renderSrc = fs.readFileSync(path.join(__dirname, '../src/ui/render.js'), 'utf8')
    const stylesSrc = fs.readFileSync(path.join(__dirname, '../src/ui/styles.js'), 'utf8')

    assert.ok(renderSrc.includes('name="treeLineStyle" value="classic"'))
    assert.ok(renderSrc.includes('name="treeLineStyle" value="rounded"'))
    assert.ok(stylesSrc.includes('.svb-tab__guide--rounded.is-elbow'))
    assert.ok(stylesSrc.includes('border-bottom-left-radius: 6px'))
  })
})
