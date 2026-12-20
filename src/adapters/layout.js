const { settingsStore } = require('../store/settings-store.js')

function createLayoutAdapter(options) {
  const { root, host, trigger, dragShield, panelStore } = options
  const MIN_WIDTH = 30
  const MAX_WIDTH = 520
  const ICON_STRIP_WIDTH = 42
  let observer = null
  let resizeHandler = null
  let revealed = false
  let unlistenPanel = null
  let unlistenSettings = null
  let currentPinned = panelStore.getState().pinned
  let currentWidth = panelStore.getState().width
  let dragState = null
  let fullscreen = false
  let windowFullscreen = false
  let panelsObserver = null
  let observedResizePanelsElement = null
  let attachPanelsListeners = null
  let applyRafId = null

  function hasFullscreenClass(element) {
    if (!element || !element.classList) return false
    return element.classList.contains('fullscreen')
      || element.classList.contains('is-fullscreen')
      || element.classList.contains('fullscreened')
  }

  function getRenderedWidth() {
    return dragState ? dragState.previewWidth : currentWidth
  }

  function detectFullscreen() {
    const browser = document.querySelector('#browser')
    const app = document.querySelector('#app')
    return windowFullscreen
      || !!document.fullscreenElement
      || !!document.webkitFullscreenElement
      || !!document.mozFullScreenElement
      || !!document.msFullscreenElement
      || hasFullscreenClass(document.documentElement)
      || hasFullscreenClass(document.body)
      || hasFullscreenClass(browser)
      || hasFullscreenClass(app)
  }

  function isMenuOpen() {
    return !!(root && (root.classList.contains('is-menu-open') || (root.querySelector && root.querySelector('.svb-menu'))))
  }

  function getNativePanelsElement() {
    return typeof document.getElementById === "function"
      ? document.getElementById("panels-container")
      : (typeof document.querySelector === "function" ? document.querySelector("#panels-container") : null)
  }

  function isNativePanelsOnSameSide() {
    if (fullscreen) return false
    const panels = getNativePanelsElement()
    if (!panels) return false

    const panelPosition = settingsStore.get("panelPosition")
    const isRight = panelPosition === "right"

    const main = typeof document.getElementById === "function" ? document.getElementById("main") : (typeof document.querySelector === "function" ? document.querySelector("#main") : null)
    const panelsRight = (panels.classList && panels.classList.contains("right"))
      || (main && main.classList && main.classList.contains("right"))
      || (panels.parentElement && panels.parentElement.classList && panels.parentElement.classList.contains("right"))

    return isRight ? Boolean(panelsRight) : !panelsRight
  }

  function isSameSidePanelsTarget(element) {
    if (!element) return false
    if (!isNativePanelsOnSameSide()) return false
    const panels = getNativePanelsElement()
    if (!panels) return false
    return element === panels || (typeof panels.contains === "function" && panels.contains(element))
  }

  function isCursorOverSameSidePanels(e) {
    if (!e || !Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return false
    if (!isNativePanelsOnSameSide()) return false
    const panels = getNativePanelsElement()
    if (!panels || typeof panels.getBoundingClientRect !== "function") return false
    const rect = panels.getBoundingClientRect()
    if (!rect || rect.width <= 0) return false
    return e.clientX >= rect.left && e.clientX <= rect.right
      && e.clientY >= rect.top && e.clientY <= rect.bottom
  }

  function getNativePanelsOffset() {
    if (fullscreen) return 0

    const panels = getNativePanelsElement()
    if (!panels || (panels.classList && panels.classList.contains("overlay"))) return 0

    if (!isNativePanelsOnSameSide()) return 0

    if (typeof panels.getBoundingClientRect === "function") {
      const rect = panels.getBoundingClientRect()
      return Math.round(rect.width) || 0
    }
    return 0
  }
  function apply() {
    if (!root || !trigger || !dragShield) return

    // Re-verify host in case it was moved or changed
    let currentHost = host
    if (!currentHost || !document.body.contains(currentHost)) {
      currentHost = document.querySelector('.svb-layout-host')
        || document.querySelector('#browser > #main > .inner')
        || document.querySelector('#main > .inner')
    }
    
    if (!currentHost) return

    if (!currentHost.classList.contains('svb-layout-host')) {
      currentHost.classList.add('svb-layout-host')
    }

    const autoHideMode = settingsStore.get('autoHideMode') || 'full'
    const isIconsMode = autoHideMode === 'icons' && !currentPinned
    const renderedWidth = getRenderedWidth()
    const effectiveRevealed = revealed || isMenuOpen()

    if (currentHost.style.getPropertyValue('--svb-rendered-width') !== `${renderedWidth}px`) {
      currentHost.style.setProperty('--svb-rendered-width', `${renderedWidth}px`)
    }
    const nativePanelsOffset = getNativePanelsOffset()
    if (currentHost.style.getPropertyValue('--svb-panels-offset') !== `${nativePanelsOffset}px`) {
      currentHost.style.setProperty('--svb-panels-offset', `${nativePanelsOffset}px`)
    }
    if (trigger && trigger.style && trigger.style.getPropertyValue('--svb-panels-offset') !== `${nativePanelsOffset}px`) {
      trigger.style.setProperty('--svb-panels-offset', `${nativePanelsOffset}px`)
    }

    if (isIconsMode) {
      // In icons mode when unpinned:
      // Webview stays docked at 42px so web content is never obscured and doesn't jump on hover
      if (currentHost.style.getPropertyValue('--svb-sidebar-width') !== `${ICON_STRIP_WIDTH}px`) {
        currentHost.style.setProperty('--svb-sidebar-width', `${ICON_STRIP_WIDTH}px`)
      }

      const rootTargetWidth = effectiveRevealed ? renderedWidth : ICON_STRIP_WIDTH
      if (root.style.width !== `${rootTargetWidth}px`) {
        root.style.width = `${rootTargetWidth}px`
      }

      currentHost.classList.add('svb-mode-docked')
      currentHost.classList.remove('svb-mode-overlay')
      currentHost.classList.add('svb-autohide-icons')
      root.classList.add('svb-autohide-icons')
    } else {
      if (currentHost.style.getPropertyValue('--svb-sidebar-width') !== `${renderedWidth}px`) {
        currentHost.style.setProperty('--svb-sidebar-width', `${renderedWidth}px`)
      }

      if (root.style.width !== `${renderedWidth}px`) {
        root.style.width = `${renderedWidth}px`
      }

      currentHost.classList.toggle('svb-mode-docked', currentPinned)
      currentHost.classList.toggle('svb-mode-overlay', !currentPinned)
      currentHost.classList.remove('svb-autohide-icons')
      root.classList.remove('svb-autohide-icons')
    }

    currentHost.classList.toggle('svb-is-fullscreen', fullscreen)

    const browser = document.querySelector('#browser')
    if (browser) {
      browser.classList.toggle('svb-is-fullscreen', fullscreen)
    }

    const panelPosition = settingsStore.get('panelPosition')
    currentHost.classList.toggle('svb-position-right', panelPosition === 'right')
    trigger.classList.toggle('svb-position-right', panelPosition === 'right')

    root.classList.toggle('is-revealed', !fullscreen && (currentPinned || effectiveRevealed))
    trigger.classList.toggle('is-enabled', !fullscreen && !currentPinned && !effectiveRevealed && !isIconsMode)
    dragShield.classList.toggle('is-active', !fullscreen && Boolean(dragState))
  }

  function refreshFullscreen() {
    const nextFullscreen = detectFullscreen()
    if (fullscreen === nextFullscreen) return
    fullscreen = nextFullscreen
    if (fullscreen) {
      revealed = false
      stopDragging()
    }
    apply()
  }

  function setRevealed(value) {
    if (currentPinned) return
    if (!value && isMenuOpen()) return
    if (revealed === value) return
    revealed = value
    apply()
  }

  function stopDragging() {
    if (!dragState) return
    
    const { previewWidth, onPointerMove, onPointerUp, onPointerCancel } = dragState
    
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerup', onPointerUp)
    document.removeEventListener('pointercancel', onPointerCancel)
    
    document.body.classList.remove('svb-is-resizing')
    dragState = null
    
    panelStore.setWidth(previewWidth)
    apply()
  }

  function startDragging(event) {
    const handle = event.target.closest('.svb-resize-handle')
    if (!handle || dragState) return

    const currentHost = document.querySelector('.svb-layout-host')
      || document.querySelector('#browser > #main > .inner')
      || document.querySelector('#main > .inner')
    
    if (!currentHost) return

    event.preventDefault()
    
    const hostRect = currentHost.getBoundingClientRect()
    let frameRequested = false
    const panelPosition = settingsStore.get('panelPosition')
    const isRight = panelPosition === 'right'

    const onPointerMove = moveEvent => {
      if (!dragState || frameRequested) return
      
      const offset = getNativePanelsOffset()
      const nextWidth = isRight
        ? Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(hostRect.right - offset - moveEvent.clientX)))
        : Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(moveEvent.clientX - (hostRect.left + offset))))
      
      if (dragState.previewWidth !== nextWidth) {
        frameRequested = true
        requestAnimationFrame(() => {
          if (!dragState) {
            frameRequested = false
            return
          }
          dragState.previewWidth = nextWidth
          apply()
          frameRequested = false
        })
      }
    }

    const onPointerUp = () => stopDragging()
    const onPointerCancel = onPointerUp

    dragState = {
      previewWidth: currentWidth,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
    }

    document.body.classList.add('svb-is-resizing')
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerup', onPointerUp)
    document.addEventListener('pointercancel', onPointerCancel)
    
    apply()
  }

  let windowsApi = null
  let updateWindowFullscreen = null
  let rootMouseEnter = null
  let rootMouseLeave = null
  let rootPointerLeave = null
  let hideOnExternalHover = null
  let globalMouseMove = null
  let globalMouseLeave = null
  let clearRevealDelay = null
  let triggerRevealWithDelay = null
  let mouseMoveRaf = null

  function start() {
    fullscreen = detectFullscreen()
    apply()

    windowsApi = typeof chrome !== 'undefined' && chrome.windows ? chrome.windows : null
    updateWindowFullscreen = win => {
      const nextWindowFullscreen = !!(win && win.state === 'fullscreen')
      if (windowFullscreen === nextWindowFullscreen) return
      windowFullscreen = nextWindowFullscreen
      refreshFullscreen()
    }
    if (windowsApi && typeof windowsApi.getCurrent === 'function') {
      windowsApi.getCurrent(updateWindowFullscreen)
    }
    if (windowsApi && windowsApi.onBoundsChanged && typeof windowsApi.onBoundsChanged.addListener === 'function') {
      windowsApi.onBoundsChanged.addListener(updateWindowFullscreen)
    }

    const scheduleApply = () => {
      if (applyRafId !== null || typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
        if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') apply()
        return
      }
      applyRafId = window.requestAnimationFrame(() => {
        applyRafId = null
        apply()
      })
    }

    resizeHandler = () => scheduleApply()
    window.addEventListener('resize', resizeHandler)

    let panelsMouseEnter = null
    let panelsMouseLeave = null
    let observedPanelsElement = null

    panelsMouseEnter = () => {
      if (!isNativePanelsOnSameSide() || currentPinned || fullscreen || dragState) return
      const autoHideMode = settingsStore.get('autoHideMode') || 'full'
      if (autoHideMode === 'icons') {
        triggerRevealWithDelay()
      } else {
        clearRevealDelay()
        setRevealed(true)
      }
    }

    panelsMouseLeave = (e) => {
      clearRevealDelay()
      if (isMenuOpen()) return
      if (e && e.relatedTarget && (root.contains(e.relatedTarget) || trigger.contains(e.relatedTarget))) return
      if (isCursorAtScreenEdge(e)) return
      if (isCursorOverSameSidePanels(e)) return
      setRevealed(false)
    }

    attachPanelsListeners = function(panels) {
      if (observedPanelsElement === panels) return
      if (observedPanelsElement && typeof observedPanelsElement.removeEventListener === "function") {
        observedPanelsElement.removeEventListener('mouseenter', panelsMouseEnter)
        observedPanelsElement.removeEventListener('mouseleave', panelsMouseLeave)
      }
      observedPanelsElement = panels
      if (observedPanelsElement && typeof observedPanelsElement.addEventListener === "function") {
        observedPanelsElement.addEventListener('mouseenter', panelsMouseEnter)
        observedPanelsElement.addEventListener('mouseleave', panelsMouseLeave)
      }
    }

    function observePanels() {
      const panels = getNativePanelsElement()
      attachPanelsListeners(panels)
      if (panels === observedResizePanelsElement && panelsObserver) return
      if (panelsObserver) {
        panelsObserver.disconnect()
        panelsObserver = null
      }
      observedResizePanelsElement = panels
      if (!panels || typeof ResizeObserver === "undefined") return
      panelsObserver = new ResizeObserver(() => {
        scheduleApply()
      })
      panelsObserver.observe(panels)
    }

    function isIgnoredBrowserMutation(mutations) {
      if (!Array.isArray(mutations) || mutations.length === 0) return false
      for (const mutation of mutations) {
        const target = mutation && mutation.target
        if (!target) return false
        if (target === root || target === trigger || target === dragShield) continue
        if (typeof target.closest === 'function' && target.closest('#svb-root, #svb-root-trigger, #svb-root-drag-shield, #webview-container, .StatusInfo')) {
          continue
        }
        return false
      }
      return true
    }

    observePanels()
    observer = new MutationObserver(mutations => {
      if (isIgnoredBrowserMutation(mutations)) return
      observePanels()
      refreshFullscreen()
      scheduleApply()
    })

    const browser = document.querySelector('#browser')
    if (browser) {
      observer.observe(browser, {
        childList: true,
        subtree: true,
      })
    }

    document.addEventListener('fullscreenchange', refreshFullscreen)
    document.addEventListener('webkitfullscreenchange', refreshFullscreen)
    document.addEventListener('mozfullscreenchange', refreshFullscreen)
    document.addEventListener('MSFullscreenChange', refreshFullscreen)
    window.addEventListener('resize', refreshFullscreen)

    let revealTimeout = null
    const REVEAL_DELAY = 120 // Delay in ms before showing panel

    clearRevealDelay = () => {
      if (revealTimeout) {
        clearTimeout(revealTimeout)
        revealTimeout = null
      }
    }

    triggerRevealWithDelay = () => {
      if (revealed || currentPinned || fullscreen || dragState) return
      if (!revealTimeout) {
        revealTimeout = setTimeout(() => {
          setRevealed(true)
          revealTimeout = null
        }, REVEAL_DELAY)
      }
    }

    trigger.addEventListener('mouseenter', triggerRevealWithDelay)
    trigger.addEventListener('mouseleave', clearRevealDelay)
    
    rootMouseEnter = () => {
      const autoHideMode = settingsStore.get('autoHideMode') || 'full'
      if (autoHideMode === 'icons' && !currentPinned) {
        triggerRevealWithDelay()
      } else {
        clearRevealDelay()
        setRevealed(true)
      }
    }
    const isCursorAtScreenEdge = (e) => {
      if (!e) return false;
      const isRight = settingsStore.get('panelPosition') === 'right';
      const offset = getNativePanelsOffset();
      const sameSide = isNativePanelsOnSameSide();
      return !isRight
        ? (e.clientX >= (sameSide ? 0 : offset) && e.clientX <= offset + 15)
        : (e.clientX <= (sameSide ? window.innerWidth : window.innerWidth - offset) && e.clientX >= window.innerWidth - offset - 15);
    }

    rootMouseLeave = (e) => {
      clearRevealDelay()
      if (isMenuOpen()) return
      if (e && e.relatedTarget && (trigger.contains(e.relatedTarget) || isSameSidePanelsTarget(e.relatedTarget))) return
      if (isCursorAtScreenEdge(e)) return
      if (isCursorOverSameSidePanels(e)) return
      setRevealed(false)
    }
    rootPointerLeave = (e) => {
      clearRevealDelay()
      if (isMenuOpen()) return
      if (e && e.relatedTarget && (trigger.contains(e.relatedTarget) || isSameSidePanelsTarget(e.relatedTarget))) return
      if (isCursorAtScreenEdge(e)) return
      if (isCursorOverSameSidePanels(e)) return
      setRevealed(false)
    }

    root.addEventListener('mouseenter', rootMouseEnter)
    root.addEventListener('mouseleave', rootMouseLeave)
    root.addEventListener('pointerleave', rootPointerLeave)
    root.addEventListener('pointerdown', startDragging)

    // Handle surface crossing where native webviews swallow pointer events and prevent mouseleave.
    // Also handles dynamic webview container creation and moving the mouse out of the panel into other UI.
    hideOnExternalHover = event => {
      if (!revealed || currentPinned || fullscreen || dragState) return
      if (isMenuOpen()) return

      if (isCursorAtScreenEdge(event)) return
      if (isCursorOverSameSidePanels(event)) return

      let targetElement = null;
      if (event.type === 'mouseover' || event.type === 'pointerover') {
        targetElement = event.target;
      } else if (event.type === 'mouseout' || event.type === 'pointerout') {
        targetElement = event.relatedTarget;
      }

      if (targetElement === null) {
        setRevealed(false)
        return
      }

      if (
        targetElement === root ||
        (root.contains && root.contains(targetElement)) ||
        targetElement === trigger ||
        (trigger.contains && trigger.contains(targetElement)) ||
        targetElement === dragShield ||
        isSameSidePanelsTarget(targetElement)
      ) {
        return
      }

      setRevealed(false)
    }

    document.addEventListener('mouseover', hideOnExternalHover)
    document.addEventListener('pointerover', hideOnExternalHover)
    document.addEventListener('mouseout', hideOnExternalHover)
    document.addEventListener('pointerout', hideOnExternalHover)

    let latestMouseX = 0
    let latestMouseY = 0
    let mouseMovePending = false

    const performMouseMoveCheck = () => {
      mouseMovePending = false
      if (revealed || currentPinned || fullscreen || dragState) {
        clearRevealDelay()
        return
      }
      
      const autoHideMode = settingsStore.get('autoHideMode') || 'full'
      const isIconsMode = autoHideMode === 'icons' && !currentPinned
      const panelPosition = settingsStore.get('panelPosition')
      const isRight = panelPosition === 'right'
      const threshold = isIconsMode ? ICON_STRIP_WIDTH : 15 // Check icon strip width in icons mode
      
      const offset = getNativePanelsOffset()
      const sameSide = isNativePanelsOnSameSide()

      const inZone = !isRight
        ? (latestMouseX >= (sameSide ? 0 : offset) && latestMouseX <= offset + threshold)
        : (latestMouseX <= (sameSide ? window.innerWidth : window.innerWidth - offset) && latestMouseX >= window.innerWidth - offset - threshold)
      
      if (inZone) {
        if (sameSide && (isRight ? latestMouseX >= window.innerWidth - offset : latestMouseX <= offset)) {
          // Direct hover over side panel: reveal immediately
          clearRevealDelay()
          setRevealed(true)
        } else {
          triggerRevealWithDelay()
        }
      } else {
        clearRevealDelay()
      }
    }

    globalMouseMove = event => {
      if (revealed || currentPinned || fullscreen || dragState) return
      latestMouseX = event.clientX
      latestMouseY = event.clientY
      if (!mouseMovePending) {
        mouseMovePending = true
        mouseMoveRaf = window.requestAnimationFrame(performMouseMoveCheck)
      }
    }

    globalMouseLeave = () => {
      clearRevealDelay() // Mouse left the window completely, cancel reveal
    }

    document.addEventListener('mousemove', globalMouseMove)
    document.addEventListener('mouseleave', globalMouseLeave)

    unlistenPanel = panelStore.subscribe(nextState => {
      currentPinned = nextState.pinned
      currentWidth = nextState.width
      if (currentPinned) {
        revealed = false
      }
      apply()
    })

    unlistenSettings = settingsStore.subscribe(() => {
      apply()
    })
  }

  function dispose() {
    if (windowsApi && windowsApi.onBoundsChanged && typeof windowsApi.onBoundsChanged.removeListener === 'function') {
      windowsApi.onBoundsChanged.removeListener(updateWindowFullscreen)
    }
    window.removeEventListener('resize', resizeHandler)
    if (observer) observer.disconnect()
    if (panelsObserver) {
      panelsObserver.disconnect()
      panelsObserver = null
    }
    observedResizePanelsElement = null
    if (applyRafId !== null && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(applyRafId)
      applyRafId = null
    }
    if (attachPanelsListeners) attachPanelsListeners(null)
    document.removeEventListener('fullscreenchange', refreshFullscreen)
    document.removeEventListener('webkitfullscreenchange', refreshFullscreen)
    document.removeEventListener('mozfullscreenchange', refreshFullscreen)
    document.removeEventListener('MSFullscreenChange', refreshFullscreen)
    window.removeEventListener('resize', refreshFullscreen)

    trigger.removeEventListener('mouseenter', triggerRevealWithDelay)
    trigger.removeEventListener('mouseleave', clearRevealDelay)
    root.removeEventListener('mouseenter', rootMouseEnter)
    root.removeEventListener('mouseleave', rootMouseLeave)
    root.removeEventListener('pointerleave', rootPointerLeave)
    root.removeEventListener('pointerdown', startDragging)

    document.removeEventListener('mouseover', hideOnExternalHover)
    document.removeEventListener('pointerover', hideOnExternalHover)
    document.removeEventListener('mouseout', hideOnExternalHover)
    document.removeEventListener('pointerout', hideOnExternalHover)
    document.removeEventListener('mousemove', globalMouseMove)
    document.removeEventListener('mouseleave', globalMouseLeave)

    if (mouseMoveRaf) {
      window.cancelAnimationFrame(mouseMoveRaf)
      mouseMoveRaf = null
    }

    if (clearRevealDelay) clearRevealDelay()
    if (unlistenPanel) unlistenPanel()
    if (unlistenSettings) unlistenSettings()
  }

  return { apply, start, dispose }
}

module.exports = { createLayoutAdapter }
