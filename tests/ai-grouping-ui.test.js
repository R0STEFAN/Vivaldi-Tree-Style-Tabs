const fs = require('node:fs')
const path = require('node:path')
const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const { STYLE_TEXT } = require('../src/ui/styles.js')

describe('AI Grouping UI & Toast Notifications', () => {
  it('defines animated AI spinner styles and button active state', () => {
    assert.ok(STYLE_TEXT.includes('.svb-ai-spinner-icon'), 'Should define .svb-ai-spinner-icon')
    assert.ok(STYLE_TEXT.includes('@keyframes svb-spinner-rotate'), 'Should define svb-spinner-rotate keyframes')
    assert.ok(STYLE_TEXT.includes('#svb-root .svb-icon-button:active'), 'Should define :active state for icon buttons')
  })

  it('defines toast notification styles and animations', () => {
    assert.ok(STYLE_TEXT.includes('.svb-toast-host'), 'Should define .svb-toast-host container')
    assert.ok(STYLE_TEXT.includes('.svb-toast'), 'Should define .svb-toast')
    assert.ok(STYLE_TEXT.includes('.svb-toast--success'), 'Should define .svb-toast--success')
    assert.ok(STYLE_TEXT.includes('.svb-toast--error'), 'Should define .svb-toast--error')
    assert.ok(STYLE_TEXT.includes('.svb-toast--warning'), 'Should define .svb-toast--warning')
    assert.ok(STYLE_TEXT.includes('.svb-toast--info'), 'Should define .svb-toast--info')
    assert.ok(STYLE_TEXT.includes('@keyframes svb-toast-in'), 'Should define svb-toast-in animation')
  })

  it('includes toast host and spinner in renderer template', () => {
    const renderSrc = fs.readFileSync(path.join(__dirname, '../src/ui/render.js'), 'utf-8')
    assert.ok(renderSrc.includes('<div class="svb-toast-host" aria-live="polite"></div>'), 'Shell should have toast-host')
    assert.ok(renderSrc.includes('renderAiSpinnerIcon()'), 'Renderer should use renderAiSpinnerIcon')
    assert.ok(renderSrc.includes('showToast('), 'Renderer should invoke showToast')
    assert.ok(renderSrc.includes('let latestTreeTabs = []') || renderSrc.includes('let latestTreeTabs = null'), 'Renderer should declare latestTreeTabs')
  })

  it('resets shell controls explicitly when grouping finishes in finally block', () => {
    const renderSrc = fs.readFileSync(path.join(__dirname, '../src/ui/render.js'), 'utf-8')
    assert.ok(
      renderSrc.includes('isAiGroupingInProgress = false') &&
      renderSrc.includes('previousIsAiGroupingInProgress'),
      'Renderer should track previousIsAiGroupingInProgress and restore shell controls'
    )
  })

  it('defines toggle switch and AI status styles', () => {
    assert.ok(STYLE_TEXT.includes('.svb-settings-toggle-row'), 'Should define .svb-settings-toggle-row')
    assert.ok(STYLE_TEXT.includes('.svb-toggle'), 'Should define .svb-toggle switch')
    assert.ok(STYLE_TEXT.includes('.svb-settings-status'), 'Should define .svb-settings-status')
  })

  it('gates AI settings section and panel button behind aiGroupingEnabled and lists supported API providers (without opencode)', () => {
    const renderSrc = fs.readFileSync(path.join(__dirname, '../src/ui/render.js'), 'utf-8')
    assert.ok(renderSrc.includes('name="aiGroupingEnabled"'), 'Settings should have aiGroupingEnabled toggle')
    assert.ok(renderSrc.includes('class="svb-ai-settings-body" style="display:none"'), 'AI settings section should start hidden')
    assert.ok(renderSrc.includes("currentShell.aiGroupButton.style.display = aiEnabled ? '' : 'none'"), 'Panel AI button visibility should follow aiGroupingEnabled')
    assert.ok(renderSrc.includes('name="aiProvider"'), 'Settings should have aiProvider select')
    assert.ok(renderSrc.includes('value="gemini"'), 'Settings should include Gemini provider')
    assert.ok(renderSrc.includes('value="coarena"'), 'Settings should include Coarena provider')
    assert.ok(renderSrc.includes('value="openrouter"'), 'Settings should include OpenRouter provider')
    assert.ok(!renderSrc.includes('opencode'), 'Settings must not include opencode')
    assert.ok(renderSrc.includes('loadModelsForProvider'), 'Settings should auto-fetch models on API key activation')
  })
})
