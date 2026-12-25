const { describe, it, beforeEach } = require('node:test')
const assert = require('node:assert')
const { settingsStore, createSettingsStore, DEFAULT_SETTINGS } = require('../src/store/settings-store.js')

describe('settingsStore - newTabPlacement', () => {
  beforeEach(() => {
    settingsStore.set('newTabPlacement', 'bottom')
  })

  it('has newTabPlacement bottom in DEFAULT_SETTINGS', () => {
    assert.strictEqual(DEFAULT_SETTINGS.newTabPlacement, 'bottom')
  })

  it('defaults newTabPlacement to bottom on fresh store', () => {
    const store = createSettingsStore()
    assert.strictEqual(store.get('newTabPlacement'), 'bottom')
  })

  it('allows updating newTabPlacement to top and back', () => {
    settingsStore.set('newTabPlacement', 'top')
    assert.strictEqual(settingsStore.get('newTabPlacement'), 'top')
    settingsStore.set('newTabPlacement', 'bottom')
    assert.strictEqual(settingsStore.get('newTabPlacement'), 'bottom')
  })
})

describe('settingsStore - autoHideMode', () => {
  beforeEach(() => {
    settingsStore.set('autoHideMode', 'full')
  })

  it('has autoHideMode full in DEFAULT_SETTINGS', () => {
    assert.strictEqual(DEFAULT_SETTINGS.autoHideMode, 'full')
  })

  it('defaults autoHideMode to full on fresh store', () => {
    const store = createSettingsStore()
    assert.strictEqual(store.get('autoHideMode'), 'full')
  })

  it('allows updating autoHideMode to icons and back', () => {
    settingsStore.set('autoHideMode', 'icons')
    assert.strictEqual(settingsStore.get('autoHideMode'), 'icons')
    settingsStore.set('autoHideMode', 'full')
    assert.strictEqual(settingsStore.get('autoHideMode'), 'full')
  })
})

describe('settingsStore - autoCloseTabsDays', () => {
  beforeEach(() => {
    settingsStore.set('autoCloseTabsDays', 0)
  })

  it('has autoCloseTabsDays 0 in DEFAULT_SETTINGS', () => {
    assert.strictEqual(DEFAULT_SETTINGS.autoCloseTabsDays, 0)
  })

  it('defaults autoCloseTabsDays to 0 on fresh store', () => {
    const store = createSettingsStore()
    assert.strictEqual(store.get('autoCloseTabsDays'), 0)
  })

  it('allows updating autoCloseTabsDays to various day thresholds', () => {
    const dayOptions = [0, 1, 2, 3, 4, 5, 7, 14, 21, 30]
    for (const days of dayOptions) {
      settingsStore.set('autoCloseTabsDays', days)
      assert.strictEqual(settingsStore.get('autoCloseTabsDays'), days)
    }
  })
})

describe('settingsStore - AI Grouping settings', () => {
  it('defaults aiGroupingEnabled to false and aiProvider to gemini with all provider keys', () => {
    assert.strictEqual(DEFAULT_SETTINGS.aiGroupingEnabled, false)
    assert.strictEqual(DEFAULT_SETTINGS.aiProvider, 'gemini')
    assert.strictEqual(DEFAULT_SETTINGS.geminiApiKey, '')
    assert.strictEqual(DEFAULT_SETTINGS.geminiModel, 'gemini-2.5-flash')
    assert.strictEqual(DEFAULT_SETTINGS.coarenaApiKey, '')
    assert.strictEqual(DEFAULT_SETTINGS.coarenaModel, 'claude-haiku-5-5')
    assert.strictEqual(DEFAULT_SETTINGS.openrouterApiKey, '')
    assert.strictEqual(DEFAULT_SETTINGS.openrouterModel, 'openrouter/free')
    assert.strictEqual(DEFAULT_SETTINGS.geminiFolderLanguage, 'uk')
  })

  it('defaults AI settings on fresh store', () => {
    const store = createSettingsStore()
    assert.strictEqual(store.get('aiGroupingEnabled'), false)
    assert.strictEqual(store.get('aiProvider'), 'gemini')
    assert.strictEqual(store.get('geminiApiKey'), '')
    assert.strictEqual(store.get('geminiModel'), 'gemini-2.5-flash')
    assert.strictEqual(store.get('coarenaApiKey'), '')
    assert.strictEqual(store.get('coarenaModel'), 'claude-haiku-5-5')
    assert.strictEqual(store.get('openrouterApiKey'), '')
    assert.strictEqual(store.get('openrouterModel'), 'openrouter/free')
    assert.strictEqual(store.get('geminiFolderLanguage'), 'uk')
  })

  it('allows updating AI toggle, provider, keys, models, and language', () => {
    settingsStore.set('aiGroupingEnabled', true)
    settingsStore.set('aiProvider', 'openrouter')
    settingsStore.set('openrouterApiKey', 'sk-or-test')
    settingsStore.set('openrouterModel', 'meta-llama/llama-3.3-70b-instruct:free')
    settingsStore.set('geminiFolderLanguage', 'en')

    assert.strictEqual(settingsStore.get('aiGroupingEnabled'), true)
    assert.strictEqual(settingsStore.get('aiProvider'), 'openrouter')
    assert.strictEqual(settingsStore.get('openrouterApiKey'), 'sk-or-test')
    assert.strictEqual(settingsStore.get('openrouterModel'), 'meta-llama/llama-3.3-70b-instruct:free')
    assert.strictEqual(settingsStore.get('geminiFolderLanguage'), 'en')

    // Clean up
    settingsStore.set('aiGroupingEnabled', false)
    settingsStore.set('aiProvider', 'gemini')
    settingsStore.set('openrouterApiKey', '')
    settingsStore.set('openrouterModel', 'openrouter/free')
    settingsStore.set('geminiFolderLanguage', 'uk')
  })
})

describe('settingsStore - treeLineStyle', () => {
  beforeEach(() => {
    settingsStore.set('treeLineStyle', 'classic')
  })

  it('has treeLineStyle classic in DEFAULT_SETTINGS', () => {
    assert.strictEqual(DEFAULT_SETTINGS.treeLineStyle, 'classic')
  })

  it('defaults treeLineStyle to classic on fresh store', () => {
    const store = createSettingsStore()
    assert.strictEqual(store.get('treeLineStyle'), 'classic')
  })

  it('allows switching treeLineStyle between classic and rounded', () => {
    settingsStore.set('treeLineStyle', 'rounded')
    assert.strictEqual(settingsStore.get('treeLineStyle'), 'rounded')
    settingsStore.set('treeLineStyle', 'classic')
    assert.strictEqual(settingsStore.get('treeLineStyle'), 'classic')
  })
})
