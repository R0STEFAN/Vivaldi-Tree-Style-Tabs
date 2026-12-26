(function(){
  const __modules = {
    "bootstrap/wait-for-browser.js": function(require, module, exports) {
function waitForBrowser() {
  return new Promise(resolve => {
    const tryResolve = () => {
      const app = document.querySelector('#app')
      const browser = document.querySelector('#browser')
      const mainInner = document.querySelector('#browser > #main > .inner')
      if (app && browser && mainInner) {
        resolve({ app, browser, mainInner })
        return true
      }
      return false
    }

    if (tryResolve()) return

    const observer = new MutationObserver(() => {
      if (!tryResolve()) return
      observer.disconnect()
    })

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    })
  })
}

module.exports = { waitForBrowser }

    },
    "ui/styles.js": function(require, module, exports) {
const STYLE_TEXT = `
/* Hard reset for all parent containers */
#browser, 
#main, 
.svb-layout-host {
  padding-left: 0 !important;
  padding-right: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  border-left: none !important;
  border-right: none !important;
}

.svb-layout-host {
  position: relative;
}

/* Ensure Vivaldi address bar dropdown & popups render above vertical tab panel */
#browser .toolbar.toolbar-addressbar,
#browser #addressbar {
  position: relative;
  z-index: 1000002 !important;
}

/* Webbview pushing logic */
.svb-layout-host.svb-mode-docked:not(.svb-is-fullscreen) #webview-container,
.svb-layout-host.svb-mode-docked:not(.svb-is-fullscreen) .StatusInfo,
.svb-layout-host.svb-mode-docked:not(.svb-is-fullscreen) #addressbar {
  margin-left: var(--svb-sidebar-width, 300px) !important;
  width: auto !important;
}

.svb-layout-host.svb-mode-overlay #webview-container,
.svb-layout-host.svb-mode-overlay .StatusInfo,
.svb-layout-host.svb-mode-overlay #addressbar {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

/* Right-side position overrides */
.svb-layout-host.svb-position-right:not(.svb-is-fullscreen) #webview-container,
.svb-layout-host.svb-position-right:not(.svb-is-fullscreen) .StatusInfo,
.svb-layout-host.svb-position-right:not(.svb-is-fullscreen) #addressbar {
  margin-left: 0 !important;
}

.svb-layout-host.svb-position-right.svb-mode-docked:not(.svb-is-fullscreen) #webview-container,
.svb-layout-host.svb-position-right.svb-mode-docked:not(.svb-is-fullscreen) .StatusInfo,
.svb-layout-host.svb-position-right.svb-mode-docked:not(.svb-is-fullscreen) #addressbar {
  margin-right: var(--svb-sidebar-width, 300px) !important;
}

.svb-layout-host.svb-position-right #svb-root.svb-shell {
  left: auto !important;
  right: var(--svb-panels-offset, 0px) !important;
  transform: translateX(100%) !important;
}

.svb-layout-host.svb-position-right #svb-root.svb-shell.is-revealed,
.svb-layout-host.svb-mode-docked.svb-position-right #svb-root.svb-shell {
  transform: translateX(0) !important;
}

#svb-root-trigger.svb-edge-trigger.svb-position-right {
  left: auto !important;
  right: var(--svb-panels-offset, 0px) !important;
}

.svb-layout-host.svb-position-right #svb-root .svb-resize-handle {
  right: auto;
  left: -5px;
}

.svb-layout-host.svb-position-right #svb-root .svb-header {
  flex-direction: row-reverse;
}

.svb-layout-host.svb-position-right #svb-root .svb-header__left {
  flex-direction: row-reverse;
}

.svb-layout-host.svb-position-right #svb-root .svb-header__actions {
  flex-direction: row-reverse;
}

.svb-layout-host.svb-position-right #svb-root.svb-shell:not(.is-unified) .svb-frame {
  border-left: 1px solid var(--svb-border);
  border-right: 0;
}

/* Fullscreen handling - Ultimate Force */
.svb-layout-host.svb-is-fullscreen #webview-container,
.svb-layout-host.svb-is-fullscreen .StatusInfo,
.svb-layout-host.svb-is-fullscreen #addressbar,
#browser.svb-is-fullscreen #webview-container,
#browser.svb-is-fullscreen .StatusInfo,
#browser.svb-is-fullscreen #addressbar {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.svb-layout-host.svb-is-fullscreen #svb-root.svb-shell,
.svb-layout-host.svb-is-fullscreen #svb-root-trigger.svb-edge-trigger,
.svb-layout-host.svb-is-fullscreen #svb-root-drag-shield.svb-drag-shield,
#browser.svb-is-fullscreen #svb-root.svb-shell,
#browser.svb-is-fullscreen #svb-root-trigger.svb-edge-trigger,
#browser.svb-is-fullscreen #svb-root-drag-shield.svb-drag-shield {
  display: none !important;
  visibility: hidden !important;
  width: 0 !important;
  pointer-events: none !important;
}

#svb-root.svb-shell {
  --svb-bg: var(--svb-theme-panel-bg, #232629);
  --svb-panel: var(--svb-theme-tab-bg, #2d3136);
  --svb-panel-hover: var(--svb-theme-tab-hover-bg, #343a40);
  --svb-panel-active: var(--svb-theme-tab-active-bg, #4b5259);
  --svb-border: var(--svb-theme-panel-border, rgba(255, 255, 255, 0.08));
  --svb-text: var(--svb-theme-panel-fg, #d8d8d8);
  --svb-text-strong: var(--svb-theme-panel-fg-strong, var(--svb-theme-tab-active-fg, #f2f2f2));
  --svb-text-on-active: var(--colorAccentFg, var(--svb-theme-tab-active-fg, #f2f2f2));
  --svb-text-muted: color-mix(in srgb, var(--svb-text) 58%, transparent);
  --svb-accent: var(--svb-theme-accent, #47cfff);
  --svb-accent-soft: color-mix(in srgb, var(--svb-accent) 18%, transparent);
  --svb-shadow: none;
  --svb-radius: var(--svb-theme-radius, 5px);
  --svb-gap: 2px;
  --svb-tree-indent: 14px;
  --svb-guide-opacity: 0.35;
  --svb-d-swift: 100ms;
  --svb-d-fast: 120ms;
  --svb-d-norm: 180ms;
  --svb-ease: cubic-bezier(0.2, 0, 0, 1);
  --svb-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  position: absolute !important;
  top: 0 !important;
  left: var(--svb-panels-offset, 0px) !important;
  bottom: 0 !important;
  margin: 0 !important;
  width: var(--svb-sidebar-width, 300px);
  z-index: 5;
  pointer-events: auto;
  font-family: "Segoe UI", "Noto Sans", sans-serif;
  font-size: 13px;
  opacity: 0;
  transform: translateX(-100%) !important;
  transition:
    transform var(--svb-d-norm) var(--svb-ease-out),
    width var(--svb-d-norm) var(--svb-ease-out),
    box-shadow var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) linear;
}

#svb-root.svb-shell.is-transparent .svb-frame {
  backdrop-filter: var(--backgroundBlur, var(--unifiedBlur, blur(20px)));
  background-color: transparent;
}

#svb-root.svb-shell.is-unified .svb-frame {
  border-right: 1px solid var(--svb-border);
  border-left: 0;
  border-top: 0;
  border-bottom: 0;
}

#svb-root.svb-shell.is-menu-open,
#svb-root.svb-shell.svb-autohide-icons.is-menu-open,
#svb-root.svb-shell.svb-autohide-icons.is-revealed.is-menu-open {
  z-index: 1000001 !important;
}

body.svb-is-resizing {
  cursor: ew-resize;
  user-select: none;
}

#svb-root.svb-shell.is-revealed,
.svb-layout-host.svb-mode-docked #svb-root.svb-shell {
  opacity: 1 !important;
  transform: translateX(0) !important;
}

/* Icon strip auto-hide mode */
#svb-root.svb-shell.svb-autohide-icons {
  opacity: 1 !important;
  transform: translateX(0) !important;
  z-index: 20 !important;
}

.svb-layout-host.svb-position-right #svb-root.svb-shell.svb-autohide-icons {
  transform: translateX(0) !important;
}

#svb-root.svb-shell.svb-autohide-icons.is-revealed {
  z-index: 1000 !important;
  will-change: width;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.42), 0 0 1px rgba(0, 0, 0, 0.35);
}

.svb-layout-host.svb-position-right #svb-root.svb-shell.svb-autohide-icons.is-revealed {
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.42), 0 0 1px rgba(0, 0, 0, 0.35);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-resize-handle {
  display: none !important;
}

.svb-layout-host.svb-mode-overlay #svb-root.svb-shell .svb-frame,
#svb-root.svb-shell.svb-autohide-icons.is-revealed .svb-frame {
  background-color: var(--colorBg, var(--svb-bg)) !important;
  backdrop-filter: none !important;
  background-image: none !important;
}

#svb-root-trigger.svb-edge-trigger {
  position: fixed !important;
  top: 0 !important;
  left: var(--svb-panels-offset, 0px) !important;
  bottom: 0 !important;
  width: 4px;
  z-index: 999999;
  display: none;
  pointer-events: auto;
}

#svb-root-trigger.svb-edge-trigger.is-enabled {
  display: block;
}

#svb-root-drag-shield.svb-drag-shield {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: none;
  cursor: ew-resize;
  background: transparent;
}

#svb-root-drag-shield.svb-drag-shield.is-active {
  display: block;
}

#svb-root-drag-shield.svb-drag-shield.is-menu-backdrop {
  display: block;
  cursor: default;
  inset: 0 !important;
  left: 0 !important;
  right: 0 !important;
  top: 0 !important;
  bottom: 0 !important;
  z-index: 999999 !important;
}

#svb-root .svb-frame {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  contain: layout;
  border: 1px solid var(--svb-border);
  border-radius: var(--svb-radius);
  color: var(--svb-text);
  background: var(--svb-bg);
  box-shadow: var(--svb-shadow);
}

#svb-root.svb-shell.is-unified {
  padding: 0 0 4px 0 !important;
}

#svb-root.svb-shell.is-unified .svb-frame {
  border-radius: var(--svb-radius);
  border: 1px solid var(--svb-border);
}

#svb-root.svb-shell:not(.is-unified) .svb-frame {
  border-top: 0;
  border-bottom: 0;
  border-left: 0;
  border-radius: 0;
}

#svb-root .svb-resize-handle {
  position: absolute;
  top: 0;
  right: -5px;
  bottom: 0;
  width: 10px;
  cursor: ew-resize;
  z-index: 200;
  display: none;
}

.svb-mode-docked #svb-root .svb-resize-handle {
  display: block;
}

#svb-root .svb-drag-ghost {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 80;
  width: min(220px, calc(100% - 16px));
  opacity: 0;
  pointer-events: none;
  transform: translate(-9999px, -9999px);
  transition: opacity var(--svb-d-fast) linear;
}

#svb-root .svb-drag-ghost.is-visible {
  opacity: 0.82;
}

#svb-root .svb-drag-ghost__stack {
  position: relative;
  min-height: 30px;
}

#svb-root .svb-drag-ghost__card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 28px;
  padding: 0 8px;
  border: 1px dashed color-mix(in srgb, var(--svb-accent) 62%, var(--svb-border));
  border-radius: var(--svb-radius);
  color: var(--svb-text-strong);
  background: color-mix(in srgb, var(--svb-bg) 76%, transparent);
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.24),
    inset 0 0 0 1px color-mix(in srgb, var(--svb-text-strong) 8%, transparent);
  backdrop-filter: blur(8px);
}

#svb-root .svb-drag-ghost__stack.is-multi {
  min-height: 56px;
}

#svb-root .svb-drag-ghost__stack.is-multi .svb-drag-ghost__card {
  position: absolute;
  top: var(--svb-ghost-y);
  left: var(--svb-ghost-x);
  right: 0;
}

#svb-root .svb-drag-ghost__stack.is-multi .svb-drag-ghost__card:nth-child(1) {
  z-index: 4;
}

#svb-root .svb-drag-ghost__stack.is-multi .svb-drag-ghost__card:nth-child(2) {
  z-index: 3;
  opacity: 0.86;
}

#svb-root .svb-drag-ghost__stack.is-multi .svb-drag-ghost__card:nth-child(3) {
  z-index: 2;
  opacity: 0.72;
}

#svb-root .svb-drag-ghost__stack.is-multi .svb-drag-ghost__card:nth-child(4) {
  z-index: 1;
  opacity: 0.58;
}

#svb-root .svb-drag-ghost__icon {
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  border: 1px solid color-mix(in srgb, var(--svb-accent) 70%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--svb-accent) 24%, transparent);
}

#svb-root .svb-drag-ghost__title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
}

#svb-root .svb-drag-ghost__count {
  flex: 0 0 auto;
  min-width: 18px;
  padding: 0 5px;
  border-radius: 99px;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
  color: var(--svb-bg);
  background: var(--svb-accent);
}

#svb-root .svb-drag-ghost__more {
  position: absolute;
  right: 8px;
  top: 34px;
  z-index: 5;
  min-width: 20px;
  padding: 0 5px;
  border-radius: 99px;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
  color: var(--svb-bg);
  background: var(--svb-accent);
}

#svb-root .svb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  min-height: 40px;
  max-height: 40px;
  padding: 6px;
  box-sizing: border-box;
  border-bottom: 0;
  transition: padding var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root .svb-header__left {
  display: flex;
  align-items: center;
  gap: 6px;
  transition: gap var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root .svb-header__left .svb-icon-button {
  width: 28px;
  max-width: 28px;
  min-width: 28px;
  opacity: 1;
  overflow: hidden;
  transition:
    opacity var(--svb-d-fast) ease 40ms,
    max-width var(--svb-d-norm) var(--svb-ease-out),
    min-width var(--svb-d-norm) var(--svb-ease-out),
    width var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root .svb-header__actions {
  display: flex;
  gap: 2px;
  align-items: center;
  max-width: 96px;
  opacity: 1;
  overflow: hidden;
  transition:
    opacity var(--svb-d-fast) ease 40ms,
    max-width var(--svb-d-norm) var(--svb-ease-out),
    gap var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-header {
  height: 40px;
  min-height: 40px;
  max-height: 40px;
  padding: 6px 2px;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-header__left {
  justify-content: center;
  width: 100%;
  gap: 0 !important;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-header__left .svb-icon-button {
  opacity: 0 !important;
  pointer-events: none !important;
  max-width: 0 !important;
  min-width: 0 !important;
  width: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  overflow: hidden !important;
  transition:
    opacity var(--svb-d-swift) ease 0ms,
    max-width var(--svb-d-swift) var(--svb-ease-out) 0ms,
    min-width var(--svb-d-swift) var(--svb-ease-out) 0ms,
    width var(--svb-d-swift) var(--svb-ease-out) 0ms;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-header__actions {
  opacity: 0 !important;
  pointer-events: none !important;
  max-width: 0 !important;
  min-width: 0 !important;
  width: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  overflow: hidden !important;
  gap: 0 !important;
  transition:
    opacity var(--svb-d-swift) ease 0ms,
    max-width var(--svb-d-swift) var(--svb-ease-out) 0ms,
    width var(--svb-d-swift) var(--svb-ease-out) 0ms;
}

#svb-root .svb-header__count {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
  line-height: 20px;
  text-align: center;
  color: var(--svb-text-muted);
  background: color-mix(in srgb, var(--svb-text) 8%, transparent);
  box-sizing: border-box;
  transition:
    color var(--svb-d-norm) ease,
    background var(--svb-d-norm) ease,
    transform var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-header__count {
  margin: 0 auto !important;
  color: var(--svb-text-strong);
  background: color-mix(in srgb, var(--svb-text) 14%, transparent);
}

#svb-root .svb-icon-button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: var(--svb-radius);
  color: var(--svb-text);
  background: transparent;
  cursor: pointer;
  font-size: 14px;
}

#svb-root .svb-icon-button:hover {
  background: color-mix(in srgb, var(--svb-text) 10%, transparent);
}

#svb-root .svb-icon-button:active {
  background: color-mix(in srgb, var(--svb-text) 18%, transparent);
  transform: scale(0.94);
}

#svb-root .svb-icon-button.is-active {
  color: var(--svb-text-strong);
  background: color-mix(in srgb, var(--svb-text) 10%, transparent);
}

#svb-root .svb-icon-button:disabled,
#svb-root .svb-icon-button.is-disabled {
  opacity: 0.42;
  cursor: default;
}

#svb-root .svb-icon-button:disabled:hover,
#svb-root .svb-icon-button.is-disabled:hover {
  background: transparent;
}

#svb-root .svb-pin-icon {
  width: 14px;
  height: 14px;
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#svb-root .svb-collapse-all-icon {
  width: 15px;
  height: 15px;
  display: block;
  margin: auto;
}

#svb-root .svb-section {
  padding: 0 2px;
}

#svb-root .svb-section--fill {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  padding-bottom: 2px;
}

#svb-root .svb-section--pinned {
  margin-bottom: 6px;
}

#svb-root .svb-pinned-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--svb-gap);
  /* Align compact favicons with regular tabs without changing wrap width. */
  padding: 2px 0 6px 4px;
  position: relative;
}

#svb-root .svb-pinned-grid::after {
  content: '';
  position: absolute;
  left: -2px;
  right: -2px;
  bottom: 0;
  height: 1px;
  background: var(--svb-accent);
  opacity: var(--svb-guide-opacity, 0.35);
}

#svb-root .svb-tab-list {
  display: block;
  min-height: 0;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 0;
  padding-bottom: 2px;
  contain: layout;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--svb-text) 18%, transparent) transparent;
  transition: scrollbar-color var(--svb-d-fast) ease 80ms;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab-list {
  scrollbar-width: none !important;
  scrollbar-color: transparent transparent !important;
  transition: scrollbar-color var(--svb-d-swift) ease 0ms;
}

#svb-root .svb-pinned-folder-group {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--svb-bg);
  border-bottom: 1px solid color-mix(in srgb, var(--svb-text) 15%, transparent);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  border-bottom-left-radius: var(--svb-radius, 4px);
  border-bottom-right-radius: var(--svb-radius, 4px);
  margin-bottom: 6px;
}

#svb-root .svb-tab {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  padding: 0 2px 2px;
  border: 0;
  outline: 0;
  border-radius: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
  text-align: left;
  box-shadow: none;
  transition:
    transform var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) linear;
}

#svb-root .svb-tab:focus,
#svb-root .svb-tab:focus-visible,
#svb-root .svb-tab:active {
  outline: 0;
  box-shadow: none;
}

#svb-root .svb-tab.is-closing {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity var(--svb-d-fast) ease-out !important;
}

#svb-root .svb-tab__outer {
  --svb-depth: 0;
  position: relative;
  display: block;
  width: calc(100% - (var(--svb-depth) * var(--svb-tree-indent)));
  margin-left: calc(var(--svb-depth) * var(--svb-tree-indent));
  transition: margin-left var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab__outer {
  margin-left: 0 !important;
  width: 100% !important;
}

#svb-root.is-rounded-guides {
  --svb-tree-indent: 21px;
}

#svb-root .svb-tab__guides {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  transition: opacity var(--svb-d-fast) ease;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab__guides {
  opacity: 0 !important;
  pointer-events: none !important;
}

#svb-root .svb-tab__guide {
  position: absolute;
  width: 1.75px;
  opacity: var(--svb-guide-opacity);
  background: var(--svb-accent);
}

#svb-root .svb-tab__guide--branch {
  top: 32px;
  left: calc(var(--svb-tree-indent) * 0.5 - 0.375px);
  height: calc((var(--svb-guide-branch-size) - 1) * 32px - 2px);
}

#svb-root .svb-tab__guides.is-rounded {
  z-index: 2;
}

#svb-root .svb-tab__guide--rounded {
  background: transparent;
  opacity: 1;
  width: 0;
  left: calc(17px - var(--svb-guide-level, 0) * var(--svb-tree-indent));
  border-left: 1px solid color-mix(in srgb, var(--svb-text) 24%, transparent);
  box-sizing: border-box;
}

#svb-root .svb-tab__guide--rounded.is-full {
  top: 0;
  bottom: -2px;
}

#svb-root .svb-tab__guide--rounded.is-stub {
  top: calc(50% + 10px);
  bottom: -2px;
}

#svb-root .svb-tab__guide--rounded.is-elbow {
  top: 0;
  height: calc(50% + 0.5px);
  width: calc(var(--svb-tree-indent) - 11px);
  border-bottom: 1px solid color-mix(in srgb, var(--svb-text) 24%, transparent);
  border-bottom-left-radius: 6px;
}

#svb-root .svb-tab__guide--rounded.is-lit {
  border-color: color-mix(in srgb, var(--svb-text) 85%, transparent);
  z-index: 1;
}

#svb-root .svb-tab__body {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 30px;
  padding: 0 6px 0 8px;
  border: 1px solid transparent;
  border-radius: var(--svb-radius);
  background: var(--svb-panel);
  box-shadow: 0 1px 1px 0 rgba(0, 0, 0, 0.12);
  z-index: 1;
  overflow: hidden;
  transition: background var(--svb-d-fast) ease;
}

#svb-root.is-transparent-tabs .svb-tab:not(.is-active):not(.is-selected) .svb-tab__body {
  background: transparent !important;
  box-shadow: none !important;
}

#svb-root.is-transparent-tabs .svb-tab:not(.is-active):not(.is-selected):hover .svb-tab__body {
  background: var(--svb-panel-hover) !important;
}

#svb-root .svb-tab.is-selected:not(.is-active) .svb-tab__body {
  background: var(--colorHighlightBgAlpha, rgba(var(--colorAccentBgRaw), 0.15));
  border: 1px dashed var(--colorAccentBg);
  box-shadow: none;
}

#svb-root .svb-tab.is-selected.is-active .svb-tab__body {
  border: 1px dashed var(--colorAccentFg);
}

#svb-root .svb-tab.is-selected:not(.is-active):hover .svb-tab__body {
  background: var(--colorHighlightBgAlpha, rgba(var(--colorAccentBgRaw), 0.25));
}

#svb-root .svb-tab.is-active .svb-tab__body {
  border-color: transparent;
  background: var(--colorAccentBg, var(--svb-panel-active));
  color: var(--colorAccentFg, var(--svb-text-strong));
  box-shadow: 0 1px 4px -1px rgba(0, 0, 0, 0.45), inset 0 0 0 1px color-mix(in srgb, var(--svb-text-strong) 10%, transparent);
}

#svb-root .svb-tab.is-colored .svb-tab__body {
  border-color: color-mix(in srgb, var(--svb-tab-color) 32%, transparent);
  background: color-mix(in srgb, var(--svb-tab-color) 8%, var(--svb-panel));
  box-shadow:
    0 1px 1px 0 rgba(0, 0, 0, 0.12),
    inset 0 0 0 1px color-mix(in srgb, var(--svb-tab-color) 24%, transparent);
}

#svb-root .svb-tab.is-colored.is-active .svb-tab__body {
  border-color: color-mix(in srgb, var(--svb-tab-color) 24%, transparent);
  background: color-mix(in srgb, var(--svb-tab-color) 18%, var(--svb-panel-active));
  box-shadow:
    0 1px 4px -1px rgba(0, 0, 0, 0.45),
    inset 0 0 0 1px color-mix(in srgb, var(--svb-text-strong) 10%, transparent),
    inset 0 0 0 2px color-mix(in srgb, var(--svb-tab-color) 18%, transparent);
}

#svb-root .svb-tab.is-tiled .svb-tab__body {
  border-color: color-mix(in srgb, var(--svb-tile-accent, var(--svb-accent)) 32%, transparent);
  box-shadow:
    0 1px 1px 0 rgba(0, 0, 0, 0.12),
    inset 0 0 0 1px color-mix(in srgb, var(--svb-tile-accent, var(--svb-accent)) 24%, transparent);
}

#svb-root .svb-tab.is-tiled.is-active .svb-tab__body {
  border-color: color-mix(in srgb, var(--svb-tile-accent, var(--svb-accent)) 24%, transparent);
  box-shadow:
    0 1px 4px -1px rgba(0, 0, 0, 0.45),
    inset 0 0 0 1px color-mix(in srgb, var(--svb-text-strong) 10%, transparent),
    inset 0 0 0 2px color-mix(in srgb, var(--svb-tile-accent, var(--svb-accent)) 16%, transparent);
}

#svb-root .svb-tab.is-drop-target .svb-tab__body {
  box-shadow: 0 1px 4px -1px rgba(0, 0, 0, 0.32), inset 0 0 0 1px color-mix(in srgb, var(--svb-accent) 35%, transparent);
}

#svb-root .svb-tab.is-discarded .svb-tab__body {
  color: var(--svb-text-muted);
}

#svb-root .svb-tab.is-compact .svb-tab__outer {
  width: 100%;
  margin-left: 0;
}

#svb-root .svb-tab.is-compact .svb-tab__body {
  justify-content: center;
  min-height: 30px;
  padding: 0;
}

#svb-root .svb-tab__drop-indicator {
  position: absolute;
  left: 6px;
  right: 6px;
  height: 2px;
  border-radius: 99px;
  background: var(--svb-accent);
  opacity: 0;
  pointer-events: none;
}

#svb-root .svb-tab.is-drop-target .svb-tab__drop-indicator {
  opacity: 1;
}

#svb-root .svb-tab__drop-indicator.is-before {
  top: -1px;
}

#svb-root .svb-tab__drop-indicator.is-after {
  bottom: -1px;
}

#svb-root .svb-tab__drop-indicator.is-inside {
  top: 50%;
  left: 28px;
  right: 10px;
  transform: translateY(-50%);
}

#svb-root .svb-pinned-tab {
  width: 30px;
  min-width: 30px;
  flex: 0 0 30px;
  padding: 0;
  translate: 0 0;
  opacity: 1;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    background-color var(--svb-d-fast) ease;
}

#svb-root .svb-tab__lead {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  z-index: 1;
}

#svb-root .svb-tab__favicon {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 3px;
}

#svb-root .svb-tab__favicon.is-folder {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
}

#svb-root .svb-tab__favicon.is-folder svg {
  display: block;
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
}

#svb-root .svb-tab__pinned-badge {
  position: absolute;
  top: -3px;
  left: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--svb-bg, #232629);
  color: var(--svb-accent, #47cfff);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
  z-index: 2;
  pointer-events: none;
}

#svb-root .svb-tab__pinned-badge .svb-small-pin-icon {
  width: 8px;
  height: 8px;
  display: block;
}

#svb-root .svb-tab__spinner {
  display: block;
  width: 14px;
  height: 14px;
  border: 2.2px solid color-mix(in srgb, var(--svb-text) 18%, transparent);
  border-top-color: color-mix(in srgb, var(--svb-accent) 78%, var(--svb-text));
  border-right-color: color-mix(in srgb, var(--svb-accent) 42%, transparent);
  border-radius: 999px;
  animation: svb-spinner-rotate 700ms linear infinite;
}

#svb-root .svb-tab.is-discarded .svb-tab__favicon {
  opacity: 0.48;
  filter: grayscale(0.65) saturate(0.55);
}

#svb-root .svb-tab.is-discarded .svb-tab__spinner {
  opacity: 0.72;
}

#svb-root .svb-tab__favicon--fallback {
  background: linear-gradient(135deg, color-mix(in srgb, var(--svb-accent) 70%, white), var(--svb-accent));
}

@keyframes svb-spinner-rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

#svb-root .svb-tab__exp {
  position: absolute;
  inset: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  z-index: 2;
  cursor: pointer;
}

#svb-root .svb-tab__exp-icon {
  width: 14px;
  height: 14px;
  color: color-mix(in srgb, var(--svb-text-strong) 80%, var(--svb-text));
  transform: rotate(0deg);
  opacity: 0.92;
  transition: transform var(--svb-d-fast) var(--svb-ease-out);
}

#svb-root .svb-tab__exp.is-collapsed .svb-tab__exp-icon {
  transform: rotate(-90deg);
}

#svb-root .svb-tab.is-folder .svb-tab__exp-icon {
  display: none !important;
}



#svb-root .svb-tab.is-active .svb-tab__exp-icon,
#svb-root .svb-tab__lead:hover .svb-tab__exp-icon {
  color: var(--svb-text-strong);
  opacity: 1;
}

#svb-root .svb-tab.is-active .svb-tab__exp-icon {
  color: var(--svb-text-on-active);
}

#svb-root .svb-tab[data-parent="true"] .svb-tab__lead:hover .svb-tab__exp,
#svb-root .svb-tab[data-parent="true"][data-folded="true"] .svb-tab__exp {
  opacity: 1;
}

#svb-root .svb-tab:not(.is-folder)[data-parent="true"] .svb-tab__lead:hover .svb-tab__favicon,
#svb-root .svb-tab:not(.is-folder)[data-parent="true"][data-folded="true"] .svb-tab__favicon {
  opacity: 0.2;
}

#svb-root .svb-tab__child-count {
  position: absolute;
  right: -2px;
  bottom: -5px;
  min-width: 8px;
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  color: color-mix(in srgb, var(--svb-text-strong) 88%, var(--svb-text));
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  z-index: 2;
  pointer-events: none;
}

#svb-root .svb-tab.is-active .svb-tab__child-count {
  color: var(--svb-text-on-active);
}

#svb-root .svb-tab__content {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  flex: 1;
  padding-right: 0;
  transition: opacity var(--svb-d-fast) ease;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab__content {
  opacity: 0 !important;
  pointer-events: none !important;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab__close,
#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab__add {
  opacity: 0 !important;
  pointer-events: none !important;
}

#svb-root.svb-shell.svb-autohide-icons .svb-frame {
  box-sizing: border-box;
}

#svb-root.svb-shell.svb-autohide-icons.is-revealed .svb-frame {
  will-change: width;
}

/* Keep the expanded wrapping and row heights throughout the width animation. */
#svb-root.svb-shell.svb-autohide-icons .svb-section--pinned {
  box-sizing: border-box;
  width: calc(var(--svb-rendered-width, 300px) - 1px);
  flex-shrink: 0;
}

#svb-root.svb-shell.svb-autohide-icons.is-unified .svb-section--pinned {
  width: calc(var(--svb-rendered-width, 300px) - 2px);
}

#svb-root.svb-shell.svb-autohide-icons .svb-pinned-tab {
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear 0s,
    background-color var(--svb-d-fast) ease;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-pinned-tab {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear var(--svb-d-fast);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-pinned-tab[data-strip-visible="true"] {
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
  translate: var(--svb-strip-offset, 0px) 0;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear 0s;
}

#svb-root .svb-tab__close,
#svb-root .svb-tab__add,
#svb-root .svb-tab__exp,
#svb-root .svb-tab__child-count {
  transition: opacity var(--svb-d-fast) ease;
}

#svb-root .svb-tab.has-add.is-active .svb-tab__content,
#svb-root .svb-tab.has-add:hover .svb-tab__content {
  padding-right: 24px;
}

#svb-root .svb-tab.has-close.is-active .svb-tab__content,
#svb-root .svb-tab.has-close:hover .svb-tab__content {
  padding-right: 46px;
}

#svb-root .svb-tab.has-close.has-add.is-active .svb-tab__content,
#svb-root .svb-tab.has-close.has-add:hover .svb-tab__content {
  padding-right: 46px;
}

#svb-root .svb-tab__title {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  font-size: 13px;
  font-weight: 400;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--svb-text);
}

#svb-root .svb-tab__title-input {
  min-width: 0;
  width: 100%;
  flex: 1;
  margin: 0;
  padding: 2px 6px;
  border: 1px solid color-mix(in srgb, var(--svb-accent) 72%, transparent);
  border-radius: 6px;
  outline: none;
  background: color-mix(in srgb, var(--svb-bg-elevated) 86%, var(--svb-accent-soft));
  color: var(--svb-text-strong);
  font: inherit;
  line-height: 1.3;
}

#svb-root .svb-tab__title-input::selection {
  background: color-mix(in srgb, var(--svb-accent) 28%, transparent);
}

#svb-root .svb-tab.is-active .svb-tab__title {
  color: var(--svb-text-on-active);
}

#svb-root .svb-tab.is-discarded .svb-tab__title {
  color: var(--svb-text-muted);
}

#svb-root .svb-tab.is-discarded.is-active .svb-tab__title {
  color: color-mix(in srgb, var(--svb-text-on-active) 72%, var(--svb-text-muted));
}

#svb-root .svb-tab.is-discarded .svb-tab__badge {
  opacity: 0.72;
}

#svb-root .svb-tab__badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  color: var(--svb-accent);
  background: transparent;
  cursor: pointer;
  user-select: none;
}

#svb-root .svb-tab__badge:hover {
  background: color-mix(in srgb, var(--svb-text) 10%, transparent);
}

#svb-root .svb-tab__close {
  position: absolute;
  top: 50%;
  right: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  color: var(--svb-text-muted);
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
  transform: translateY(-50%);
  opacity: 0;
  pointer-events: none;
}

#svb-root .svb-tab__add {
  position: absolute;
  top: 50%;
  right: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  color: var(--svb-text-muted);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  transform: translateY(-50%);
  opacity: 0;
  pointer-events: none;
}

#svb-root .svb-tab.is-active .svb-tab__add,
#svb-root .svb-tab:hover .svb-tab__add,
#svb-root .svb-tab.is-active .svb-tab__close,
#svb-root .svb-tab:hover .svb-tab__close {
  opacity: 1;
  pointer-events: auto;
}

#svb-root .svb-tab__add:hover,
#svb-root .svb-tab__close:hover {
  color: var(--svb-text-strong);
  background: color-mix(in srgb, var(--svb-text) 10%, transparent);
}

#svb-root .svb-empty {
  margin: 0 2px;
  padding: 14px 12px;
  border-radius: var(--svb-radius);
  color: var(--svb-text-muted);
  background: var(--svb-panel);
  text-align: center;
}

#svb-root .svb-footer {
  display: none;
  padding: 6px 2px 2px;
  border-top: 1px solid color-mix(in srgb, var(--svb-border) 75%, transparent);
  background: var(--svb-bg);
}

#svb-root .svb-frame.has-scroll .svb-footer {
  display: block;
}

#svb-root .svb-frame.is-top-mode .svb-footer {
  display: none !important;
}

#svb-root .svb-frame.has-scroll:not(.is-top-mode) .svb-new-tab-button.is-inline,
#svb-root .svb-frame.has-scroll:not(.is-top-mode) .svb-new-item-buttons.is-inline {
  display: none;
}

#svb-root .svb-frame.is-top-mode.has-scroll .svb-new-item-buttons.is-inline.is-top {
  display: flex !important;
}

#svb-root .svb-new-item-buttons {
  display: flex;
  gap: 4px;
  margin: 0 2px 2px;
  transition: gap var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root .svb-new-item-buttons.is-inline {
  margin: 4px 2px 2px;
}

#svb-root .svb-new-item-buttons.is-inline.is-top {
  position: sticky;
  top: 0;
  z-index: 9;
  background-color: var(--svb-bg);
  padding-top: 2px;
  padding-bottom: 2px;
  margin: 0 2px 4px;
}

#svb-root .svb-new-tab-button,
#svb-root .svb-new-folder-button {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-height: 30px;
  padding: 0 6px 0 8px;
  border: 1px solid transparent;
  border-radius: var(--svb-radius);
  color: var(--svb-text-strong);
  background: transparent;
  box-shadow: none;
  cursor: pointer;
  text-align: left;
  overflow: hidden;
}

#svb-root .svb-new-tab-button {
  flex: 1;
}

#svb-root .svb-new-folder-button {
  flex: 0 0 32px;
  max-width: 32px;
  min-width: 32px;
  padding: 0;
  justify-content: center;
  opacity: 1;
  overflow: hidden;
  transition:
    opacity var(--svb-d-fast) ease 40ms,
    max-width var(--svb-d-norm) var(--svb-ease-out),
    min-width var(--svb-d-norm) var(--svb-ease-out),
    flex var(--svb-d-norm) var(--svb-ease-out);
}

#svb-root .svb-new-tab-button:hover,
#svb-root .svb-new-folder-button:hover {
  background: var(--svb-panel-hover);
}

#svb-root .svb-new-tab-button__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  font-size: 15px;
  line-height: 1;
}

#svb-root .svb-new-tab-button__label {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
  opacity: 1;
  transition: opacity var(--svb-d-fast) ease 40ms;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-new-item-buttons {
  gap: 0 !important;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-new-tab-button__label {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity var(--svb-d-swift) ease 0ms;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-new-folder-button {
  opacity: 0 !important;
  pointer-events: none !important;
  max-width: 0 !important;
  min-width: 0 !important;
  flex: 0 0 0px !important;
  padding: 0 !important;
  margin: 0 !important;
  border-width: 0 !important;
  overflow: hidden !important;
  transition:
    opacity var(--svb-d-swift) ease 0ms,
    max-width var(--svb-d-swift) var(--svb-ease-out) 0ms,
    min-width var(--svb-d-swift) var(--svb-ease-out) 0ms,
    flex var(--svb-d-swift) var(--svb-ease-out) 0ms;
}

#svb-root .svb-tab-list::-webkit-scrollbar {
  width: 6px;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab-list::-webkit-scrollbar {
  width: 0px !important;
  display: none !important;
}

#svb-root .svb-tab-list::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: color-mix(in srgb, var(--svb-text) 18%, transparent);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-tab-list::-webkit-scrollbar-thumb {
  background: transparent !important;
}

#svb-root .svb-tab-list::-webkit-scrollbar-track {
  background: transparent;
}

#svb-root .svb-menu-host {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2147483647;
}

#svb-root .svb-menu {
  position: absolute;
  z-index: 2147483647;
  min-width: 238px;
  max-width: 320px;
  padding: 5px;
  border: 1px solid var(--svb-border, rgba(255, 255, 255, 0.12));
  border-radius: calc(var(--svb-radius, 5px) + 3px);
  color: var(--svb-text, #d8d8d8);
  background: var(--colorBg, #202327) !important;
  backdrop-filter: none !important;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.24);
  opacity: 0;
  transform: scale(0.98);
  transition: opacity 0.08s ease-out, transform 0.08s ease-out;
  pointer-events: none;
}

#svb-root .svb-menu.is-visible {
  opacity: 1 !important;
  transform: scale(1) !important;
  pointer-events: auto !important;
}

#svb-root .svb-menu__item {
  position: relative;
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) 14px;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--svb-radius, 5px);
  color: inherit;
  background: transparent;
  cursor: pointer;
  font: inherit;
  text-align: left;
}

#svb-root .svb-menu__item:hover,
#svb-root .svb-menu__item.has-submenu:hover {
  background: color-mix(in srgb, var(--svb-text) 12%, transparent);
}

#svb-root .svb-menu__item.is-danger {
  color: color-mix(in srgb, #ff6b6b 72%, var(--svb-text));
}

#svb-root .svb-menu__item.is-disabled {
  opacity: 0.42;
  pointer-events: none;
}

#svb-root .svb-menu__item--color {
  gap: 10px;
}

#svb-root .svb-menu__icon,
#svb-root .svb-menu .svb-workspace__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

#svb-root .svb-menu__icon {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#svb-root .svb-menu__label {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

#svb-root .svb-menu__swatch {
  width: 12px;
  height: 12px;
  border: 1px solid color-mix(in srgb, var(--svb-text) 24%, transparent);
  border-radius: 999px;
  background: var(--svb-menu-swatch, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, white 10%, transparent);
}

#svb-root .svb-menu__swatch.is-clear {
  position: relative;
  background: transparent;
}

#svb-root .svb-menu__swatch.is-clear::after {
  content: '';
  position: absolute;
  top: 5px;
  left: -1px;
  width: 12px;
  height: 1.5px;
  background: color-mix(in srgb, var(--svb-text) 70%, transparent);
  transform: rotate(-40deg);
  transform-origin: center;
}

#svb-root .svb-menu__item--color.is-current {
  background: color-mix(in srgb, var(--svb-accent) 12%, transparent);
}

#svb-root .svb-menu__saved-tree {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 26px;
  align-items: center;
  gap: 2px;
}

#svb-root .svb-menu__saved-tree-open {
  grid-template-columns: 18px minmax(0, 1fr);
}

#svb-root .svb-menu__saved-tree-delete {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: var(--svb-radius, 5px);
  color: color-mix(in srgb, #ff6b6b 72%, var(--svb-text));
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
}

#svb-root .svb-menu__saved-tree-delete:hover {
  background: color-mix(in srgb, #ff6b6b 18%, transparent);
}

#svb-root .svb-menu__separator {
  height: 1px;
  margin: 5px 6px;
  background: color-mix(in srgb, var(--svb-text) 12%, transparent);
}

#svb-root .svb-menu__submenu {
  position: absolute;
  top: -5px;
  left: calc(100% - 4px);
  display: none;
  min-width: 230px;
  padding: 5px;
  border: 1px solid var(--svb-border, rgba(255, 255, 255, 0.12));
  border-radius: calc(var(--svb-radius, 5px) + 3px);
  color: var(--svb-text, #d8d8d8);
  background: var(--colorBg, #202327) !important;
  backdrop-filter: none !important;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.24);
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity 0.1s ease-out, transform 0.1s ease-out;
  overscroll-behavior: contain;
}

#svb-root .svb-menu__item.has-submenu:hover > .svb-menu__submenu {
  display: block;
  opacity: 1;
  transform: translateX(0);
}

#svb-root .svb-menu.is-right-side .svb-menu__submenu {
  left: auto;
  right: calc(100% - 4px);
  transform: translateX(4px);
}

#svb-root .svb-menu.is-right-side .svb-menu__item.has-submenu:hover > .svb-menu__submenu {
  transform: translateX(0);
}

#svb-root .svb-menu__item.has-submenu.is-submenu-up > .svb-menu__submenu {
  top: auto;
  bottom: -5px;
}

#svb-root .svb-menu__empty {
  padding: 7px 8px;
  color: var(--svb-text-muted);
}

/* Settings View */
#svb-root .svb-header__left {
  grid-column: 1;
  grid-row: 1;
  display: flex;
  align-items: center;
  gap: 4px;
}

#svb-root .svb-main-view {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

#svb-root .svb-settings-view {
  display: none;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  background: var(--svb-bg);
}

#svb-root .svb-settings-header {
  padding: 8px 10px;
  border-bottom: 1px solid var(--svb-border);
}

#svb-root .svb-settings-back {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 0;
  border: 0;
  background: transparent;
  color: var(--svb-accent);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
}

#svb-root .svb-settings-back .svb-menu__icon {
  transform: rotate(180deg);
  width: 12px;
  height: 12px;
}

#svb-root .svb-settings-title {
  margin: 6px 0 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--svb-text-strong);
}

#svb-root .svb-settings-content {
  padding: 8px 10px;
  overflow-y: auto;
  overflow-x: hidden;
}

#svb-root .svb-settings-group {
  margin-bottom: 12px;
}

#svb-root .svb-settings-label {
  display: block;
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--svb-text-strong);
}

#svb-root .svb-settings-select {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  min-height: 28px;
  border: 1px solid var(--svb-border);
  border-radius: var(--svb-radius);
  background: var(--svb-panel);
  color: var(--svb-text);
  color-scheme: dark;
  font: inherit;
  font-size: 12px;
  outline: none;
  cursor: pointer;
  transition: border-color var(--svb-d-fast) ease, background var(--svb-d-fast) ease;
}

#svb-root .svb-settings-select:hover {
  background: var(--svb-panel-hover);
}

#svb-root .svb-settings-select:focus {
  border-color: var(--svb-accent);
}

#svb-root .svb-settings-select option {
  background: var(--svb-bg);
  color: var(--svb-text);
}

#svb-root .svb-settings-section-divider {
  margin: 16px 0 12px;
  height: 1px;
  background: var(--svb-border);
}

#svb-root .svb-settings-title-sub {
  font-size: 13px;
  font-weight: 600;
  color: var(--svb-accent);
  margin-bottom: 10px;
}

#svb-root .svb-settings-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

#svb-root .svb-settings-toggle-row .svb-settings-title-sub {
  margin-bottom: 0;
}

#svb-root .svb-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  flex: none;
}

#svb-root .svb-toggle input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
}

#svb-root .svb-toggle__track {
  position: relative;
  width: 34px;
  height: 18px;
  border-radius: 999px;
  background: var(--svb-panel);
  border: 1px solid var(--svb-border);
  transition: background var(--svb-d-fast) ease, border-color var(--svb-d-fast) ease;
}

#svb-root .svb-toggle__track::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--svb-text-muted);
  transition: transform var(--svb-d-fast) ease, background var(--svb-d-fast) ease;
}

#svb-root .svb-toggle input:checked + .svb-toggle__track {
  background: var(--svb-accent);
  border-color: var(--svb-accent);
}

#svb-root .svb-toggle input:checked + .svb-toggle__track::after {
  transform: translateX(16px);
  background: #ffffff;
}

#svb-root .svb-settings-status {
  min-height: 14px;
  margin-top: 4px;
  font-size: 11px;
  color: var(--svb-text-muted);
  line-height: 1.3;
  word-break: break-word;
}

#svb-root .svb-settings-status.is-loading {
  color: var(--svb-text-muted);
}

#svb-root .svb-settings-status.is-success {
  color: #10b981;
}

#svb-root .svb-settings-status.is-error {
  color: #ef4444;
}

#svb-root .svb-settings-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

#svb-root .svb-settings-label-row .svb-settings-label {
  margin-bottom: 0;
}

#svb-root .svb-settings-link,
#svb-root .svb-settings-link-btn {
  font-size: 11px;
  color: var(--svb-accent);
  text-decoration: none;
  background: transparent;
  border: 0;
  cursor: pointer;
  padding: 0;
  font-weight: 500;
}

#svb-root .svb-settings-link:hover,
#svb-root .svb-settings-link-btn:hover {
  text-decoration: underline;
}

#svb-root .svb-settings-input {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  min-height: 28px;
  min-width: 0;
  border: 1px solid var(--svb-border);
  border-radius: var(--svb-radius);
  background: var(--svb-panel);
  color: var(--svb-text);
  font: inherit;
  font-size: 12px;
  outline: none;
  transition: border-color var(--svb-d-fast) ease, background var(--svb-d-fast) ease;
}

#svb-root .svb-settings-input:focus {
  border-color: var(--svb-accent);
}

#svb-root .svb-settings-key-actions {
  display: flex;
  margin-top: 6px;
}

#svb-root .svb-settings-button-small {
  padding: 4px 10px;
  min-height: 26px;
  border: 1px solid var(--svb-border);
  border-radius: var(--svb-radius);
  background: var(--svb-panel);
  color: var(--svb-text);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  transition: background var(--svb-d-fast) ease, border-color var(--svb-d-fast) ease;
}

#svb-root .svb-settings-button-small:hover {
  background: var(--svb-panel-hover);
  border-color: var(--svb-accent);
}

@keyframes svb-sparkle-pulse {
  0% { transform: scale(1) rotate(0deg); opacity: 0.85; }
  50% { transform: scale(1.15) rotate(180deg); opacity: 1; filter: drop-shadow(0 0 4px var(--svb-accent)); }
  100% { transform: scale(1) rotate(360deg); opacity: 0.85; }
}

@keyframes svb-spinner-rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

#svb-root .svb-icon-button[data-role="ai-group-tabs"] .svb-sparkles-icon {
  width: 14px;
  height: 14px;
  display: block;
}

#svb-root .svb-icon-button[data-role="ai-group-tabs"] .svb-ai-spinner-icon {
  width: 14px;
  height: 14px;
  display: block;
  animation: svb-spinner-rotate 0.75s linear infinite;
  color: var(--svb-accent);
}

#svb-root .svb-icon-button[data-role="ai-group-tabs"].is-loading {
  cursor: wait;
}

/* Toast Notifications */
#svb-root .svb-toast-host {
  position: absolute;
  top: 40px;
  left: 8px;
  right: 8px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}

#svb-root .svb-toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 8px 12px;
  border-radius: var(--svb-radius);
  font-size: 11.5px;
  line-height: 1.35;
  font-weight: 500;
  color: var(--svb-text);
  background: var(--svb-panel, #2d3136);
  border: 1px solid var(--svb-border);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(10px);
  animation: svb-toast-in 0.22s var(--svb-ease-out) forwards;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

#svb-root .svb-toast.is-hiding {
  opacity: 0;
  transform: translateY(-8px);
}

#svb-root .svb-toast--success {
  border-color: rgba(52, 199, 89, 0.4);
  background: linear-gradient(135deg, rgba(52, 199, 89, 0.18), var(--svb-panel, #2d3136));
}

#svb-root .svb-toast--warning {
  border-color: rgba(255, 159, 10, 0.4);
  background: linear-gradient(135deg, rgba(255, 159, 10, 0.18), var(--svb-panel, #2d3136));
}

#svb-root .svb-toast--error {
  border-color: rgba(255, 69, 58, 0.4);
  background: linear-gradient(135deg, rgba(255, 69, 58, 0.18), var(--svb-panel, #2d3136));
}

#svb-root .svb-toast--info {
  border-color: rgba(71, 207, 255, 0.4);
  background: linear-gradient(135deg, rgba(71, 207, 255, 0.18), var(--svb-panel, #2d3136));
}

#svb-root .svb-toast__message {
  flex: 1;
  word-break: break-word;
}

#svb-root .svb-toast__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  margin-left: 4px;
  background: transparent;
  border: none;
  border-radius: 4px;
  color: var(--svb-text-muted);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
  transition: color var(--svb-d-fast) ease, background var(--svb-d-fast) ease;
}

#svb-root .svb-toast__close:hover {
  color: var(--svb-text-strong);
  background: var(--svb-panel-hover);
}

@keyframes svb-toast-in {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

#svb-root .svb-settings-options {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

#svb-root .svb-settings-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  min-height: 26px;
  border: 1px solid var(--svb-border);
  border-radius: var(--svb-radius);
  background: var(--svb-panel);
  cursor: pointer;
  transition: background var(--svb-d-fast) ease;
}

#svb-root .svb-settings-option:hover {
  background: var(--svb-panel-hover);
}

#svb-root .svb-settings-option input {
  margin: 0;
  cursor: pointer;
}

#svb-root .svb-settings-option span {
  font-size: 12px;
  color: var(--svb-text);
}

#svb-root .svb-workspaces {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 6px 2px;
}

#svb-root.svb-shell.svb-autohide-icons .svb-workspaces {
  box-sizing: border-box;
  width: calc(var(--svb-rendered-width, 300px) - 1px);
  flex-shrink: 0;
}

#svb-root.svb-shell.svb-autohide-icons.is-unified .svb-workspaces {
  width: calc(var(--svb-rendered-width, 300px) - 2px);
}

#svb-root.svb-shell.svb-autohide-icons .svb-workspace {
  translate: 0 0;
  opacity: 1;
  visibility: visible;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear 0s,
    color var(--svb-d-fast) ease,
    background var(--svb-d-fast) ease;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspace:not(.is-active),
#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspace--add {
  opacity: 0 !important;
  pointer-events: none !important;
  visibility: hidden !important;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear var(--svb-d-fast);
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspace.is-active {
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
  translate: var(--svb-strip-offset, 0px) 0;
  transition:
    translate var(--svb-d-norm) var(--svb-ease-out),
    opacity var(--svb-d-fast) ease,
    visibility 0s linear 0s;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspaces__icons {
  --svb-ws-fade-start: 0px !important;
  --svb-ws-fade-end: 0px !important;
  -webkit-mask-image: none !important;
  mask-image: none !important;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspaces__title {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity var(--svb-d-swift) ease 0ms;
}

#svb-root.svb-shell.svb-autohide-icons:not(.is-revealed) .svb-workspace__input {
  opacity: 0 !important;
  pointer-events: none !important;
}

#svb-root .svb-workspaces__row {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

#svb-root .svb-workspaces__icons {
  display: flex;
  flex: 1 1 auto;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  position: relative;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  --svb-ws-fade-start: 0px;
  --svb-ws-fade-end: 0px;
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--svb-ws-fade-start), #000 calc(100% - var(--svb-ws-fade-end)), transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, #000 var(--svb-ws-fade-start), #000 calc(100% - var(--svb-ws-fade-end)), transparent 100%);
}

#svb-root .svb-workspaces__icons::-webkit-scrollbar {
  display: none;
}

#svb-root .svb-workspaces__icons.has-overflow-start {
  --svb-ws-fade-start: 18px;
}

#svb-root .svb-workspaces__icons.has-overflow-end {
  --svb-ws-fade-end: 18px;
}

#svb-root .svb-workspace {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 7px;
  color: var(--svb-text-muted);
  background: transparent;
  cursor: pointer;
  font: inherit;
}

#svb-root .svb-workspace:hover {
  color: var(--svb-text);
  background: color-mix(in srgb, var(--svb-text) 10%, transparent);
}

#svb-root .svb-workspace.is-active {
  color: var(--svb-text-strong);
  border-color: color-mix(in srgb, var(--svb-accent) 60%, transparent);
  background: var(--svb-accent-soft);
}

#svb-root .svb-workspace__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  line-height: 1;
}

#svb-root .svb-workspace__icon svg {
  width: 16px;
  height: 16px;
}

#svb-root .svb-workspace__icon--text {
  font-size: 15px;
}

#svb-root .svb-workspace--add {
  border-style: dashed;
  border-color: var(--svb-border);
}

#svb-root .svb-workspaces__title {
  min-height: 18px;
  padding: 0 2px;
  overflow: hidden;
  color: var(--svb-text-strong);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
  text-overflow: ellipsis;
  opacity: 1;
  transition: opacity var(--svb-d-fast) ease 40ms;
}

#svb-root .svb-workspaces__title.is-preview {
  color: var(--svb-text-muted);
  font-weight: 500;
}

#svb-root .svb-workspace__input {
  width: 100%;
  min-width: 0;
  min-height: 26px;
  padding: 0 10px;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--svb-accent) 72%, transparent);
  border-radius: 999px;
  outline: none;
  color: var(--svb-text-strong);
  background: color-mix(in srgb, var(--svb-accent) 12%, var(--svb-panel));
  font: inherit;
  font-size: 12px;
}
`

module.exports = { STYLE_TEXT }

    },
    "bootstrap/mount-root.js": function(require, module, exports) {
const { STYLE_TEXT } = require('../ui/styles.js')

function ensureStyleTag() {
  let style = document.getElementById('svb-styles')
  if (style) return style

  style = document.createElement('style')
  style.id = 'svb-styles'
  style.textContent = STYLE_TEXT
  document.head.appendChild(style)
  return style
}

function shouldMountInCurrentWindow(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || typeof doc.querySelector !== 'function') return false
  const browser = doc.querySelector('#browser')
  if (!browser || !browser.classList) return false
  if (browser.classList.contains('popup')) return false
  return true
}

function mountRoot(id) {
  ensureStyleTag()

  const host = document.querySelector('#browser > #main > .inner')
    || document.querySelector('#main > .inner')
    || document.querySelector('.inner.active')
    || document.querySelector('#main')

  if (!host) {
    return null
  }

  host.classList.add('svb-layout-host')

  let root = document.getElementById(id)
  if (!root) {
    root = document.createElement('aside')
    root.id = id
    root.className = 'svb-shell'
    const panels = typeof host.querySelector === 'function' ? host.querySelector('#panels-container') : null
    if (panels && panels.nextSibling && typeof host.insertBefore === 'function') {
      host.insertBefore(root, panels.nextSibling)
    } else if (panels && typeof host.appendChild === 'function') {
      host.appendChild(root)
    } else if (typeof host.prepend === 'function') {
      host.prepend(root)
    } else {
      host.appendChild(root)
    }
  }

  let trigger = document.getElementById(`${id}-trigger`)
  if (!trigger) {
    trigger = document.createElement('div')
    trigger.id = `${id}-trigger`
    trigger.className = 'svb-edge-trigger'
    document.body.appendChild(trigger)
  }

  let dragShield = document.getElementById(`${id}-drag-shield`)
  if (!dragShield) {
    dragShield = document.createElement('div')
    dragShield.id = `${id}-drag-shield`
    dragShield.className = 'svb-drag-shield'
    host.appendChild(dragShield)
  }

  return { root, host, trigger, dragShield }
}

module.exports = { mountRoot, shouldMountInCurrentWindow }

    },
    "store/settings-store.js": function(require, module, exports) {
const SETTINGS_KEY = 'svb-settings'
const DEFAULT_SETTINGS = {
  childPosition: 'bottom',
  treeLineStyle: 'classic',
  activateAfterClose: 'above',
  adaptiveActivation: true,
  doubleClickAction: 'rename',
  panelPosition: 'left',
  autoCloseTabsDays: 0,
  newTabPlacement: 'bottom',
  autoHideMode: 'full',
  aiGroupingEnabled: false,
  aiProvider: 'gemini',
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
  geminiAvailableModels: [],
  coarenaApiKey: '',
  coarenaModel: 'claude-haiku-5-5',
  coarenaAvailableModels: [],
  openrouterApiKey: '',
  openrouterModel: 'openrouter/free',
  openrouterAvailableModels: [],
  geminiFolderLanguage: 'uk',
}

function createSettingsStore() {
  let currentSettings = { ...DEFAULT_SETTINGS }
  const listeners = new Set()
  let initialized = false

  function getChromeStorageArea() {
    const storage = typeof chrome !== 'undefined' && chrome.storage
    if (!storage) return null
    return storage.local || null
  }

  function storageGet(area, key) {
    return new Promise(resolve => {
      try {
        area.get(key, result => {
          const runtimeError = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.lastError
          if (runtimeError) {
            resolve(undefined)
            return
          }
          resolve(result ? result[key] : undefined)
        })
      } catch (_error) {
        resolve(undefined)
      }
    })
  }

  function storageSet(area, payload) {
    return new Promise(resolve => {
      try {
        area.set(payload, () => resolve())
      } catch (_error) {
        resolve()
      }
    })
  }

  async function load() {
    const area = getChromeStorageArea()
    if (!area) {
      // Fallback to localStorage if chrome.storage is not available
      try {
        const saved = localStorage.getItem(SETTINGS_KEY)
        if (saved) {
          currentSettings = { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
        }
      } catch (e) {}
      return
    }

    try {
      const saved = await storageGet(area, SETTINGS_KEY)
      if (saved) {
        currentSettings = { ...DEFAULT_SETTINGS, ...saved }
      } else {
        // Migration from localStorage
        const legacy = localStorage.getItem(SETTINGS_KEY)
        if (legacy) {
          currentSettings = { ...DEFAULT_SETTINGS, ...JSON.parse(legacy) }
          await storageSet(area, { [SETTINGS_KEY]: currentSettings })
        }
      }
    } catch (e) {
      console.warn('[svb] failed to load settings from chrome storage', e)
    }
  }

  async function save() {
    const area = getChromeStorageArea()
    if (!area) {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(currentSettings))
      } catch (e) {}
      return
    }

    try {
      await storageSet(area, { [SETTINGS_KEY]: currentSettings })
    } catch (e) {
      console.warn('[svb] failed to save settings to chrome storage', e)
    }
  }

  return {
    async init() {
      if (initialized) return
      await load()
      initialized = true
    },
    get(key) {
      return currentSettings[key]
    },
    getAll() {
      return { ...currentSettings }
    },
    set(key, value) {
      if (currentSettings[key] === value) return
      currentSettings[key] = value
      void save()
      listeners.forEach(l => l(currentSettings))
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

// Global instance
const settingsStore = createSettingsStore()

module.exports = { settingsStore, createSettingsStore, DEFAULT_SETTINGS }

    },
    "store/tree-store.js": function(require, module, exports) {
function normalizeTabId(value) {
  if (value == null || value === '') return null
  const tabId = Number(value)
  return Number.isFinite(tabId) ? tabId : null
}

function normalizeUniqueIds(values) {
  const seen = new Set()
  const result = []

  for (const value of Array.isArray(values) ? values : []) {
    const tabId = normalizeTabId(value)
    if (tabId == null || seen.has(tabId)) continue
    seen.add(tabId)
    result.push(tabId)
  }

  return result
}

function createNode(value) {
  const parentId = normalizeTabId(value && value.parentId)
  const childIds = normalizeUniqueIds(value && (value.childIds || value.children))
    .filter(childId => childId !== parentId)

  return {
    parentId,
    childIds,
    collapsed: !!(value && value.collapsed),
  }
}

function cloneTreeState(treeState) {
  const nodesById = {}
  for (const [tabId, node] of Object.entries((treeState && treeState.nodesById) || {})) {
    const normalizedTabId = normalizeTabId(tabId)
    if (normalizedTabId == null) continue
    nodesById[normalizedTabId] = createNode(node)
  }

  const explicitRootIds = normalizeUniqueIds(treeState && treeState.rootIds)
  const derivedRootIds = []

  for (const tabId of explicitRootIds) {
    if (nodesById[tabId]) derivedRootIds.push(tabId)
  }

  for (const [tabId, node] of Object.entries(nodesById)) {
    if (node.parentId == null && !derivedRootIds.includes(Number(tabId))) {
      derivedRootIds.push(Number(tabId))
    }
  }

  return {
    contextKey: treeState && treeState.contextKey ? treeState.contextKey : null,
    rootIds: derivedRootIds,
    nodesById,
  }
}

function createTreeStore() {
  let state = cloneTreeState(null)

  function getNode(tabId) {
    return state.nodesById[tabId] || null
  }

  function hasNode(tabId) {
    return !!getNode(tabId)
  }

  function setNode(tabId, node) {
    state.nodesById[tabId] = node
  }

  function deleteNode(tabId) {
    delete state.nodesById[tabId]
  }

  function removeRootId(tabId) {
    const previousLength = state.rootIds.length
    state.rootIds = state.rootIds.filter(rootId => rootId !== tabId)
    return state.rootIds.length !== previousLength
  }

  function insertRootId(tabId, index) {
    removeRootId(tabId)

    if (typeof index === 'number' && index >= 0 && index < state.rootIds.length) {
      state.rootIds.splice(index, 0, tabId)
    } else {
      state.rootIds.push(tabId)
    }
  }

  function removeFromParent(tabId) {
    const node = getNode(tabId)
    if (!node) return false

    if (node.parentId == null) {
      return removeRootId(tabId)
    }

    const parent = getNode(node.parentId)
    if (!parent) {
      node.parentId = null
      return false
    }

    const previousLength = parent.childIds.length
    parent.childIds = parent.childIds.filter(childId => childId !== tabId)
    node.parentId = null
    return parent.childIds.length !== previousLength
  }

  function insertChild(parentId, tabId, index) {
    const parent = getNode(parentId)
    const node = getNode(tabId)
    if (!parent || !node) return false

    parent.childIds = parent.childIds.filter(childId => childId !== tabId)

    if (typeof index === 'number' && index >= 0 && index < parent.childIds.length) {
      parent.childIds.splice(index, 0, tabId)
    } else {
      parent.childIds.push(tabId)
    }

    node.parentId = parentId
    return true
  }

  function isDescendant(parentId, tabId) {
    const visited = new Set()
    let currentId = normalizeTabId(parentId)

    while (currentId != null && !visited.has(currentId)) {
      if (currentId === tabId) return true
      visited.add(currentId)
      const current = getNode(currentId)
      currentId = current ? current.parentId : null
    }

    return false
  }

  function moveChildrenToParentOrRoot(tabId, parentId, childIds, insertionIndex) {
    if (parentId == null) {
      let offset = 0
      for (const childId of childIds) {
        const child = getNode(childId)
        if (!child) continue
        child.parentId = null
        insertRootId(childId, insertionIndex + offset)
        offset += 1
      }
      return
    }

    const parent = getNode(parentId)
    if (!parent) {
      for (const childId of childIds) {
        const child = getNode(childId)
        if (child) {
          child.parentId = null
          state.rootIds.push(childId)
        }
      }
      return
    }

    let offset = 0
    for (const childId of childIds) {
      const child = getNode(childId)
      if (!child) continue
      child.parentId = parentId
      parent.childIds.splice(insertionIndex + offset, 0, childId)
      offset += 1
    }
  }

  return {
    getState() {
      return cloneTreeState(state)
    },

    load(contextKey, treeState) {
      state = cloneTreeState({
        contextKey,
        rootIds: treeState && treeState.rootIds,
        nodesById: treeState && treeState.nodesById,
      })
    },

    reset(contextKey) {
      state = cloneTreeState({ contextKey, rootIds: [], nodesById: {} })
    },

    exportState() {
      return cloneTreeState(state)
    },

    getParentId(tabId) {
      const normalizedTabId = normalizeTabId(tabId)
      const node = normalizedTabId != null ? getNode(normalizedTabId) : null
      return node ? node.parentId : null
    },

    hasTab(tabId) {
      return hasNode(tabId)
    },

    ensureTab(tabId) {
      const normalizedTabId = normalizeTabId(tabId)
      if (normalizedTabId == null) return false
      if (hasNode(normalizedTabId)) return false
      setNode(normalizedTabId, createNode(null))
      state.rootIds.push(normalizedTabId)
      return true
    },

    removeTab(tabId) {
      const normalizedTabId = normalizeTabId(tabId)
      const node = normalizedTabId != null ? getNode(normalizedTabId) : null
      if (!node) return false

      const parentId = node.parentId
      const childIds = node.childIds.slice()

      let insertionIndex = 0
      if (parentId == null) {
        insertionIndex = state.rootIds.indexOf(normalizedTabId)
      } else {
        const parent = getNode(parentId)
        insertionIndex = parent ? parent.childIds.indexOf(normalizedTabId) : 0
      }
      if (insertionIndex < 0) insertionIndex = 0

      removeFromParent(normalizedTabId)
      moveChildrenToParentOrRoot(normalizedTabId, parentId, childIds, insertionIndex)

      deleteNode(normalizedTabId)
      return true
    },

    attachTab(tabId, parentId, index) {
      const normalizedTabId = normalizeTabId(tabId)
      const normalizedParentId = normalizeTabId(parentId)
      if (normalizedTabId == null) return false

      this.ensureTab(normalizedTabId)
      if (normalizedParentId == null || normalizedParentId === normalizedTabId) {
        return this.moveRoot(normalizedTabId, index)
      }

      this.ensureTab(normalizedParentId)
      if (isDescendant(normalizedParentId, normalizedTabId)) {
        return false
      }

      let insertionIndex = index
      const node = getNode(normalizedTabId)
      const parent = getNode(normalizedParentId)
      if (
        node
        && parent
        && node.parentId === normalizedParentId
        && typeof insertionIndex === 'number'
      ) {
        const previousIndex = parent.childIds.indexOf(normalizedTabId)
        if (previousIndex >= 0 && previousIndex < insertionIndex) {
          insertionIndex -= 1
        }
      }

      removeFromParent(normalizedTabId)
      return insertChild(normalizedParentId, normalizedTabId, insertionIndex)
    },

    attachBefore(tabId, targetId) {
      const normalizedTabId = normalizeTabId(tabId)
      const normalizedTargetId = normalizeTabId(targetId)
      if (normalizedTabId == null || normalizedTargetId == null || normalizedTabId === normalizedTargetId) return false

      const targetNode = getNode(normalizedTargetId)
      if (!targetNode) return false

      if (targetNode.parentId == null) {
        return this.moveRoot(normalizedTabId, state.rootIds.indexOf(normalizedTargetId))
      }

      const parent = getNode(targetNode.parentId)
      if (!parent) return false
      return this.attachTab(normalizedTabId, targetNode.parentId, parent.childIds.indexOf(normalizedTargetId))
    },

    attachAfter(tabId, targetId) {
      const normalizedTabId = normalizeTabId(tabId)
      const normalizedTargetId = normalizeTabId(targetId)
      if (normalizedTabId == null || normalizedTargetId == null || normalizedTabId === normalizedTargetId) return false

      const targetNode = getNode(normalizedTargetId)
      if (!targetNode) return false

      if (targetNode.parentId == null) {
        const targetIndex = state.rootIds.indexOf(normalizedTargetId)
        return this.moveRoot(normalizedTabId, targetIndex === -1 ? undefined : targetIndex + 1)
      }

      const parent = getNode(targetNode.parentId)
      if (!parent) return false
      const targetIndex = parent.childIds.indexOf(normalizedTargetId)
      return this.attachTab(normalizedTabId, targetNode.parentId, targetIndex === -1 ? undefined : targetIndex + 1)
    },

    detachTab(tabId) {
      const normalizedTabId = normalizeTabId(tabId)
      if (normalizedTabId == null) return false
      this.ensureTab(normalizedTabId)

      const node = getNode(normalizedTabId)
      if (!node || node.parentId == null) {
        if (!state.rootIds.includes(normalizedTabId)) {
          state.rootIds.push(normalizedTabId)
          return true
        }
        return false
      }

      removeFromParent(normalizedTabId)
      node.parentId = null
      state.rootIds.push(normalizedTabId)
      return true
    },

    moveRoot(tabId, index) {
      const normalizedTabId = normalizeTabId(tabId)
      if (normalizedTabId == null) return false
      this.ensureTab(normalizedTabId)
      let insertionIndex = index
      const node = getNode(normalizedTabId)
      if (node && node.parentId == null && typeof insertionIndex === 'number') {
        const previousIndex = state.rootIds.indexOf(normalizedTabId)
        if (previousIndex >= 0 && previousIndex < insertionIndex) {
          insertionIndex -= 1
        }
      }
      removeFromParent(normalizedTabId)
      const movedNode = getNode(normalizedTabId)
      if (movedNode) movedNode.parentId = null
      insertRootId(normalizedTabId, insertionIndex)
      return true
    },

    setCollapsed(tabId, collapsed) {
      const normalizedTabId = normalizeTabId(tabId)
      const node = normalizedTabId != null ? getNode(normalizedTabId) : null
      if (!node) return false
      const nextValue = !!collapsed
      if (node.collapsed === nextValue) return false
      node.collapsed = nextValue
      return true
    },

    toggleCollapsed(tabId) {
      const normalizedTabId = normalizeTabId(tabId)
      const node = normalizedTabId != null ? getNode(normalizedTabId) : null
      if (!node) return false
      node.collapsed = !node.collapsed
      return true
    },

    collapseAll() {
      let dirty = false

      for (const node of Object.values(state.nodesById)) {
        if (!node || !Array.isArray(node.childIds) || node.childIds.length === 0) continue
        if (node.collapsed) continue
        node.collapsed = true
        dirty = true
      }

      return dirty
    },

    expandAncestors(tabId) {
      let currentId = normalizeTabId(tabId)
      let dirty = false
      const visited = new Set()

      while (currentId != null && !visited.has(currentId)) {
        visited.add(currentId)
        const node = getNode(currentId)
        if (!node) break
        currentId = node.parentId
        if (currentId == null) break
        const parent = getNode(currentId)
        if (parent && parent.collapsed) {
          parent.collapsed = false
          dirty = true
        }
      }

      return dirty
    },

    replaceTabId(oldId, newId) {
      const normalizedOld = normalizeTabId(oldId)
      const normalizedNew = normalizeTabId(newId)
      if (normalizedOld == null || normalizedNew == null || normalizedOld === normalizedNew) return false

      const node = getNode(normalizedOld)
      if (!node) return false

      state.nodesById[normalizedNew] = node
      delete state.nodesById[normalizedOld]

      if (node.parentId != null) {
        const parent = getNode(node.parentId)
        if (parent) {
          const index = parent.childIds.indexOf(normalizedOld)
          if (index !== -1) {
            parent.childIds[index] = normalizedNew
          }
        }
      } else {
        const index = state.rootIds.indexOf(normalizedOld)
        if (index !== -1) {
          state.rootIds[index] = normalizedNew
        }
      }

      for (const childId of node.childIds) {
        const child = getNode(childId)
        if (child && child.parentId === normalizedOld) {
          child.parentId = normalizedNew
        }
      }

      return true
    },

    repair(validTabIds) {
      const validSet = new Set(normalizeUniqueIds(validTabIds))
      let dirty = false

      for (const tabId of Object.keys(state.nodesById)) {
        const normalizedTabId = normalizeTabId(tabId)
        if (normalizedTabId == null || !validSet.has(normalizedTabId)) {
          if (normalizedTabId != null && this.removeTab(normalizedTabId)) {
            dirty = true
          } else {
            deleteNode(tabId)
            dirty = true
          }
        }
      }

      state.rootIds = state.rootIds.filter(rootId => validSet.has(rootId) && !!getNode(rootId))

      for (const [tabId, node] of Object.entries(state.nodesById)) {
        const normalizedTabId = normalizeTabId(tabId)
        if (normalizedTabId == null) continue

        const previousChildrenLength = node.childIds.length
        node.childIds = node.childIds.filter(childId => childId != null && validSet.has(childId) && childId !== normalizedTabId)
        if (node.childIds.length !== previousChildrenLength) dirty = true

        if (node.parentId != null && (!validSet.has(node.parentId) || !getNode(node.parentId))) {
          node.parentId = null
          dirty = true
        }
      }

      for (const [tabId, node] of Object.entries(state.nodesById)) {
        const normalizedTabId = normalizeTabId(tabId)
        if (normalizedTabId == null) continue

        if (node.parentId == null) {
          if (!state.rootIds.includes(normalizedTabId)) {
            state.rootIds.push(normalizedTabId)
            dirty = true
          }
          continue
        }

        const parent = getNode(node.parentId)
        if (!parent) {
          node.parentId = null
          if (!state.rootIds.includes(normalizedTabId)) state.rootIds.push(normalizedTabId)
          dirty = true
          continue
        }

        if (!parent.childIds.includes(normalizedTabId)) {
          parent.childIds.push(normalizedTabId)
          dirty = true
        }
        removeRootId(normalizedTabId)
      }

      for (const [tabId, node] of Object.entries(state.nodesById)) {
        const normalizedTabId = normalizeTabId(tabId)
        if (normalizedTabId == null) continue
        if (!isDescendant(node.parentId, normalizedTabId)) continue
        node.parentId = null
        if (!state.rootIds.includes(normalizedTabId)) state.rootIds.push(normalizedTabId)
        dirty = true
      }

      state.rootIds = normalizeUniqueIds(state.rootIds).filter(rootId => {
        const node = getNode(rootId)
        return !!node && node.parentId == null
      })

      return dirty
    },
  }
}

module.exports = { createTreeStore }

    },
    "store/tree-persistence.js": function(require, module, exports) {
const TREE_NAMESPACE_KEY = 'svbTree'
const TREE_VERSION = 1

const BACKUP_KEY = 'svbTreeBackup'

function readBackup() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(BACKUP_KEY)
      if (raw) return JSON.parse(raw)
    }
  } catch (e) {
    console.warn('Failed to read svbTreeBackup', e)
  }
  return {}
}

function writeBackup(backupObj) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(BACKUP_KEY, JSON.stringify(backupObj))
    }
  } catch (e) {
    console.warn('Failed to write svbTreeBackup', e)
  }
}

const treeMetadataCache = new Map()

function updateMetadataCache(tabId, record) {
  if (!record || !record.nodeId) return
  treeMetadataCache.set(tabId, { ...record })
}

function migrateMetadataCache(removedTabId, addedTabId) {
  const entry = treeMetadataCache.get(removedTabId)
  if (entry) {
    treeMetadataCache.set(addedTabId, entry)
    treeMetadataCache.delete(removedTabId)
  }
}

function getCachedMetadata(tabId) {
  return treeMetadataCache.get(tabId) || null
}

function getCachedNodeId(tabId, existingNodeId) {
  if (existingNodeId) {
    const entry = treeMetadataCache.get(tabId) || {}
    entry.nodeId = existingNodeId
    treeMetadataCache.set(tabId, entry)
    return existingNodeId
  }
  const cached = getCachedMetadata(tabId)
  if (cached && cached.nodeId) {
    return cached.nodeId
  }
  const newNodeId = `svb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
  const entry = treeMetadataCache.get(tabId) || {}
  entry.nodeId = newNodeId
  treeMetadataCache.set(tabId, entry)
  return newNodeId
}

function cloneTreeState(treeState) {
  const next = { rootIds: [], nodesById: {} }
  const nodesById = treeState && treeState.nodesById
  for (const [tabId, node] of Object.entries(nodesById || {})) {
    next.nodesById[tabId] = {
      parentId: node && node.parentId != null ? Number(node.parentId) : null,
      childIds: Array.isArray(node && (node.childIds || node.children))
        ? (node.childIds || node.children).map(Number).filter(Number.isFinite)
        : [],
      collapsed: !!(node && node.collapsed),
    }
  }
  next.rootIds = Array.isArray(treeState && treeState.rootIds)
    ? treeState.rootIds.map(Number).filter(Number.isFinite)
    : Object.entries(next.nodesById)
      .filter(([, node]) => node.parentId == null)
      .map(([tabId]) => Number(tabId))
  return next
}

function safeParseVivExtData(value) {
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

function cloneVivExtData(value) {
  const parsed = safeParseVivExtData(value)
  return parsed ? JSON.parse(JSON.stringify(parsed)) : {}
}

function normalizeOrder(value) {
  const order = Number(value)
  return Number.isFinite(order) ? order : 0
}

function getTreeRecord(tab, contextKey) {
  const vivExtData = safeParseVivExtData(tab && tab.vivExtData)
  const record = vivExtData && vivExtData[TREE_NAMESPACE_KEY] && typeof vivExtData[TREE_NAMESPACE_KEY] === 'object'
    ? vivExtData[TREE_NAMESPACE_KEY]
    : null

  if (!record || typeof record.nodeId !== 'string' || !record.nodeId) {
    // If we have no record, try the session cache or backup as a fallback.
    // This handles cases where Vivaldi loses vivExtData during long hibernation
    // or tab wake-up.
    if (tab && tab.id) {
      const cached = getCachedMetadata(tab.id)
      if (cached) return cached

      const backup = readBackup()
      if (backup[tab.id]) {
        const restored = backup[tab.id]
        restored.pendingRestore = true
        return restored
      }
    }
    return null
  }

  const result = {
    version: Number(record.version) || TREE_VERSION,
    contextKey: typeof record.contextKey === 'string' ? record.contextKey : null,
    nodeId: record.nodeId,
    parentNodeId: typeof record.parentNodeId === 'string' && record.parentNodeId ? record.parentNodeId : null,
    collapsed: !!record.collapsed,
    order: normalizeOrder(record.order),
    createdAt: Number(record.createdAt) || Date.now(),
  }

  // Update cache with the latest valid data
  updateMetadataCache(tab.id, result)

  return result
}

function assignTreeOrders(treeState, tabs) {
  const safeTreeState = cloneTreeState(treeState)
  const tabsById = new Map((Array.isArray(tabs) ? tabs : []).map(tab => [tab.id, tab]))
  const ordersByTabId = new Map()
  const rootIds = safeTreeState.rootIds.filter(rootId => tabsById.has(rootId))

  function walk(tabId, siblingIndex) {
    if (!tabsById.has(tabId)) return
    ordersByTabId.set(tabId, siblingIndex)
    const node = safeTreeState.nodesById[tabId]
    const childIds = Array.isArray(node && node.childIds) ? node.childIds : []
    let childIndex = 0
    for (const childId of childIds) {
      if (!tabsById.has(childId)) continue
      walk(childId, childIndex)
      childIndex += 1
    }
  }

  let rootIndex = 0
  for (const rootId of rootIds) {
    walk(rootId, rootIndex)
    rootIndex += 1
  }

  return ordersByTabId
}

function buildVivExtDataPayloads(contextKey, treeState, tabs) {
  const safeTreeState = cloneTreeState(treeState)
  const tabsById = new Map((Array.isArray(tabs) ? tabs : []).map(tab => [tab.id, tab]))
  const ordersByTabId = assignTreeOrders(safeTreeState, tabs)
  const nodeIdByTabId = new Map()
  const tabIdByNodeId = new Map()

  for (const tab of tabsById.values()) {
    const record = getTreeRecord(tab, contextKey)
    const nodeId = getCachedNodeId(tab.id, record && record.nodeId)
    if (!tabIdByNodeId.has(nodeId)) {
      nodeIdByTabId.set(tab.id, nodeId)
      tabIdByNodeId.set(nodeId, tab.id)
      continue
    }

    const uniqueNodeId = getCachedNodeId(tab.id)
    nodeIdByTabId.set(tab.id, uniqueNodeId)
    tabIdByNodeId.set(uniqueNodeId, tab.id)
  }

  const payloads = []

  for (const tab of tabsById.values()) {
    const currentRecord = getTreeRecord(tab, contextKey)
    const node = safeTreeState.nodesById[tab.id] || { parentId: null, collapsed: false }
    const nextRecord = {
      version: TREE_VERSION,
      contextKey,
      nodeId: nodeIdByTabId.get(tab.id) || getCachedNodeId(tab.id),
      parentNodeId: node.parentId != null ? (nodeIdByTabId.get(node.parentId) || null) : null,
      collapsed: !!node.collapsed,
      order: ordersByTabId.get(tab.id) || 0,
      createdAt: currentRecord ? currentRecord.createdAt : Date.now(),
    }

    let changed = !currentRecord
      || currentRecord.contextKey !== nextRecord.contextKey
      || currentRecord.nodeId !== nextRecord.nodeId
      || currentRecord.parentNodeId !== nextRecord.parentNodeId
      || currentRecord.collapsed !== nextRecord.collapsed
      || currentRecord.order !== nextRecord.order
      || currentRecord.createdAt !== nextRecord.createdAt

    if (currentRecord && currentRecord.pendingRestore && tab.discarded) {
      changed = false
    }

    const nextVivExtData = cloneVivExtData(tab.vivExtData)
    nextVivExtData[TREE_NAMESPACE_KEY] = nextRecord

    // Ensure workspaceId is preserved from the reliable tab.workspaceId property
    if (typeof tab.workspaceId !== 'undefined' && tab.workspaceId != null) {
      nextVivExtData.workspaceId = tab.workspaceId
    }

    payloads.push({
      tabId: tab.id,
      changed,
      vivExtData: nextVivExtData,
    })
  }

  // Update LocalStorage Backup with the new tree state
  const backup = readBackup()
  for (const payload of payloads) {
    if (payload.vivExtData && payload.vivExtData[TREE_NAMESPACE_KEY]) {
      backup[payload.tabId] = payload.vivExtData[TREE_NAMESPACE_KEY]
    }
  }
  writeBackup(backup)

  return payloads
}

function getDetachedContextRecords(tabs, records) {
  const contextualTabs = Array.isArray(tabs) ? tabs : []
  if (contextualTabs.length === 0 || !Array.isArray(records) || records.length === 0) return []

  const contextKeys = new Set(records.map(({ record }) => record.contextKey).filter(Boolean))
  if (contextKeys.size !== 1) return []

  const nodeIds = new Set()
  for (const { record } of records) {
    if (!record.nodeId || nodeIds.has(record.nodeId)) return []
    nodeIds.add(record.nodeId)
  }

  return records
}

function restoreFromVivExtData(contextKey, tabs) {
  const baseState = { rootIds: [], nodesById: {} }
  const contextualTabs = Array.isArray(tabs) ? tabs : []
  const allRecords = []
  const tabIdByNodeId = new Map()

  for (const tab of contextualTabs) {
    const record = getTreeRecord(tab, contextKey)
    if (!record) continue
    allRecords.push({ tabId: tab.id, record })
  }

  const matchingRecords = allRecords.filter(({ record }) => record.contextKey === contextKey)
  const candidateRecords = matchingRecords.length > 0
    ? matchingRecords
    : getDetachedContextRecords(contextualTabs, allRecords)

  const records = []
  for (const { tabId, record } of candidateRecords) {
    if (tabIdByNodeId.has(record.nodeId)) continue
    tabIdByNodeId.set(record.nodeId, tabId)
    records.push({ tabId, record })
  }

  if (!records.length) return null

  for (const { tabId, record } of records) {
    baseState.nodesById[tabId] = {
      parentId: null,
      childIds: [],
      collapsed: !!record.collapsed,
    }
  }

  const childEntriesByParentId = new Map()
  const rootEntries = []

  for (const { tabId, record } of records) {
    const parentId = record.parentNodeId ? (tabIdByNodeId.get(record.parentNodeId) || null) : null
    if (parentId != null && baseState.nodesById[parentId]) {
      baseState.nodesById[tabId].parentId = parentId
      if (!childEntriesByParentId.has(parentId)) {
        childEntriesByParentId.set(parentId, [])
      }
      childEntriesByParentId.get(parentId).push({
        tabId,
        order: record.order,
        nativeIndex: normalizeOrder((contextualTabs.find(tab => tab.id === tabId) || {}).index),
      })
      continue
    }

    rootEntries.push({
      tabId,
      order: record.order,
      nativeIndex: normalizeOrder((contextualTabs.find(tab => tab.id === tabId) || {}).index),
    })
  }

  rootEntries.sort((left, right) => {
    const leftTab = contextualTabs.find(tab => tab.id === left.tabId)
    const rightTab = contextualTabs.find(tab => tab.id === right.tabId)
    const leftPinned = !!(leftTab && leftTab.vivExtData && leftTab.vivExtData.pinnedFolder)
    const rightPinned = !!(rightTab && rightTab.vivExtData && rightTab.vivExtData.pinnedFolder)
    if (leftPinned !== rightPinned) {
      return leftPinned ? -1 : 1
    }
    if (left.order !== right.order) return left.order - right.order
    return left.nativeIndex - right.nativeIndex
  })
  baseState.rootIds = rootEntries.map(entry => entry.tabId)

  for (const [parentId, entries] of childEntriesByParentId.entries()) {
    entries.sort((left, right) => {
      if (left.order !== right.order) return left.order - right.order
      return left.nativeIndex - right.nativeIndex
    })
    baseState.nodesById[parentId].childIds = entries.map(entry => entry.tabId)
  }

  for (const tab of contextualTabs) {
    if (baseState.nodesById[tab.id]) continue
    baseState.nodesById[tab.id] = {
      parentId: null,
      childIds: [],
      collapsed: false,
    }
    baseState.rootIds.push(tab.id)
  }

  return baseState
}

function createTreePersistence(api) {
  return {
    makeContextKey(tabState) {
      if (tabState && tabState.outsideWorkspace) return 'workspace:outside'
      if (tabState && tabState.activeWorkspaceId != null) return `workspace:${tabState.activeWorkspaceId}`
      if (tabState && tabState.windowId != null) return `window:${tabState.windowId}`
      return 'window:unknown'
    },

    async loadTree(contextKey, tabs) {
      const vivExtDataTree = restoreFromVivExtData(contextKey, tabs)
      if (vivExtDataTree) {
        return cloneTreeState(vivExtDataTree)
      }

      return cloneTreeState(null)
    },

    async saveTree(contextKey, treeState, tabs) {
      if (!contextKey) return
      const payloads = buildVivExtDataPayloads(contextKey, treeState, tabs)
      if (api && typeof api.updateVivExtData === 'function') {
        for (const payload of payloads) {
          if (!payload.changed) continue
          await api.updateVivExtData(payload.tabId, payload.vivExtData).catch(error => {
            console.error('[svb] cannot update vivExtData', error)
          })
        }
      }
    },

    async deleteTree() {
      // Tree metadata is stored per-tab in vivExtData; deleting a whole context is not needed yet.
    },
  }
}

module.exports = { createTreePersistence, migrateMetadataCache }

    },
    "store/tree-selectors.js": function(require, module, exports) {
function getAncestorIds(tabId, treeState) {
  const nodesById = treeState && treeState.nodesById ? treeState.nodesById : {}
  const ancestors = []
  const visited = new Set()
  let currentId = tabId

  while (currentId != null && !visited.has(currentId)) {
    visited.add(currentId)
    const node = nodesById[currentId]
    const parentId = node && node.parentId != null ? node.parentId : null
    if (parentId == null) break
    ancestors.push(parentId)
    currentId = parentId
  }

  return ancestors
}

function isDescendantOf(tabId, ancestorId, treeState) {
  return getAncestorIds(tabId, treeState).includes(ancestorId)
}

function getSubtreeIds(tabId, treeState) {
  const nodesById = treeState && treeState.nodesById ? treeState.nodesById : {}
  const result = []

  function walk(currentId) {
    result.push(currentId)
    const node = nodesById[currentId]
    const childIds = Array.isArray(node && (node.childIds || node.children)) ? (node.childIds || node.children) : []
    for (const childId of childIds) {
      walk(childId)
    }
  }

  walk(tabId)
  return result
}

function buildOrderedStructure(options) {
  const { tabs, treeState } = options || {}
  const items = Array.isArray(tabs) ? tabs : []
  const nodesById = treeState && treeState.nodesById ? treeState.nodesById : {}
  const preferredRootIds = Array.isArray(treeState && treeState.rootIds) ? treeState.rootIds : []
  const tabsById = new Map(items.map(tab => [tab.id, tab]))
  const childIdsByParent = new Map()
  const derivedRootIds = []

  for (const tab of items) {
    const node = nodesById[tab.id]
    const parentId = node && node.parentId != null && tabsById.has(node.parentId) ? node.parentId : null
    if (parentId == null) {
      derivedRootIds.push(tab.id)
      continue
    }

    if (!childIdsByParent.has(parentId)) {
      childIdsByParent.set(parentId, [])
    }
    childIdsByParent.get(parentId).push(tab.id)
  }

  const rootIds = []
  const knownRootIds = new Set()

  for (const rootId of preferredRootIds) {
    if (!derivedRootIds.includes(rootId) || knownRootIds.has(rootId)) continue
    rootIds.push(rootId)
    knownRootIds.add(rootId)
  }

  for (const rootId of derivedRootIds) {
    if (knownRootIds.has(rootId)) continue
    rootIds.push(rootId)
    knownRootIds.add(rootId)
  }

  for (const [parentId, childIds] of childIdsByParent.entries()) {
    const node = nodesById[parentId]
    const ordered = []
    const known = new Set()
    const preferredOrder = Array.isArray(node && (node.childIds || node.children)) ? (node.childIds || node.children) : []

    const preferredOrderMap = new Map()
    preferredOrder.forEach((id, index) => preferredOrderMap.set(id, index))

    for (const childId of preferredOrder) {
      if (childIds.includes(childId) && !known.has(childId)) {
        ordered.push(childId)
        known.add(childId)
      }
    }

    for (const childId of childIds) {
      if (!known.has(childId)) {
        ordered.push(childId)
        known.add(childId)
      }
    }

    ordered.sort((leftId, rightId) => {
      const leftIndex = preferredOrderMap.has(leftId) ? preferredOrderMap.get(leftId) : -1
      const rightIndex = preferredOrderMap.has(rightId) ? preferredOrderMap.get(rightId) : -1
      if (leftIndex !== -1 || rightIndex !== -1) {
        if (leftIndex === -1) return 1
        if (rightIndex === -1) return -1
        return leftIndex - rightIndex
      }

      const leftTab = tabsById.get(leftId)
      const rightTab = tabsById.get(rightId)
      return (leftTab ? leftTab.index : 0) - (rightTab ? rightTab.index : 0)
    })

    childIdsByParent.set(parentId, ordered)
  }

  const preferredRootMap = new Map()
  preferredRootIds.forEach((id, index) => preferredRootMap.set(id, index))

  rootIds.sort((leftId, rightId) => {
    const leftTab = tabsById.get(leftId)
    const rightTab = tabsById.get(rightId)
    const leftPinned = !!(leftTab && leftTab.vivExtData && leftTab.vivExtData.pinnedFolder)
    const rightPinned = !!(rightTab && rightTab.vivExtData && rightTab.vivExtData.pinnedFolder)
    if (leftPinned !== rightPinned) {
      return leftPinned ? -1 : 1
    }

    const leftPreferredIndex = preferredRootMap.has(leftId) ? preferredRootMap.get(leftId) : -1
    const rightPreferredIndex = preferredRootMap.has(rightId) ? preferredRootMap.get(rightId) : -1
    if (leftPreferredIndex !== -1 || rightPreferredIndex !== -1) {
      if (leftPreferredIndex === -1) return 1
      if (rightPreferredIndex === -1) return -1
      return leftPreferredIndex - rightPreferredIndex
    }

    return (leftTab ? leftTab.index : 0) - (rightTab ? rightTab.index : 0)
  })

  return {
    items,
    nodesById,
    tabsById,
    rootIds,
    childIdsByParent,
  }
}

function getFullTreeOrderIds(options) {
  const structure = buildOrderedStructure(options)
  const result = []

  function walk(tabId) {
    if (!structure.tabsById.has(tabId)) return
    result.push(tabId)
    const childIds = structure.childIdsByParent.get(tabId) || []
    for (const childId of childIds) {
      walk(childId)
    }
  }

  for (const rootId of structure.rootIds) {
    walk(rootId)
  }

  return result
}

function buildTreeView(options) {
  const structure = buildOrderedStructure(options)
  const { nodesById, tabsById, rootIds, childIdsByParent } = structure

  const visibleTabs = []
  let visibleIndex = 0

  function walk(tabId, depth, currentAncestors, isHidden) {
    const tab = tabsById.get(tabId)
    if (!tab) return { visibleBranchSize: 0, subtreeSize: 0 }
    const node = nodesById[tabId] || { collapsed: false }
    const childIds = childIdsByParent.get(tabId) || []
    const item = {
      id: tab.id,
      tab,
      depth,
      visibleIndex: isHidden ? -1 : visibleIndex,
      parentId: node.parentId != null ? node.parentId : null,
      hasChildren: childIds.length > 0,
      collapsed: !!node.collapsed,
      childCount: childIds.length,
      subtreeSize: 1,
      ancestorIds: currentAncestors,
      visibleBranchSize: 1,
    }

    if (!isHidden) {
      visibleTabs.push(item)
      visibleIndex += 1
    }

    const nextAncestors = [...currentAncestors, tab.id]
    const nextIsHidden = isHidden || !!node.collapsed
    let visibleBranchSize = 1
    let subtreeSize = 1

    for (const childId of childIds) {
      const childResult = walk(childId, depth + 1, nextAncestors, nextIsHidden)
      subtreeSize += childResult.subtreeSize
      if (!node.collapsed) {
        visibleBranchSize += childResult.visibleBranchSize
      }
    }

    item.subtreeSize = subtreeSize
    item.visibleBranchSize = visibleBranchSize
    return { visibleBranchSize, subtreeSize }
  }

  for (const rootId of rootIds) {
    walk(rootId, 0, [], false)
  }

  return {
    roots: rootIds.slice(),
    visibleTabs,
  }
}

function computeRoundedGuideMap(treeTabs, activeTabId) {
  const items = Array.isArray(treeTabs) ? treeTabs : []
  const lastChildByParent = new Map()
  const orderById = new Map()
  let activeItem = null

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i]
    if (!item) continue
    orderById.set(item.id, i)
    if (item.parentId != null) {
      lastChildByParent.set(item.parentId, item.id)
    }
    if (item.id === activeTabId) {
      activeItem = item
    }
  }

  const path = activeItem
    ? [...(Array.isArray(activeItem.ancestorIds) ? activeItem.ancestorIds : []), activeItem.id]
    : []
  const pathIndex = new Map(path.map((id, idx) => [id, idx]))

  const result = new Map()
  for (const item of items) {
    if (!item) continue
    const depth = item.depth || 0
    const ancestors = Array.isArray(item.ancestorIds) ? item.ancestorIds : []
    const stub = !!(item.hasChildren && !item.collapsed && (item.visibleBranchSize || 1) > 1)
    if (!depth && !stub) continue

    const segments = []
    const continues = []
    const activeColumns = []
    for (let k = 0; k < depth; k += 1) {
      const ancestorId = ancestors[k]
      const nodeAtLevel = k + 1 < depth ? ancestors[k + 1] : item.id
      continues.push(lastChildByParent.get(ancestorId) !== nodeAtLevel)

      const nextInPath = pathIndex.has(ancestorId) ? path[pathIndex.get(ancestorId) + 1] : null
      if (!nextInPath || !orderById.has(nextInPath)) {
        activeColumns.push(0)
      } else {
        const delta = orderById.get(item.id) - orderById.get(nextInPath)
        activeColumns.push(delta < 0 ? 1 : delta === 0 ? 2 : 0)
      }
    }

    for (let k = 0; k < depth - 1; k += 1) {
      if (continues[k]) {
        segments.push({ kind: 'full', level: depth - k, lit: activeColumns[k] === 1 })
      }
    }
    if (depth > 0) {
      const ownColumn = activeColumns[depth - 1]
      if (continues[depth - 1]) {
        segments.push({ kind: 'full', level: 1, lit: ownColumn === 1 })
      }
      if (!continues[depth - 1] || ownColumn === 2) {
        segments.push({ kind: 'elbow', level: 1, lit: ownColumn === 2 })
      }
    }
    if (stub) {
      segments.push({ kind: 'stub', level: 0, lit: pathIndex.has(item.id) && item.id !== activeTabId })
    }

    if (segments.length) {
      result.set(item.id, segments)
    }
  }
  return result
}

module.exports = { buildTreeView, getAncestorIds, getSubtreeIds, isDescendantOf, getFullTreeOrderIds, computeRoundedGuideMap }

    },
    "adapters/tab-relations.js": function(require, module, exports) {
function resolveNewTabParent(options) {
  const { newTab, treeState, openerTabId, preferRoot } = options || {}
  const nodesById = treeState && treeState.nodesById ? treeState.nodesById : {}

  if (!newTab || newTab.pinned) return null
  if (preferRoot) return null

  if (Number.isFinite(openerTabId) && nodesById[openerTabId]) {
    return openerTabId
  }

  return null
}

module.exports = { resolveNewTabParent }

    },
    "adapters/internal-page-meta.js": function(require, module, exports) {
const START_PAGE_FAVICON_DATA_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
    '<rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#6fa8ff"/>' +
    '<path d="M12 7.25v9.5M7.25 12h9.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>' +
    '</svg>'
  )

const SETTINGS_FAVICON_DATA_URL =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
    '<path fill="#aeb6c2" d="M12 2.75a1 1 0 0 1 .98.8l.34 1.74a6.93 6.93 0 0 1 1.58.66l1.5-.95a1 1 0 0 1 1.24.13l1.5 1.5a1 1 0 0 1 .13 1.24l-.95 1.5c.28.5.5 1.03.66 1.58l1.74.34a1 1 0 0 1 .8.98v2.12a1 1 0 0 1-.8.98l-1.74.34a6.93 6.93 0 0 1-.66 1.58l.95 1.5a1 1 0 0 1-.13 1.24l-1.5 1.5a1 1 0 0 1-1.24.13l-1.5-.95a6.93 6.93 0 0 1-1.58.66l-.34 1.74a1 1 0 0 1-.98.8H10.9a1 1 0 0 1-.98-.8l-.34-1.74a6.93 6.93 0 0 1-1.58-.66l-1.5.95a1 1 0 0 1-1.24-.13l-1.5-1.5a1 1 0 0 1-.13-1.24l.95-1.5a6.93 6.93 0 0 1-.66-1.58l-1.74-.34a1 1 0 0 1-.8-.98v-2.12a1 1 0 0 1 .8-.98l1.74-.34c.16-.55.38-1.08.66-1.58l-.95-1.5a1 1 0 0 1 .13-1.24l1.5-1.5a1 1 0 0 1 1.24-.13l1.5.95c.5-.28 1.03-.5 1.58-.66l.34-1.74a1 1 0 0 1 .98-.8H12Zm-.04 5.1a4.15 4.15 0 1 0 0 8.3 4.15 4.15 0 0 0 0-8.3Zm0 1.9a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z"/>' +
    '</svg>'
  )

function isStartPageUrl(url) {
  return typeof url === 'string' && url.startsWith('chrome://vivaldi-webui/startpage')
}

function isSettingsUrl(url) {
  if (typeof url !== 'string' || !url) return false

  return (
    url.startsWith('vivaldi://settings') ||
    url.startsWith('chrome://settings') ||
    url.includes('/components/settings/') ||
    url.includes('/settings.html') ||
    url.includes('/settings/settings') ||
    url.includes('settings.html')
  )
}

function getInternalPageTitle(url) {
  if (isStartPageUrl(url)) {
    const startPageMsg = typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getMessage('IDS_START_PAGE_TITLE')
    return startPageMsg || 'Start Page'
  }
  if (isSettingsUrl(url)) {
    const settingsMsg = typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getMessage('IDS_SETTINGS_TITLE')
    if (settingsMsg) return settingsMsg

    // Fallback based on browser language
    const lang = (typeof navigator !== 'undefined' && navigator.language) || 'en'
    if (lang.startsWith('uk')) return 'Налаштування'
    if (lang.startsWith('ru')) return 'Настройки'
    return 'Settings'
  }
  return ''
}

function getInternalPageFaviconUrl(url) {
  if (isStartPageUrl(url)) return START_PAGE_FAVICON_DATA_URL
  if (isSettingsUrl(url)) return SETTINGS_FAVICON_DATA_URL
  return ''
}

module.exports = {
  getInternalPageFaviconUrl,
  getInternalPageTitle,
  isSettingsUrl,
  isStartPageUrl,
}

    },
    "controllers/tree-controller.js": function(require, module, exports) {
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

    },
    "controllers/native-reconcile.js": function(require, module, exports) {
function createNativeReconcile(api) {
  let snapshot = null
  let timerIds = new Set()
  let actionToken = 0
  let ownOpenerUpdates = new Map()
  let ownMoveTabIds = new Set()

  function clearOwnOpenerUpdate(tabId) {
    if (!ownOpenerUpdates.has(tabId)) return
    setTimeout(() => {
      ownOpenerUpdates.delete(tabId)
    }, 2500)
  }

  function updateSnapshot(nextSnapshot) {
    snapshot = nextSnapshot && typeof nextSnapshot === 'object'
      ? {
        contextKey: nextSnapshot.contextKey || null,
        tabs: Array.isArray(nextSnapshot.tabs) ? nextSnapshot.tabs.slice() : [],
        fullTreeOrderIds: Array.isArray(nextSnapshot.fullTreeOrderIds) ? nextSnapshot.fullTreeOrderIds.slice() : [],
        parentById: nextSnapshot.parentById && typeof nextSnapshot.parentById === 'object'
          ? { ...nextSnapshot.parentById }
          : {},
      }
      : null
  }

  function computeOpenerFixes(currentSnapshot) {
    const tabs = Array.isArray(currentSnapshot && currentSnapshot.tabs) ? currentSnapshot.tabs : []
    const parentById = currentSnapshot && currentSnapshot.parentById ? currentSnapshot.parentById : {}
    const fixes = []

    for (const tab of tabs) {
      if (!tab || tab.pinned) continue

      const desiredParentId = Number.isFinite(parentById[tab.id]) ? parentById[tab.id] : null
      if (!Number.isFinite(desiredParentId)) continue
      if (tab.openerTabId === desiredParentId) continue

      fixes.push({
        tabId: tab.id,
        openerTabId: desiredParentId,
      })
    }

    return fixes
  }

  function computeDesiredNativeOrder(currentSnapshot) {
    const tabs = Array.isArray(currentSnapshot && currentSnapshot.tabs) ? currentSnapshot.tabs : []
    const byId = new Map(tabs.map(tab => [tab.id, tab]))
    const order = []

    for (const tabId of Array.isArray(currentSnapshot && currentSnapshot.fullTreeOrderIds)
      ? currentSnapshot.fullTreeOrderIds
      : []) {
      const tab = byId.get(tabId)
      if (!tab || tab.pinned) continue
      order.push(tab.id)
    }

    return order
  }

  function getCurrentNativeOrder(currentSnapshot) {
    return (Array.isArray(currentSnapshot && currentSnapshot.tabs) ? currentSnapshot.tabs : [])
      .filter(tab => tab && !tab.pinned && Number.isFinite(tab.index))
      .slice()
      .sort((a, b) => a.index - b.index)
  }

  function computeOrderMoves(currentSnapshot) {
    const currentTabs = getCurrentNativeOrder(currentSnapshot)
    const currentIds = currentTabs.map(tab => tab.id)
    const desiredIds = computeDesiredNativeOrder(currentSnapshot)
      .filter(tabId => currentIds.includes(tabId))

    if (currentIds.length < 2 || desiredIds.length < 2) return []
    if (currentIds.length !== desiredIds.length) return []
    if (currentIds.every((tabId, index) => tabId === desiredIds[index])) return []

    const slots = currentTabs.map(tab => tab.index)
    return desiredIds.map((tabId, index) => ({
      tabId,
      index: slots[index],
    }))
  }

  function markOwnMove(tabId) {
    if (!Number.isFinite(tabId)) return
    ownMoveTabIds.add(tabId)
    setTimeout(() => {
      ownMoveTabIds.delete(tabId)
    }, 4000)
  }

  async function applyOrderMoves(reason, currentSnapshot) {
    if (!api || typeof api.moveTab !== 'function') return []

    const moves = computeOrderMoves(currentSnapshot)
    for (const move of moves) {
      markOwnMove(move.tabId)
      try {
        await api.moveTab(move.tabId, move.index)
      } catch (error) {
        console.error('[svb] native reconcile move failed', reason, error)
      }
    }

    return moves
  }

  async function run(reason, token) {
    if (!snapshot || token !== actionToken) return
    if (!api || typeof api.setOpenerTab !== 'function') return

    const openerFixes = computeOpenerFixes(snapshot)
    for (const fix of openerFixes) {
      ownOpenerUpdates.set(fix.tabId, fix.openerTabId)
      try {
        api.setOpenerTab(fix.tabId, fix.openerTabId)
      } catch (error) {
        console.error('[svb] native reconcile opener failed', reason, error)
      }
      clearOwnOpenerUpdate(fix.tabId)
    }

    const orderMoves = await applyOrderMoves(reason, snapshot)

    return {
      openerFixes,
      orderMoves,
    }
  }

  function clearTimers() {
    for (const timerId of timerIds) {
      clearTimeout(timerId)
    }
    timerIds.clear()
  }

  function schedule(reason, delays = [180]) {
    actionToken += 1
    const token = actionToken
    clearTimers()

    const safeDelays = Array.isArray(delays) && delays.length ? delays : [180]
    for (const delay of safeDelays) {
      const timerId = setTimeout(() => {
        timerIds.delete(timerId)
        run(reason, token).catch(error => {
          console.error('[svb] native reconcile failed', reason, error)
        })
      }, Math.max(0, delay))
      timerIds.add(timerId)
    }
  }

  return {
    updateSnapshot,

    scheduleStartup() {
      schedule('startup', [1200])
    },

    scheduleAfterAction(reason) {
      schedule(reason || 'action', [350, 1000, 1800])
    },

    isOwnOpenerUpdate(tabId, changeInfo) {
      if (!ownOpenerUpdates.has(tabId)) return false
      const info = changeInfo && typeof changeInfo === 'object' ? changeInfo : {}
      const openerChanged = Object.prototype.hasOwnProperty.call(info, 'openerTabId')
      if (!openerChanged) return false

      const expectedOpenerId = ownOpenerUpdates.get(tabId)
      if (info.openerTabId === expectedOpenerId) {
        ownOpenerUpdates.delete(tabId)
        return true
      }

      return false
    },

    isOwnMove(tabId) {
      if (!ownMoveTabIds.has(tabId)) return false
      ownMoveTabIds.delete(tabId)
      return true
    },
  }
}

module.exports = { createNativeReconcile }

    },
    "ui/folder-page.js": function(require, module, exports) {
function escapeHtml(value) {
  if (typeof value !== 'string') return ''
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function generateFolderPageUrl(tabState, folderTabId) {
  const activeTab = tabState.tabs.find(t => t.id === folderTabId)
  if (!activeTab || !activeTab.vivExtData || !activeTab.vivExtData.isFolder) {
    return new URL('svb-folder.html', location.href).href
  }

  const folderNodeId = activeTab.vivExtData && activeTab.vivExtData.svbTree && activeTab.vivExtData.svbTree.nodeId
  const descendants = []
  
  if (folderNodeId) {
    const childrenByParent = new Map()
    for (const t of tabState.tabs) {
      const parentId = t.vivExtData && t.vivExtData.svbTree && t.vivExtData.svbTree.parentNodeId
      if (parentId) {
        if (!childrenByParent.has(parentId)) childrenByParent.set(parentId, [])
        childrenByParent.get(parentId).push(t)
      }
    }

    function collectDescendants(parentId) {
      const children = childrenByParent.get(parentId) || []
      for (const child of children) {
        descendants.push(child)
        const isChildFolder = child.vivExtData && child.vivExtData.isFolder
        const childNodeId = child.vivExtData && child.vivExtData.svbTree && child.vivExtData.svbTree.nodeId
        if (childNodeId && !isChildFolder) {
          collectDescendants(childNodeId)
        }
      }
    }
    collectDescendants(folderNodeId)
  }
  let actualColorKey = activeTab.vivExtData.tabColor || activeTab.vivExtData.folderColor
  
  let html = `
<div class="container">
  <h1 class="header">
    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
      <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
    </svg>
    ${escapeHtml(activeTab.title)}
  </h1>
  <div class="grid">
  `

  if (descendants.length === 0) {
    html += `<div style="opacity: 0.5; font-size: 16px; padding: 24px 0;">This folder is empty.</div>`
  } else {
    for (const childTab of descendants) {
      let iconHtml = ''
      if (childTab.vivExtData && childTab.vivExtData.isFolder) {
        iconHtml = `
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
          </svg>
        `
      } else if (childTab.favIconUrl && (!childTab.favIconUrl.startsWith('data:') || childTab.favIconUrl.length < 5000)) {
        iconHtml = `<img src="${escapeHtml(childTab.favIconUrl)}" style="width: 24px; height: 24px; border-radius: 4px;">`
      } else {
        iconHtml = `<div style="width: 24px; height: 24px; border-radius: 4px; background: rgba(128,128,128,0.2);"></div>`
      }

      // Use an anchor tag that changes the hash
      html += `
        <a class="card" href="#svb-activate:${childTab.id}">
          <div class="icon-box">${iconHtml}</div>
          <div class="title">${escapeHtml(childTab.title)}</div>
        </a>
      `
    }
  }

  html += `
  </div>
</div>
  `

  const style = `
  body {
    background: var(--colorBg, #1e1e1e);
    color: var(--colorFg, #fff);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 40px;
    margin: 0;
  }
  .container {
    max-width: 1000px;
    margin: 0 auto;
    width: 100%;
  }
  .header {
    margin-top: 0;
    font-size: 28px;
    margin-bottom: 32px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
  .card {
    background: var(--colorBgIntense, rgba(128,128,128,0.05));
    border: 1px solid var(--colorBorder, rgba(128,128,128,0.1));
    border-radius: 8px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    color: inherit;
    transition: background 0.2s, transform 0.1s;
  }
  .card:hover {
    background: var(--colorBgHover, rgba(128,128,128,0.1));
    transform: translateY(-2px);
  }
  .icon-box {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 6px;
    background: var(--colorBg, transparent);
  }
  .title {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 15px;
  }
  `

  const dataStr = JSON.stringify({
    title: activeTab.title || 'Folder',
    style: style,
    html: html
  })
  
  const base64 = btoa(unescape(encodeURIComponent(dataStr)))
  const baseHref = typeof location !== 'undefined' && location.href ? location.href : 'chrome-extension://dummy/'
  return new URL('svb-folder.html', baseHref).href + '#svb-folder:data=' + base64
}

module.exports = {
  generateFolderPageUrl
}

    },
    "services/ai-api.js": function(require, module, exports) {
const FOLDER_COLORS = ['blue', 'purple', 'rose', 'orange', 'yellow', 'green', 'teal', 'grey']

const LANGUAGE_LABELS = {
  uk: 'Ukrainian',
  en: 'English',
  de: 'German',
  pl: 'Polish',
  es: 'Spanish',
  fr: 'French',
  auto: 'Automatic (match primary language of tabs)',
}

const BLOCKED_PROTOCOLS = new Set([
  'vivaldi:',
  'chrome:',
  'chrome-extension:',
  'file:',
  'about:',
  'data:',
  'javascript:',
  'view-source:',
])

const OPENROUTER_MODELS_URL = 'https://openrouter.ai/api/v1/models'
const OPENROUTER_CHAT_URL = 'https://openrouter.ai/api/v1/chat/completions'
const COARENA_MODELS_URL = 'https://coarena.ai/api/v1/models'
const COARENA_CHAT_URL = 'https://coarena.ai/api/v1/chat/completions'

// Models that mandate reasoning and reject reasoning: { enabled: false }
const REASONING_MANDATORY_MODELS = new Set([
  'baidu/ernie-5.5-flash-preview:free',
  'liquid/lfm-2.5-2.6b:free',
  'liquid/lfm-3-1.7b:free',
  'recursive/flint-v1.0:free',
])

const AI_PROVIDERS = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    keySetting: 'geminiApiKey',
    modelSetting: 'geminiModel',
    modelsSetting: 'geminiAvailableModels',
    keyPlaceholder: 'AIzaSy...',
    keyUrl: 'https://aistudio.google.com/app/apikey',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'gemini-2.5-flash',
    fallbackModels: [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-flash-8b',
      'gemini-2.5-pro',
    ],
  },
  coarena: {
    id: 'coarena',
    label: 'Coarena',
    keySetting: 'coarenaApiKey',
    modelSetting: 'coarenaModel',
    modelsSetting: 'coarenaAvailableModels',
    keyPlaceholder: 'coa_...',
    keyUrl: 'https://coarena.ai',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'claude-haiku-5-5',
    fallbackModels: [
      'claude-haiku-5-5',
      'claude-sonnet-5-5',
      'minimax-m3-1-flash',
      'gemini-3-8-flash',
      'claude-opus-5-5',
    ],
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter (Free)',
    keySetting: 'openrouterApiKey',
    modelSetting: 'openrouterModel',
    modelsSetting: 'openrouterAvailableModels',
    keyPlaceholder: 'sk-or-v1-...',
    keyUrl: 'https://openrouter.ai/keys',
    keyLinkLabel: 'Get Free Key',
    defaultModel: 'openrouter/free',
    fallbackModels: [
      'openrouter/free',
      'google/gemini-2.0-flash-exp:free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'deepseek/deepseek-chat-v3-0324:free',
    ],
  },
}

const FALLBACK_MODELS = AI_PROVIDERS.gemini.fallbackModels

function getProviderConfig(providerId) {
  return AI_PROVIDERS[providerId] || AI_PROVIDERS.gemini
}

function sanitizeTabForPrompt(tab) {
  if (!tab || typeof tab !== 'object' || !tab.url || typeof tab.url !== 'string') {
    return null
  }

  let parsedUrl
  try {
    parsedUrl = new URL(tab.url)
  } catch (_e) {
    return null
  }

  if (BLOCKED_PROTOCOLS.has(parsedUrl.protocol) || !['http:', 'https:'].includes(parsedUrl.protocol)) {
    return null
  }

  const hostname = parsedUrl.hostname.toLowerCase()
  const domain = parsedUrl.hostname.replace(/^www\./i, '')
  let cleanTitle = typeof tab.title === 'string' ? tab.title.trim() : ''

  // Detect search queries (Google, Bing, DuckDuckGo, Brave, Ecosia, Yandex)
  let isSearchQuery = false
  let searchTopic = ''

  const isGoogle = hostname.includes('google.') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('q'))
  const isBing = hostname.includes('bing.com') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('q'))
  const isDuckDuckGo = hostname.includes('duckduckgo.com') && parsedUrl.searchParams.has('q')
  const isBrave = hostname.includes('brave.com') && parsedUrl.searchParams.has('q')
  const isEcosia = hostname.includes('ecosia.org') && parsedUrl.searchParams.has('q')
  const isYandex = hostname.includes('yandex.') && (parsedUrl.pathname === '/search' || parsedUrl.searchParams.has('text'))

  if (isGoogle || isBing || isDuckDuckGo || isBrave || isEcosia || isYandex) {
    isSearchQuery = true
    const rawQuery = isYandex ? parsedUrl.searchParams.get('text') : parsedUrl.searchParams.get('q')
    if (rawQuery && typeof rawQuery === 'string') {
      searchTopic = rawQuery.trim().slice(0, 100)
    }

    // Strip search engine branding from title
    cleanTitle = cleanTitle.replace(/\s*[-–—|•]\s*(Пошук Google|Google Search|Поиск в Google|Google Suche|Google|DuckDuckGo|Bing Search|Bing|Ecosia|Brave Search)\s*$/i, '')
    cleanTitle = cleanTitle.replace(/^(Google Search|DuckDuckGo|Bing):\s*/i, '')
    if (!cleanTitle && searchTopic) {
      cleanTitle = searchTopic
    }
    if (!searchTopic && cleanTitle) {
      searchTopic = cleanTitle
    }
  }

  const title = (cleanTitle || domain).slice(0, 120)

  const result = {
    id: Number(tab.id),
    title,
    domain,
  }

  if (isSearchQuery && searchTopic) {
    result.searchTopic = searchTopic
    result.isSearchQuery = true
  }

  return result
}

function sanitizeFolderName(rawName) {
  if (typeof rawName !== 'string') return ''
  let name = rawName.trim()

  // Separate Cyrillic and Latin script collisions (e.g. пошукIQ -> пошук IQ) without splitting camelCase (YouTube, GitHub)
  name = name.replace(/([а-яіїєґА-ЯІЇЄҐ])([a-zA-Z])/g, '$1 $2')
  name = name.replace(/([a-zA-Z])([а-яіїєґА-ЯІЇЄҐ])/g, '$1 $2')

  // Remove repetitive number sequences (e.g. 00111222...)
  name = name.replace(/[0-9]{3,}/g, '')

  // Remove repeated character bursts (e.g. 4+ of the same char)
  name = name.replace(/(.)\1{3,}/g, '$1')

  // Remove runaway concatenated words without spaces (>= 18 chars)
  name = name.replace(/\b\S{18,}\b/g, '')

  // Normalize spaces
  name = name.replace(/\s+/g, ' ').trim()

  // Strict length limit: up to 35 characters cleanly truncated at word boundary
  if (name.length > 35) {
    const cut = name.slice(0, 35)
    const lastSpace = cut.lastIndexOf(' ')
    name = lastSpace > 8 ? cut.slice(0, lastSpace) : cut
  }

  return name.trim()
}

function buildGroupingPrompts(safeTabs, existingFolders, language) {
  const langInstruction = LANGUAGE_LABELS[language] || language || 'Ukrainian'

  const systemPrompt = [
    'You are an expert browser tab organizer for Tree Style Tabs in Vivaldi.',
    'Your task is to analyze ALL provided tabs and group them comprehensively into clean, concise thematic folders in a single pass.',
    'Do not stop after creating only one folder—find all distinct groups of 2+ related tabs across the entire tab set.',
    '',
    'CRITICAL FOLDER NAME RULES:',
    '- Folder names MUST be extremely brief: strictly 1 to 3 words (maximum 30 characters).',
    `- Folder names MUST start with one relevant emoji followed by a concise category name in ${langInstruction} (e.g. "🤖 Штучний інтелект", "🛒 Покупки", "💻 Розробка", "📰 Новини").`,
    '- NEVER include random numbers, sequences, metadata, or run-on words in folder names.',
    '',
    'SEARCH ENGINE QUERIES (Google, Bing, DuckDuckGo, etc.):',
    '- NEVER create a generic "Пошук" / "Search" / "Google" folder!',
    '- Group search queries strictly by their ACTUAL SPECIFIC TOPIC or subject matter (e.g. searching for programming solutions belongs with development tabs; searching for product prices belongs with shopping tabs).',
    '- If multiple search queries share the same specific topic, group them under that topic (e.g. "🐧 Linux", "🛒 Покупки"), NEVER under "🔍 Пошук".',
    '- If a search query is isolated and has no topic overlap with other tabs, leave it ungrouped.',
  ].join('\n')

  const userPrompt = [
    'Group the provided browser tabs into logical, coherent thematic categories.',
    '',
    'IMPORTANT RULES:',
    `1. Existing Folders: Check the existing folders first: ${JSON.stringify(existingFolders)}. If any tabs fit into an existing folder, return its "folderId" and add the tab IDs to it.`,
    '2. Exhaustive Multi-group Coverage: Analyze the full list of tabs and return ALL relevant thematic groups in one response. Do NOT stop after just 1 or 2 groups. Group as many tabs as possible into their respective 2+ tab themes.',
    '3. New Folders: Create a new folder whenever 2 or more tabs share a theme. Isolated tabs that have no topic overlap with other tabs or existing folders must remain ungrouped.',
    '4. Search Engine Queries: Do NOT create a generic "Search" or "Google" folder! Look at "searchTopic" or the search terms in the tab title and categorize it by the subject matter being searched (e.g. search for shoes -> 🛒 Shopping; search for Linux drivers -> 🐧 Linux/Tech). Never group unrelated search queries together just because they are on google.com.',
    `5. Naming: Name all new folders in ${langInstruction}. Each new folder name must be short (1-3 words) and begin with an appropriate emoji.`,
    `6. Colors: Assign a suitable color for new folders from this list: ${JSON.stringify(FOLDER_COLORS)}.`,
    '',
    'Tabs to group:',
    JSON.stringify(safeTabs, null, 2),
  ].join('\n')

  return { systemPrompt, userPrompt }
}

function stripReasoningAndFences(rawText) {
  return String(rawText || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()
}

function parseGroupingJsonText(rawText) {
  const cleaned = stripReasoningAndFences(rawText)
  if (!cleaned) {
    return { groups: [] }
  }

  let parsed = null
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    const objStart = cleaned.indexOf('{')
    const objEnd = cleaned.lastIndexOf('}')
    if (objStart !== -1 && objEnd > objStart) {
      try {
        parsed = JSON.parse(cleaned.slice(objStart, objEnd + 1))
      } catch {}
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Failed to parse AI grouping response')
  }

  const rawGroups = Array.isArray(parsed)
    ? parsed
    : (Array.isArray(parsed.groups) ? parsed.groups : [])

  const groups = rawGroups
    .map(g => {
      const cleanedName = sanitizeFolderName(g && g.newFolderName)
      return {
        folderId: g && g.folderId != null && Number.isFinite(Number(g.folderId)) ? Number(g.folderId) : undefined,
        newFolderName: cleanedName || undefined,
        color: g && FOLDER_COLORS.includes(g.color) ? g.color : 'blue',
        tabIds: Array.isArray(g && g.tabIds) ? g.tabIds.map(Number).filter(Number.isFinite) : [],
      }
    })
    .filter(g => (g.folderId != null || g.newFolderName) && g.tabIds.length > 0)

  return { groups }
}

function extractOpenAiContent(responseJson) {
  const rawContent = responseJson?.choices?.[0]?.message?.content
  return Array.isArray(rawContent)
    ? rawContent.map(part => (typeof part === 'string' ? part : part?.text || '')).join('')
    : rawContent
}

function getOpenRouterHeaders(apiKey) {
  const headers = {
    'Content-Type': 'application/json',
    'X-Title': 'Vivaldi Tree Style Tabs',
  }
  if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
    headers['HTTP-Referer'] = chrome.runtime.getURL('')
  } else {
    headers['HTTP-Referer'] = 'https://vivaldi-tree-style-tabs.local'
  }
  if (apiKey && typeof apiKey === 'string' && apiKey.trim()) {
    headers.Authorization = `Bearer ${apiKey.trim()}`
  }
  return headers
}

function getCoarenaHeaders(apiKey) {
  const headers = {
    'Content-Type': 'application/json',
  }
  if (apiKey && typeof apiKey === 'string' && apiKey.trim()) {
    headers.Authorization = `Bearer ${apiKey.trim()}`
  }
  return headers
}

function filterAndSortGeminiModels(apiData) {
  if (!apiData || !Array.isArray(apiData.models)) return []

  const models = apiData.models
    .filter(m => {
      const methods = m && m.supportedGenerationMethods
      const name = (m && m.name) || ''
      return Array.isArray(methods)
        && methods.includes('generateContent')
        && name.includes('gemini')
        && !name.includes('vision')
        && !name.includes('embedding')
        && !name.includes('tts')
        && !name.includes('image')
    })
    .map(m => m.name.replace(/^models\//, ''))

  return models.sort((a, b) => {
    if (a === 'gemini-2.5-flash') return -1
    if (b === 'gemini-2.5-flash') return 1
    const aFlash = a.includes('flash')
    const bFlash = b.includes('flash')
    if (aFlash && !bFlash) return -1
    if (!aFlash && bFlash) return 1
    return 0
  })
}

function isFreeOpenRouterModel(model) {
  if (!model?.id) return false
  const outModalities = model.architecture?.output_modalities
  if (Array.isArray(outModalities)) {
    if (!outModalities.includes('text') || outModalities.includes('audio')) {
      return false
    }
  }
  if (model.id === 'openrouter/free' || model.id.endsWith(':free')) {
    return true
  }
  if (model.pricing) {
    const promptCost = Number(model.pricing.prompt)
    const completionCost = Number(model.pricing.completion)
    const hasPaidCost = Object.values(model.pricing).some(v => {
      const n = Number(v)
      return Number.isFinite(n) && n > 0
    })
    if (!hasPaidCost && Number.isFinite(promptCost) && Number.isFinite(completionCost) && promptCost === 0 && completionCost === 0) {
      return true
    }
  }
  return false
}

function filterAndSortOpenRouterModels(apiData) {
  if (!apiData || !Array.isArray(apiData.data)) return []

  const uniqueIds = Array.from(new Set(
    apiData.data
      .filter(isFreeOpenRouterModel)
      .map(m => m.id)
  ))

  return uniqueIds.sort((a, b) => {
    if (a === 'openrouter/free') return -1
    if (b === 'openrouter/free') return 1
    const aFreeSuffix = a.endsWith(':free')
    const bFreeSuffix = b.endsWith(':free')
    if (aFreeSuffix && !bFreeSuffix) return -1
    if (!aFreeSuffix && bFreeSuffix) return 1
    return a.localeCompare(b)
  })
}

function filterAndSortCoarenaModels(apiData) {
  if (!apiData || !Array.isArray(apiData.data)) return []

  const models = apiData.data
    .filter(m => m?.id && m.lifecycle !== 'deprecated')
    .map(m => m.id)

  const prio = id => {
    if (id.includes('claude-haiku')) return 1
    if (id.includes('claude-sonnet')) return 2
    if (id.includes('minimax') && id.includes('flash')) return 3
    if (id.includes('gemini') && id.includes('flash')) return 4
    if (id.includes('claude-opus')) return 5
    return 10
  }

  return models.sort((a, b) => {
    const diff = prio(a) - prio(b)
    if (diff !== 0) return diff
    return a.localeCompare(b)
  })
}

async function fetchProviderModels(providerId, apiKey, fetchFn = globalThis.fetch, options = {}) {
  const config = getProviderConfig(providerId)
  const strict = !!(options && options.strict)
  const trimmedKey = typeof apiKey === 'string' ? apiKey.trim() : ''

  if (!trimmedKey) {
    if (strict) {
      throw new Error(`${config.label} API key is required`)
    }
    return config.fallbackModels.slice()
  }

  try {
    let res
    if (config.id === 'coarena') {
      res = await fetchFn(COARENA_MODELS_URL, {
        method: 'GET',
        headers: getCoarenaHeaders(trimmedKey),
      })
    } else if (config.id === 'openrouter') {
      res = await fetchFn(OPENROUTER_MODELS_URL, {
        method: 'GET',
        headers: getOpenRouterHeaders(trimmedKey),
      })
    } else {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(trimmedKey)}`
      res = await fetchFn(url, { method: 'GET' })
    }

    if (!res.ok) {
      if (strict) {
        const errData = await res.json().catch(() => null)
        const errMsg = errData?.error?.message || errData?.message || res.statusText || `HTTP ${res.status}`
        throw new Error(`${config.label} API error (${res.status}): ${errMsg}`)
      }
      return config.fallbackModels.slice()
    }

    const data = await res.json()
    let models = []
    if (config.id === 'coarena') {
      models = filterAndSortCoarenaModels(data)
    } else if (config.id === 'openrouter') {
      models = filterAndSortOpenRouterModels(data)
    } else {
      models = filterAndSortGeminiModels(data)
    }

    if (models.length === 0) {
      if (strict) {
        throw new Error(`No compatible models found for ${config.label}`)
      }
      return config.fallbackModels.slice()
    }

    return models
  } catch (error) {
    if (strict) {
      throw error
    }
    console.warn(`[svb-ai] failed to fetch available models for ${config.id}`, error)
    return config.fallbackModels.slice()
  }
}

async function fetchAvailableModels(apiKey, fetchFn = globalThis.fetch) {
  return fetchProviderModels('gemini', apiKey, fetchFn)
}

async function callOpenAiCompatibleChat(url, headers, payload, providerLabel, fetchFn) {
  const res = await fetchFn(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errData = await res.json().catch(() => null)
    const rawMsg = errData?.error?.message || errData?.message || ''

    // Retry without reasoning flag if the routed model mandates reasoning
    if (res.status === 400 && /reasoning/i.test(String(rawMsg)) && payload?.reasoning) {
      const fallbackPayload = { ...payload }
      delete fallbackPayload.reasoning
      const retryRes = await fetchFn(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(fallbackPayload),
      })
      if (retryRes.ok) {
        return retryRes.json()
      }
      const retryErr = await retryRes.json().catch(() => null)
      const retryMsg = retryErr?.error?.message || retryErr?.message || ''
      throw new Error(`${providerLabel} API error (${retryRes.status}): ${retryMsg || retryRes.statusText}`)
    }

    const upstream = errData?.error?.metadata?.raw || ''
    const fullMsg = upstream ? `${rawMsg}: ${upstream}` : rawMsg
    throw new Error(`${providerLabel} API error (${res.status}): ${fullMsg || res.statusText}`)
  }

  return res.json()
}

async function groupTabsWithGemini(options) {
  const {
    apiKey,
    model = AI_PROVIDERS.gemini.defaultModel,
    language = 'uk',
    ungroupedTabs = [],
    existingFolders = [],
    fetchFn = globalThis.fetch,
  } = options || {}

  if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new Error('Google Gemini API key is required')
  }

  const safeTabs = ungroupedTabs.map(sanitizeTabForPrompt).filter(Boolean)
  if (safeTabs.length === 0) {
    return { groups: [] }
  }

  const { systemPrompt, userPrompt } = buildGroupingPrompts(safeTabs, existingFolders, language)
  const promptPayload = {
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userPrompt }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 8192,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          groups: {
            type: 'ARRAY',
            description: 'Exhaustive array of all thematic folder groups organizing the tabs',
            items: {
              type: 'OBJECT',
              properties: {
                folderId: {
                  type: 'INTEGER',
                  description: 'ID of an existing folder if placing tabs into it',
                },
                newFolderName: {
                  type: 'STRING',
                  description: 'Short folder name (1-3 words, max 30 chars) starting with an emoji',
                },
                color: {
                  type: 'STRING',
                  description: 'Color of the new folder from the allowed palette',
                },
                tabIds: {
                  type: 'ARRAY',
                  items: { type: 'INTEGER' },
                  description: 'IDs of the tabs belonging to this group',
                },
              },
              required: ['tabIds'],
            },
          },
        },
        required: ['groups'],
      },
    },
  }

  const targetModel = model || AI_PROVIDERS.gemini.defaultModel
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`

  const response = await fetchFn(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(promptPayload),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(`Gemini API error (${response.status}): ${errorBody || response.statusText}`)
  }

  const data = await response.json()
  const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!candidateText) {
    return { groups: [] }
  }

  return parseGroupingJsonText(candidateText)
}

async function groupTabsWithOpenAiCompatible(providerId, options) {
  const config = getProviderConfig(providerId)
  const {
    apiKey,
    model = config.defaultModel,
    language = 'uk',
    ungroupedTabs = [],
    existingFolders = [],
    fetchFn = globalThis.fetch,
  } = options || {}

  if (!apiKey || typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new Error(`${config.label} API key is required`)
  }

  const safeTabs = ungroupedTabs.map(sanitizeTabForPrompt).filter(Boolean)
  if (safeTabs.length === 0) {
    return { groups: [] }
  }

  const { systemPrompt, userPrompt } = buildGroupingPrompts(safeTabs, existingFolders, language)
  const targetModel = model || config.defaultModel
  const jsonContract = [
    '',
    'OUTPUT FORMAT:',
    'Return ONLY valid JSON (no markdown code fences, no explanations) matching:',
    '{"groups":[{"folderId":123,"newFolderName":"🛒 Shopping","color":"blue","tabIds":[1,2]}]}',
    'Include "folderId" only when adding to an existing folder, or "newFolderName" and "color" when creating a new folder.',
  ].join('\n')

  const payload = {
    model: targetModel,
    temperature: 0.4,
    max_tokens: 4096,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `${userPrompt}${jsonContract}` },
    ],
  }

  if (config.id === 'coarena' || (config.id === 'openrouter' && !REASONING_MANDATORY_MODELS.has(targetModel))) {
    payload.reasoning = { enabled: false }
  }

  const chatUrl = config.id === 'coarena' ? COARENA_CHAT_URL : OPENROUTER_CHAT_URL
  const headers = config.id === 'coarena'
    ? getCoarenaHeaders(apiKey)
    : getOpenRouterHeaders(apiKey)

  const data = await callOpenAiCompatibleChat(chatUrl, headers, payload, config.label, fetchFn)
  const contentText = extractOpenAiContent(data)
  if (!contentText || !String(contentText).trim()) {
    return { groups: [] }
  }

  return parseGroupingJsonText(contentText)
}

async function groupTabsWithAI(options) {
  const { provider = 'gemini', ...rest } = options || {}
  if (provider === 'coarena' || provider === 'openrouter') {
    return groupTabsWithOpenAiCompatible(provider, rest)
  }
  return groupTabsWithGemini(rest)
}

module.exports = {
  AI_PROVIDERS,
  FALLBACK_MODELS,
  FOLDER_COLORS,
  LANGUAGE_LABELS,
  getProviderConfig,
  sanitizeTabForPrompt,
  sanitizeFolderName,
  isFreeOpenRouterModel,
  filterAndSortOpenRouterModels,
  filterAndSortCoarenaModels,
  filterAndSortGeminiModels,
  parseGroupingJsonText,
  fetchProviderModels,
  fetchAvailableModels,
  groupTabsWithGemini,
  groupTabsWithAI,
}

    },
    "store/tab-store.js": function(require, module, exports) {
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

    },
    "store/panel-store.js": function(require, module, exports) {
const STORAGE_KEY = 'svb:panel:state'
const DEFAULT_WIDTH = 300
const MIN_WIDTH = 30
const MAX_WIDTH = 520
const DEFAULT_STATE = { pinned: true, width: DEFAULT_WIDTH }

function clampWidth(width) {
  const numericWidth = Number(width)
  if (!Number.isFinite(numericWidth)) return DEFAULT_WIDTH
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(numericWidth)))
}

function normalizeState(value) {
  if (!value || typeof value !== 'object') {
    return { ...DEFAULT_STATE }
  }

  return {
    pinned: typeof value.pinned === 'boolean' ? value.pinned : true,
    width: clampWidth(value.width),
  }
}

function readLegacyState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === '0') return { pinned: false, width: DEFAULT_WIDTH }
    if (raw === '1') return { pinned: true, width: DEFAULT_WIDTH }
    if (raw) {
      return normalizeState(JSON.parse(raw))
    }
  } catch (_error) {
    // Ignore storage failures and fall back to the default.
  }

  return null
}

function getChromeStorageArea() {
  const storage = typeof chrome !== 'undefined' && chrome.storage
  if (!storage) return null
  return storage.local || null
}

function storageGet(area, key) {
  return new Promise(resolve => {
    try {
      area.get(key, result => {
        const runtimeError = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.lastError
        if (runtimeError) {
          resolve(undefined)
          return
        }
        resolve(result ? result[key] : undefined)
      })
    } catch (_error) {
      resolve(undefined)
    }
  })
}

function storageSet(area, payload) {
  return new Promise(resolve => {
    try {
      area.set(payload, () => resolve())
    } catch (_error) {
      resolve()
    }
  })
}

async function loadPersistedState() {
  const area = getChromeStorageArea()
  if (area) {
    const storedValue = await storageGet(area, STORAGE_KEY)
    if (storedValue) {
      return normalizeState(storedValue)
    }

    const legacyState = readLegacyState()
    if (legacyState) {
      await storageSet(area, { [STORAGE_KEY]: legacyState })
      return normalizeState(legacyState)
    }
  }

  return normalizeState(readLegacyState())
}

function persistLegacyState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      pinned: !!state.pinned,
      width: clampWidth(state.width),
    }))
  } catch (_error) {
    // Ignore storage failures.
  }
}

async function persistState(state) {
  const normalizedState = normalizeState(state)
  persistLegacyState(normalizedState)

  const area = getChromeStorageArea()
  if (!area) return
  await storageSet(area, { [STORAGE_KEY]: normalizedState })
}

function createPanelStore() {
  let state = { ...DEFAULT_STATE }
  const listeners = new Set()

  function emit() {
    for (const listener of listeners) listener(state)
  }

  function setState(nextState) {
    state = normalizeState(nextState)
    void persistState(state)
    emit()
  }

  return {
    getState() {
      return state
    },

    async init() {
      state = await loadPersistedState()
      emit()
    },

    subscribe(listener) {
      listeners.add(listener)
      listener(state)
      return () => listeners.delete(listener)
    },

    togglePinned() {
      setState({ ...state, pinned: !state.pinned })
    },

    setWidth(width) {
      setState({ ...state, width: clampWidth(width) })
    },
  }
}

module.exports = { createPanelStore }

    },
    "store/selection-store.js": function(require, module, exports) {
function createSelectionStore() {
  let state = {
    selectedIds: [],
    anchorId: null,
    focusedId: null,
  }
  const listeners = new Set()

  function normalizeIds(values) {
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

  function setState(nextState, source = 'user') {
    state = {
      selectedIds: normalizeIds(nextState.selectedIds),
      anchorId: Number.isFinite(nextState.anchorId) ? nextState.anchorId : null,
      focusedId: Number.isFinite(nextState.focusedId) ? nextState.focusedId : null,
    }
    for (const listener of listeners) listener({
      selectedIds: state.selectedIds.slice(),
      anchorId: state.anchorId,
      focusedId: state.focusedId,
    }, source)
  }

  function buildRange(anchorId, targetId, orderedVisibleIds) {
    const orderedIds = normalizeIds(orderedVisibleIds)
    const anchorIndex = orderedIds.indexOf(anchorId)
    const targetIndex = orderedIds.indexOf(targetId)
    if (anchorIndex === -1 || targetIndex === -1) return [targetId]
    const start = Math.min(anchorIndex, targetIndex)
    const end = Math.max(anchorIndex, targetIndex)
    return orderedIds.slice(start, end + 1)
  }

  return {
    getState() {
      return {
        selectedIds: state.selectedIds.slice(),
        anchorId: state.anchorId,
        focusedId: state.focusedId,
      }
    },

    subscribe(listener) {
      listeners.add(listener)
      listener({
        selectedIds: state.selectedIds.slice(),
        anchorId: state.anchorId,
        focusedId: state.focusedId,
      })
      return () => listeners.delete(listener)
    },

    clear() {
      setState({
        selectedIds: [],
        anchorId: null,
        focusedId: null,
      })
    },

    isSelected(tabId) {
      return state.selectedIds.includes(tabId)
    },

    selectSingle(tabId, { source = 'user' } = {}) {
      setState({
        selectedIds: [tabId],
        anchorId: tabId,
        focusedId: tabId,
      }, source)
    },

    toggleSelected(tabId) {
      const selectedIds = state.selectedIds.includes(tabId)
        ? state.selectedIds.filter(id => id !== tabId)
        : state.selectedIds.concat(tabId)

      setState({
        selectedIds,
        anchorId: state.anchorId != null ? state.anchorId : tabId,
        focusedId: tabId,
      })
    },

    selectRange(anchorId, tabId, orderedVisibleIds) {
      const selectedIds = buildRange(anchorId, tabId, orderedVisibleIds)
      setState({
        selectedIds,
        anchorId,
        focusedId: tabId,
      })
    },

    selectMany(tabIds) {
      const normalizedIds = normalizeIds(tabIds)
      setState({
        selectedIds: normalizedIds,
        anchorId: normalizedIds[0] || null,
        focusedId: normalizedIds[normalizedIds.length - 1] || null,
      })
    },

    setAnchor(tabId) {
      setState({
        ...state,
        anchorId: Number.isFinite(tabId) ? tabId : null,
      })
    },

    setFocused(tabId) {
      setState({
        ...state,
        focusedId: Number.isFinite(tabId) ? tabId : null,
      })
    },

    retainValid(validIds) {
      const validSet = new Set(normalizeIds(validIds))
      const selectedIds = state.selectedIds.filter(tabId => validSet.has(tabId))
      const anchorId = validSet.has(state.anchorId) ? state.anchorId : (selectedIds[0] || null)
      const focusedId = validSet.has(state.focusedId) ? state.focusedId : (selectedIds[selectedIds.length - 1] || null)

      if (
        selectedIds.length === state.selectedIds.length
        && anchorId === state.anchorId
        && focusedId === state.focusedId
      ) {
        return
      }

      setState({
        selectedIds,
        anchorId,
        focusedId,
      }, 'browser')
    },
  }
}

module.exports = { createSelectionStore }

    },
    "store/drag-store.js": function(require, module, exports) {
function normalizeTabId(value) {
  const tabId = Number(value)
  return Number.isFinite(tabId) ? tabId : null
}

function normalizeUniqueIds(values) {
  const seen = new Set()
  const result = []

  for (const value of Array.isArray(values) ? values : []) {
    const tabId = normalizeTabId(value)
    if (tabId == null || seen.has(tabId)) continue
    seen.add(tabId)
    result.push(tabId)
  }

  return result
}

function createInitialState() {
  return {
    dragging: false,
    draggedIds: [],
    sourceParentId: null,
    dropTargetId: null,
    dropPosition: null,
  }
}

function createDragStore() {
  let state = createInitialState()
  const listeners = new Set()

  function emit() {
    const snapshot = {
      dragging: state.dragging,
      draggedIds: state.draggedIds.slice(),
      sourceParentId: state.sourceParentId,
      dropTargetId: state.dropTargetId,
      dropPosition: state.dropPosition,
    }
    for (const listener of listeners) listener(snapshot)
  }

  function setState(patch) {
    state = {
      dragging: !!patch.dragging,
      draggedIds: normalizeUniqueIds(patch.draggedIds),
      sourceParentId: normalizeTabId(patch.sourceParentId),
      dropTargetId: normalizeTabId(patch.dropTargetId),
      dropPosition: patch.dropPosition || null,
    }
    emit()
  }

  return {
    getState() {
      return {
        dragging: state.dragging,
        draggedIds: state.draggedIds.slice(),
        sourceParentId: state.sourceParentId,
        dropTargetId: state.dropTargetId,
        dropPosition: state.dropPosition,
      }
    },

    subscribe(listener) {
      listeners.add(listener)
      listener(this.getState())
      return () => listeners.delete(listener)
    },

    startDrag(draggedIds, meta) {
      const normalizedIds = normalizeUniqueIds(draggedIds)
      if (normalizedIds.length === 0) return
      setState({
        dragging: true,
        draggedIds: normalizedIds,
        sourceParentId: meta && meta.sourceParentId,
        dropTargetId: null,
        dropPosition: null,
      })
    },

    updateDropTarget(targetId, position) {
      setState({
        dragging: state.dragging,
        draggedIds: state.draggedIds,
        sourceParentId: state.sourceParentId,
        dropTargetId: targetId,
        dropPosition: position,
      })
    },

    clear() {
      if (!state.dragging && state.draggedIds.length === 0 && state.dropTargetId == null && state.dropPosition == null) {
        return
      }
      state = createInitialState()
      emit()
    },
  }
}

module.exports = { createDragStore }

    },
    "adapters/vivaldi-bridge.js": function(require, module, exports) {
const VIVALDI_TILING_MODULE_ID = 69787
const VIVALDI_PAGE_STORE_MODULE_IDS = [26325, 96951]
const VIVALDI_COLLECTION_MODULE_ID = 35369
const VIVALDI_PAGE_ACTIONS_MODULE_IDS = [67251, 59322]
const VIVALDI_WORKSPACE_STORE_MODULE_IDS = [61685, 53454]
const VIVALDI_WORKSPACE_MANAGER_MODULE_IDS = [87290, 29104]

function createVivaldiBridge(options) {
  const {
    getPrefsApi,
    setPref,
    promisifyChromeApi,
    workspacesPrefPath,
    defaultWorkspaceIcon,
  } = options
let mainViewWebpackRequire = null
let workspaceManager = null
let pageStore = null
let tilingModule = null
let pageActions = null
let collectionModule = null
let workspaceStore = null
let mainView = null

function getVivaldiMainView() {
  if (mainView && !mainView.closed) return mainView

  const extensionApi = typeof chrome !== 'undefined' && chrome ? chrome.extension : null
  if (!extensionApi || typeof extensionApi.getViews !== 'function') return null

  mainView = extensionApi.getViews().find(view => {
    if (!view || (typeof window !== 'undefined' && view === window)) return false
    if (!view.document || !view.location) return false
    if (!String(view.location.href || '').endsWith('/main.html')) return false
    return !!view.webpackChunkgapp_browser_react
  }) || null

  return mainView
}

  function getMainViewWebpackRequire() {
    if (mainViewWebpackRequire) return mainViewWebpackRequire

    const mainView = getVivaldiMainView()
    const chunk = mainView && mainView.webpackChunkgapp_browser_react
    if (!chunk || typeof chunk.push !== 'function') return null

    try {
      chunk.push([
        [`svb-main-runtime-${Date.now()}`],
        {},
        require => {
          mainViewWebpackRequire = require
        },
      ])
    } catch (error) {
      console.warn('[svb] cannot access Vivaldi main runtime', error)
    }

    return mainViewWebpackRequire
  }

  function getVivaldiWebpackModule(moduleId) {
    const require = getMainViewWebpackRequire()
    if (!require || typeof require !== 'function') return null

    try {
      const num = Number(moduleId)
      return require(Number.isFinite(num) ? num : moduleId)
    } catch (error) {
      try {
        return require(moduleId)
      } catch {
        return null
      }
    }
  }

  function extractExport(mod, predicate) {
    if (!mod) return null
    try {
      if (predicate(mod)) return mod
      if (mod.default && predicate(mod.default)) return mod.default
      if (mod.Z && predicate(mod.Z)) return mod.Z
      if (mod.ZP && predicate(mod.ZP)) return mod.ZP
    } catch {
      // Ignore inspection failures on individual exports
    }
    return null
  }

  function findModuleByExports(predicate, options = {}) {
    const require = getMainViewWebpackRequire()
    if (!require) return null

    const { knownModuleId, knownModuleIds, sourceKeywords } = options

    // 1. Inspect already cached modules in require.c (safe, fast, zero side effects)
    if (require.c) {
      for (const cachedModule of Object.values(require.c)) {
        try {
          const found = extractExport(cachedModule?.exports, predicate)
          if (found) return found
        } catch {
          continue
        }
      }
    }

    // 2. If knownModuleIds/knownModuleId is specified and not yet in require.c, try loading directly
    const candidateIds = Array.isArray(knownModuleIds)
      ? knownModuleIds
      : (knownModuleId != null ? [knownModuleId] : [])
    for (const candidateId of candidateIds) {
      try {
        const mod = getVivaldiWebpackModule(candidateId)
        const found = extractExport(mod, predicate)
        if (found) return found
      } catch {
        // Fall through to next candidate or keyword scan
      }
    }

    // 3. If sourceKeywords are provided, safely scan require.m function source code without executing them
    if (Array.isArray(sourceKeywords) && sourceKeywords.length > 0 && require.m) {
      for (const moduleId of Object.keys(require.m)) {
        if (require.c && require.c[moduleId]) continue
        try {
          const fn = require.m[moduleId]
          const src = typeof fn === 'function' ? fn.toString() : ''
          if (!src) continue
          const matches = sourceKeywords.every(kw => src.includes(kw))
          if (matches) {
            const mod = getVivaldiWebpackModule(moduleId)
            const found = extractExport(mod, predicate)
            if (found) return found
          }
        } catch {
          continue
        }
      }
    }

    return null
  }

  function getWorkspaceManager() {
    if (workspaceManager) return workspaceManager
    workspaceManager = findModuleByExports(
      m =>
        typeof m.addWorkspace === 'function'
        && typeof m.removeWorkspace === 'function'
        && typeof m.activateWorkspaceByIndex === 'function'
        && typeof m.setName === 'function',
      {
        knownModuleIds: VIVALDI_WORKSPACE_MANAGER_MODULE_IDS,
        sourceKeywords: ['addWorkspace', 'removeWorkspace'],
      }
    )
    return workspaceManager
  }

  function getPageStore() {
    if (pageStore) return pageStore
    pageStore = findModuleByExports(
      m => typeof m.getPageById === 'function' && typeof m.getPages === 'function',
      {
        knownModuleIds: VIVALDI_PAGE_STORE_MODULE_IDS,
        sourceKeywords: ['getPageById', 'getPages'],
      }
    )
    return pageStore
  }

  function getTilingModule() {
    if (tilingModule) return tilingModule
    tilingModule = findModuleByExports(
      m => typeof m.Yb === 'function' && m.Yb.length >= 2,
      {
        knownModuleId: VIVALDI_TILING_MODULE_ID,
      }
    )
    return tilingModule
  }

  function getPageActions() {
    if (pageActions) return pageActions
    // Vivaldi 8: movePage might be gone or renamed, using detachPage + detachWorkspace as signature
    // Also ensuring setSelection is present
    pageActions = findModuleByExports(
      m => typeof m.detachPage === 'function' && (typeof m.setSelection === 'function' || typeof m.detachWorkspace === 'function'),
      {
        knownModuleIds: VIVALDI_PAGE_ACTIONS_MODULE_IDS,
        sourceKeywords: ['detachPage'],
      }
    )
    return pageActions
  }

  function getCollectionModule() {
    if (collectionModule) return collectionModule
    // Vivaldi 8: The collection module often has an 'aV' property which is the collection class/object
    const mod = findModuleByExports(
      m => m && m.aV && typeof m.aV.of === 'function',
      {
        knownModuleId: VIVALDI_COLLECTION_MODULE_ID,
      }
    )
    if (mod && mod.aV) {
      collectionModule = mod.aV
      return collectionModule
    }
    // Fallback for older versions
    collectionModule = findModuleByExports(
      m => typeof m.aV === 'function' && (typeof m.V_ === 'function' || typeof m.of === 'function'),
      {
        knownModuleId: VIVALDI_COLLECTION_MODULE_ID,
      }
    )
    return collectionModule
  }

  function getWorkspaceStore() {
    if (workspaceStore) return workspaceStore
    workspaceStore = findModuleByExports(
      m => 
        typeof m.getWorkspaces === 'function' && 
        typeof m.getActiveWorkspaceId === 'function' &&
        typeof m.addListener === 'function',
      {
        knownModuleIds: VIVALDI_WORKSPACE_STORE_MODULE_IDS,
        sourceKeywords: ['getWorkspaces', 'getActiveWorkspaceId'],
      }
    )
    return workspaceStore
  }

  function normalizeWorkspace(workspace) {
    if (!workspace || typeof workspace !== 'object') return null
    const id = Number(workspace.id)
    if (!Number.isFinite(id)) return null
    return {
      ...workspace,
      id,
      name: workspace.name || `Workspace ${id}`,
    }
  }

  return {
    async getWorkspaces() {
      // 1. Try Prefs (Guaranteed to be instantly updated by Vivaldi when workspaces change)
      const prefsApi = getPrefsApi()
      if (prefsApi && typeof prefsApi.get === 'function') {
        try {
          const workspaces = await promisifyChromeApi(prefsApi.get, 'vivaldi.workspaces.list')
          if (Array.isArray(workspaces) && workspaces.length > 0) {
            return workspaces.map(normalizeWorkspace).filter(Boolean)
          }
        } catch (e) {
          console.warn('[svb] prefs workspaces fetch failed:', e)
        }
      }

      // 2. Try native API
      const workspacesApi = typeof vivaldi !== 'undefined' && vivaldi.workspaces
      if (workspacesApi && typeof workspacesApi.getAll === 'function') {
        try {
          const workspaces = await promisifyChromeApi(workspacesApi.getAll)
          if (Array.isArray(workspaces) && workspaces.length > 0) {
            return workspaces.map(normalizeWorkspace).filter(Boolean)
          }
        } catch (e) {
          console.warn('[svb] native workspaces.getAll failed:', e)
        }
      }

      // 3. Fallback to internal WorkspaceStore
      const store = getWorkspaceStore()
      if (store) {
        try {
          const workspaces = store.getWorkspaces()
          if (Array.isArray(workspaces) && workspaces.length > 0) {
            return workspaces.map(normalizeWorkspace).filter(Boolean)
          }
        } catch (e) {
          console.warn('[svb] WorkspaceStore fetch failed:', e)
        }
      }

      return []
    },

    // Read the native active workspace id for a window. Returns a number,
    // null (no workspace active / default area), or undefined (store
    // unavailable — caller should fall back to legacy inference).
    getActiveWorkspaceId(windowId) {
      const store = getWorkspaceStore()
      if (!store || typeof store.getActiveWorkspaceId !== 'function') return undefined
      try {
        let numWindowId = windowId != null ? Number(windowId) : null
        if (!Number.isFinite(numWindowId) && typeof window !== 'undefined' && Number.isFinite(window.vivaldiWindowId)) {
          numWindowId = window.vivaldiWindowId
        }

        let id = numWindowId != null ? store.getActiveWorkspaceId(numWindowId) : undefined
        if (id === undefined && typeof store.getState === 'function') {
          const state = store.getState()
          const map = state && state.activeWorkspaces
          if (map instanceof Map) {
            if (numWindowId != null && map.has(numWindowId)) {
              id = map.get(numWindowId)
            } else if (map.size === 1) {
              id = map.values().next().value
            }
          }
        }
        return id == null ? null : Number(id)
      } catch (error) {
        return undefined
      }
    },

    async newTab(windowId, url, options = {}) {
      const actions = getPageActions()
      if (!actions || typeof actions.newTab !== 'function') return null
      const winId = windowId != null ? Number(windowId) : (typeof window !== 'undefined' ? window.vivaldiWindowId : null)
      if (winId == null) return null
      try {
        const tabId = await actions.newTab(winId, url || null, {
          index: Number.isFinite(options.index) ? options.index : undefined,
          workspaceId: options.workspaceId != null ? Number(options.workspaceId) : undefined,
          groupId: options.groupId || undefined,
        })
        return tabId || null
      } catch (error) {
        console.warn('[svb] PageActions.newTab failed:', error)
        return null
      }
    },

    async notifyActiveWorkspace(windowId, workspaceId) {
      const winId = windowId != null ? Number(windowId) : (typeof window !== 'undefined' ? window.vivaldiWindowId : null)
      if (winId == null) return false
      const wsId = workspaceId != null ? Number(workspaceId) : 0

      const tabsPrivate = (typeof vivaldi !== 'undefined' && vivaldi.tabsPrivate)
        || (getVivaldiMainView()?.vivaldi?.tabsPrivate)
      if (tabsPrivate && typeof tabsPrivate.notifyActiveWorkspace === 'function') {
        try {
          await promisifyChromeApi(tabsPrivate.notifyActiveWorkspace, winId, wsId)
        } catch (e) {
          console.warn('[svb] native notifyActiveWorkspace failed:', e)
        }
      }

      const actions = getPageActions()
      if (actions && typeof actions.setActiveWorkspace === 'function') {
        try {
          await actions.setActiveWorkspace(winId, wsId || undefined)
        } catch (e) {
          console.warn('[svb] native setActiveWorkspace failed:', e)
        }
      }
      return true
    },

    // Create a workspace via Vivaldi's own manager. It assigns the id, persists
    // it, and switches to the (empty) new workspace — same as native.
    async createWorkspace(name = 'New Workspace') {
      const manager = getWorkspaceManager()
      if (!manager || typeof manager.addWorkspace !== 'function') return false
      const store = getWorkspaceStore()
      let icon
      try {
        icon = store && typeof store.getRandomIcon === 'function'
          ? store.getRandomIcon()
          : (store && typeof store.getDefaultIcon === 'function' ? store.getDefaultIcon() : defaultWorkspaceIcon)
      } catch (error) {
        icon = defaultWorkspaceIcon
      }
      try {
        const beforeIds = new Set((store && typeof store.getWorkspaces === 'function' ? store.getWorkspaces() : []).map(w => Number(w.id)))
        const res = await manager.addWorkspace(name, icon)
        const after = store && typeof store.getWorkspaces === 'function' ? store.getWorkspaces() : []
        const created = after.find(w => !beforeIds.has(Number(w.id)))
          || (typeof res === 'number' ? { id: res, name } : (res && res.id ? res : null))
        return created || (typeof res === 'number' ? { id: res, name } : true)
      } catch (error) {
        console.warn('[svb] native addWorkspace failed', error)
        return false
      }
    },

    // Create with a caller-supplied id (used by "create workspace and move
    // tabs here"): dispatches the native create but does not move/activate.
    createWorkspaceWithId(workspaceId, name = 'New Workspace') {
      const id = Number(workspaceId)
      if (!Number.isFinite(id)) return false
      const manager = getWorkspaceManager()
      if (!manager || typeof manager.addWorkspaceWithId !== 'function') return false
      const store = getWorkspaceStore()
      let icon
      try {
        icon = store && typeof store.getRandomIcon === 'function'
          ? store.getRandomIcon()
          : (store && typeof store.getDefaultIcon === 'function' ? store.getDefaultIcon() : defaultWorkspaceIcon)
      } catch (error) {
        icon = defaultWorkspaceIcon
      }
      try {
        manager.addWorkspaceWithId(id, name, icon)
        return true
      } catch (error) {
        console.warn('[svb] native addWorkspaceWithId failed', error)
        return false
      }
    },

    // Delete via the native manager: it switches away if active, closes the
    // workspace's tabs, and removes it — exactly Vivaldi's "Delete Workspace".
    async deleteWorkspace(windowId, workspaceId) {
      const id = Number(workspaceId)
      if (!Number.isFinite(id)) return false
      const manager = getWorkspaceManager()
      if (!manager || typeof manager.removeWorkspace !== 'function') return false
      try {
        await manager.removeWorkspace(windowId, id)
        return true
      } catch (error) {
        console.warn('[svb] native removeWorkspace failed', error)
        return false
      }
    },

    // Switch the active workspace natively (works for empty workspaces). A null
    // workspaceId activates the "no workspace" default area.
    activateWorkspace(windowId, workspaceId) {
      const manager = getWorkspaceManager()
      if (!manager || typeof manager.activateWorkspaceByIndex !== 'function') return false
      try {
        if (workspaceId == null) {
          // Non-number index → native maps to the default (no workspace).
          manager.activateWorkspaceByIndex(windowId, null)
          return true
        }
        const id = Number(workspaceId)
        const store = getWorkspaceStore()
        const list = store && typeof store.getWorkspaces === 'function' ? store.getWorkspaces() : []
        const index = Array.isArray(list) ? list.findIndex(workspace => Number(workspace && workspace.id) === id) : -1
        if (index < 0) return false
        manager.activateWorkspaceByIndex(windowId, index)
        return true
      } catch (error) {
        console.warn('[svb] native activateWorkspace failed', error)
        return false
      }
    },

    setWorkspaceName(workspaceId, name) {
      const id = Number(workspaceId)
      if (!Number.isFinite(id)) return false
      const manager = getWorkspaceManager()
      if (!manager || typeof manager.setName !== 'function') return false
      try {
        manager.setName(id, name)
        return true
      } catch (error) {
        console.warn('[svb] native setName failed', error)
        return false
      }
    },

    async moveTabsToWorkspace(tabIds, workspaceId, windowId) {
      const ids = Array.isArray(tabIds) ? tabIds.map(Number).filter(Number.isFinite) : []
      if (ids.length === 0) return false
      const targetWs = (workspaceId != null && workspaceId !== '') ? Number(workspaceId) : undefined

      // 1. Try PageActions.moveToWorkspace if available
      const actions = getPageActions()
      const store = getPageStore()
      const collection = getCollectionModule()
      if (actions && typeof actions.moveToWorkspace === 'function' && store && typeof store.getPageById === 'function') {
        try {
          const pages = ids.map(id => store.getPageById(id)).filter(Boolean)
          if (pages.length > 0 && (pages.length === 1 || (collection && typeof collection.of === 'function'))) {
            const targetPages = pages.length === 1 ? pages[0] : collection.of(...pages)
            await actions.moveToWorkspace(targetPages, targetWs)
            return true
          }
        } catch (error) {
          console.warn('[svb] PageActions.moveToWorkspace failed, falling back to tabsPrivate.move:', error)
        }
      }

      // 2. Direct tabsPrivate.move fallback
      const tabsPrivate = (typeof vivaldi !== 'undefined' && vivaldi.tabsPrivate)
        || (getVivaldiMainView()?.vivaldi?.tabsPrivate)
      if (tabsPrivate && typeof tabsPrivate.move === 'function') {
        try {
          const moveOptions = {
            tabIds: ids,
            target: 'last',
            tweaks: ['do-not-reparent'],
            workspaceId: targetWs || 'window',
            debug: 'svb.moveTabsToWorkspace',
          }
          if (windowId != null) {
            moveOptions.windowId = Number(windowId)
          }
          await promisifyChromeApi(tabsPrivate.move, moveOptions)
          return true
        } catch (error) {
          console.warn('[svb] native tabsPrivate.move failed:', error)
        }
      }

      return false
    },

    async tileTabs(tabIds, layout) {
      const ids = Array.isArray(tabIds)
        ? tabIds.map(Number).filter(Number.isFinite)
        : []
      if (ids.length < 2) return null
      if (!['row', 'column', 'grid'].includes(layout)) return null

      const tiling = getTilingModule()
      const store = getPageStore()
      const collection = getCollectionModule()
      const tilePages = tiling && typeof tiling.Yb === 'function' ? tiling.Yb : null
      const pageStore = store && typeof store.getPageById === 'function' ? store : null
      const createCollection = (collection && (collection.aV || collection.of || collection.from)) || null

      if (!tilePages || !pageStore || !createCollection) {
        return null
      }

      const pages = ids
        .map(tabId => pageStore.getPageById(tabId))
        .filter(Boolean)

      if (pages.length < 2) return null

      const nativeTarget = typeof createCollection === 'function' 
        ? createCollection(pages) 
        : typeof createCollection.of === 'function'
          ? createCollection.of(...pages)
          : pages

      return tilePages(nativeTarget, layout, 'selection')
    },

    async detachTabsToNewWindow(tabIds) {
      const ids = Array.isArray(tabIds)
        ? tabIds.map(Number).filter(Number.isFinite)
        : []
      if (ids.length === 0) return false

      const actions = getPageActions()
      const store = getPageStore()
      const collection = getCollectionModule()
      
      const detachPage = actions && typeof actions.detachPage === 'function' ? actions.detachPage : null
      const getPageById = store && typeof store.getPageById === 'function' ? store.getPageById.bind(store) : null
      
      if (!detachPage || !getPageById || (ids.length > 1 && !collection)) {
        console.warn('[svb] bridge modules missing for detach:', { 
          hasActions: !!actions, 
          hasDetach: !!detachPage, 
          hasStore: !!store, 
          hasCollection: !!collection
        })
        return false
      }

      const pages = ids
        .map(tabId => getPageById(tabId))
        .filter(Boolean)

      if (pages.length !== ids.length) {
        console.warn('[svb] no native pages found for ids:', ids)
        return false
      }

      try {
        let nativeTarget
        if (pages.length === 1) {
          nativeTarget = pages[0]
        } else if (typeof collection.of === 'function') {
          // Vivaldi 8 uses P.aV.of(...pages)
          nativeTarget = collection.of(...pages)
        } else if (typeof collection.from === 'function') {
          nativeTarget = collection.from(pages)
        } else if (typeof collection === 'function') {
          nativeTarget = collection(pages)
        } else {
          nativeTarget = pages
        }

        await detachPage(nativeTarget)
        return true
      } catch (error) {
        console.error('[svb] native detachPage failed:', error)
        return false
      }
    },

    setSelectedTabs(tabIds) {
      const ids = Array.isArray(tabIds) ? tabIds.map(Number).filter(Number.isFinite) : []
      const actions = findModuleByExports(m => typeof m.setSelection === 'function') || getPageActions()
      const store = getPageStore()
      
      const setSelection = actions && typeof actions.setSelection === 'function' ? actions.setSelection : null
      const clearSelection = actions && typeof actions.clearSelection === 'function' ? actions.clearSelection : null
      const getPageById = store && typeof store.getPageById === 'function' ? store.getPageById.bind(store) : null

      const reduxStore = findModuleByExports(m => m && typeof m.getState === 'function' && typeof m.dispatch === 'function')

      if (!getPageById) return false

      try {
        // 1. Clear existing selection if possible as a safeguard.
        if (ids.length > 0) {
          const firstPage = getPageById(ids[0])
          if (firstPage && firstPage.windowId) {
            if (typeof clearSelection === 'function') {
              clearSelection(firstPage.windowId)
            } else if (reduxStore) {
              reduxStore.dispatch({ actionType: "PAGE_SELECTION_CLEAR", windowId: firstPage.windowId })
            }
          }
        }

        // 2. Apply new selection individually.
        ids.forEach((id, index) => {
          const page = getPageById(id)
          if (page) {
            if (setSelection) {
              setSelection(page, { multiSelect: false, addGroup: index > 0 })
            } else if (reduxStore) {
              reduxStore.dispatch({
                actionType: "PAGE_SELECTION_SET",
                page: page,
                multiSelect: false,
                addGroup: index > 0,
                excludeActive: false
              })
            }
          }
        })
        return true
      } catch (error) {
        console.error('[svb] setSelectedTabs failed:', error)
        return false
      }
    },

    onWorkspacesChanged(listener) {
        // 1. Try WorkspaceStore listener (Immediate updates)
        const store = getWorkspaceStore()
        if (store) {
          const wrapped = () => {
            listener(store.getWorkspaces())
          }
          if (typeof store.addListener === 'function') {
            store.addListener(wrapped)
            return () => store.removeListener(wrapped)
          } else if (typeof store.addChangeListener === 'function') {
            store.addChangeListener(wrapped)
            return () => store.removeChangeListener(wrapped)
          } else if (typeof store.subscribe === 'function') {
            const unsubscribe = store.subscribe(wrapped)
            return () => unsubscribe && unsubscribe()
          }
        }
  
        // 2. Fallback to Prefs listener
      const prefsApi = getPrefsApi()
      if (!prefsApi || typeof prefsApi.onChanged === 'undefined') return () => {}

      const wrapped = (path, value) => {
        if (path === workspacesPrefPath || path === 'vivaldi.workspaces.list' || path === 'vivaldi.workspaces') {
          listener(value)
        }
      }
      prefsApi.onChanged.addListener(wrapped)
      return () => prefsApi.onChanged.removeListener(wrapped)
    },
  }
}

module.exports = { createVivaldiBridge }

    },
    "adapters/tabs-api.js": function(require, module, exports) {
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

    },
    "adapters/theme.js": function(require, module, exports) {
function readCssVar(style, name) {
  return style.getPropertyValue(name).trim()
}

// Resolve any CSS color string (hex / named / rgb / hsl / var-resolved value)
// to {r,g,b,a} by letting the browser normalize it through a probe element.
function createColorParser() {
  const probe = document.createElement('span')
  probe.style.display = 'none'
  probe.style.position = 'absolute'
  document.documentElement.appendChild(probe)

  return function toRgb(value) {
    if (value == null) return null
    const input = String(value).trim()
    if (!input) return null

    // Sentinel lets us detect strings the browser rejects (it keeps the prior value).
    probe.style.color = 'rgb(1, 2, 3)'
    probe.style.color = input
    const computed = getComputedStyle(probe).color
    if (computed === 'rgb(1, 2, 3)' && input.replace(/\s+/g, '') !== 'rgb(1,2,3)') {
      return null
    }

    const match = computed.match(/rgba?\(([^)]+)\)/)
    if (!match) return null
    const parts = match[1].split(',').map(part => parseFloat(part.trim()))
    if (parts.length < 3 || parts.some(n => Number.isNaN(n))) return null
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 }
  }
}

function relativeLuminance({ r, g, b }) {
  const channel = value => {
    const v = value / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function contrastRatio(lumA, lumB) {
  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

function isTransparentColor(value) {
  if (!value) return true

  const normalized = String(value).trim().toLowerCase()
  if (!normalized) return true
  if (normalized === 'transparent') return true
  if (normalized === 'rgba(0, 0, 0, 0)' || normalized === 'rgba(0,0,0,0)') return true
  if (normalized === 'hsla(0, 0%, 0%, 0)' || normalized === 'hsla(0,0%,0%,0)') return true

  const rgbaMatch = normalized.match(/^rgba\((.+)\)$/)
  if (rgbaMatch) {
    const parts = rgbaMatch[1].split(',').map(part => part.trim())
    const alpha = Number(parts[3])
    if (!Number.isNaN(alpha) && alpha <= 0) return true
  }

  const hslaMatch = normalized.match(/^hsla\((.+)\)$/)
  if (hslaMatch) {
    const parts = hslaMatch[1].split(',').map(part => part.trim())
    const alpha = Number(parts[3])
    if (!Number.isNaN(alpha) && alpha <= 0) return true
  }

  return false
}

function firstUsable(values, fallback, options) {
  const { allowTransparent = false } = options || {}

  for (const value of values) {
    const normalized = value && String(value).trim()
    if (!normalized) continue
    if (!allowTransparent && isTransparentColor(normalized)) continue
    return normalized
  }
  return fallback
}

function setVar(style, name, value) {
  if (!value) return
  if (style.getPropertyValue(name) !== value) {
    style.setProperty(name, value)
  }
}

function createThemeAdapter(root) {
  const browserEl = document.querySelector('#browser')
  if (!browserEl) {
    return {
      start() {},
      apply() {},
    }
  }

  const browserStyle = () => getComputedStyle(browserEl)
  const toRgb = createColorParser()

  // Keep `fg` only if it reads clearly on `bg`; otherwise fall back to a
  // luminance-appropriate color. This is a no-op when the theme already
  // provides a contrasting foreground (e.g. the default dark theme).
  function pickReadableFg(bg, fg, minContrast, darkFallback, lightFallback) {
    const bgRgb = toRgb(bg)
    if (!bgRgb) return fg || lightFallback
    const bgLum = relativeLuminance(bgRgb)
    const fgRgb = toRgb(fg)
    if (fgRgb && contrastRatio(relativeLuminance(fgRgb), bgLum) >= minContrast) {
      return fg
    }
    return bgLum > 0.42 ? darkFallback : lightFallback
  }

  function resolveThemeValues() {
    const b = browserStyle()
    const isUnified = browserEl.classList.contains('unified-ui') || browserEl.classList.contains('unified-ui-transparent')
    const isTransparent = browserEl.classList.contains('unified-ui-transparent')
    const isAccOnTabs = browserEl.classList.contains('color-behind-tabs-on')
    const isTransparentTabs = browserEl.classList.contains('ui-transparent-tabs')
    const isTransparentTabbar = browserEl.classList.contains('transparent-tabbar')

    const tabbarWrapper = document.querySelector('.tabbar-wrapper')
    const panelGroup = document.querySelector('.panel-group')
    const tabsSubcontainer = document.querySelector('#tabs-subcontainer')
    const tabsContainer = document.querySelector('#tabs-container')
    const activeNativeTab = document.querySelector('#tabs-container .tab.active, #tabs-subcontainer .tab.active')
    const nativeTab = document.querySelector('#tabs-container .tab:not(.active), #tabs-subcontainer .tab:not(.active)')

    const tabbarWrapperStyle = tabbarWrapper ? getComputedStyle(tabbarWrapper) : null
    const panelStyle = panelGroup ? getComputedStyle(panelGroup) : null
    const subcontainerStyle = tabsSubcontainer ? getComputedStyle(tabsSubcontainer) : null
    const tabsContainerStyle = tabsContainer ? getComputedStyle(tabsContainer) : null
    const activeTabStyle = activeNativeTab ? getComputedStyle(activeNativeTab) : null
    const nativeTabStyle = nativeTab ? getComputedStyle(nativeTab) : null

    const browserBg = b.backgroundColor
    const browserFg = b.color
    const accentBgDark = readCssVar(b, '--colorAccentBgDark')
    const accentBgDarker = readCssVar(b, '--colorAccentBgDarker')
    const accentFg = readCssVar(b, '--colorAccentFg')
    const colorFg = readCssVar(b, '--colorFg')
    const colorBorderSubtle = readCssVar(b, '--colorBorderSubtle')
    const highlightBg = readCssVar(b, '--colorHighlightBg')
    const radius = readCssVar(b, '--radius') || readCssVar(b, '--radiusHalf')
    const currentRadius = readCssVar(b, '--currentRadius')
    const windowBg = readCssVar(b, '--colorWindowBg')

    const panelBg = firstUsable([
      isUnified && !isTransparent && windowBg,
      tabbarWrapperStyle && tabbarWrapperStyle.backgroundColor,
      panelStyle && panelStyle.backgroundColor,
      subcontainerStyle && subcontainerStyle.backgroundColor,
      tabsContainerStyle && tabsContainerStyle.backgroundColor,
      accentBgDark,
      browserBg,
    ], '#232629')

    const panelBorder = firstUsable([
      isUnified && 'transparent',
      colorBorderSubtle,
      tabbarWrapperStyle && tabbarWrapperStyle.borderColor,
      accentBgDarker,
      readCssVar(b, '--colorBorder'),
      'rgba(255,255,255,0.06)',
    ], 'rgba(255,255,255,0.06)', { allowTransparent: true })

    const panelFg = firstUsable([
      panelStyle && panelStyle.color,
      colorFg,
      browserFg,
    ], '#d8d8d8')

    const tabBg = firstUsable([
      nativeTabStyle && nativeTabStyle.backgroundColor,
      isUnified ? 'transparent' : panelBg,
    ], panelBg)

    const tabHoverBg = firstUsable([
      isUnified && readCssVar(b, '--colorBgAlphaHeavy'),
      readCssVar(b, '--colorBgInverser'),
      readCssVar(b, '--colorBgIntense'),
      'rgba(255,255,255,0.08)',
    ], 'rgba(255,255,255,0.08)', { allowTransparent: true })

    const activeTabBg = firstUsable([
      activeTabStyle && activeTabStyle.backgroundColor,
      isUnified && readCssVar(b, '--colorBgAlphaHeavier'),
      accentBgDark,
      tabBg,
    ], tabBg)

    const activeTabFg = firstUsable([
      activeTabStyle && activeTabStyle.color,
      accentFg,
      panelFg,
    ], panelFg)

    const accent = firstUsable([
      highlightBg,
      accentFg,
      '#47cfff',
    ], '#47cfff')

    const radiusValue = firstUsable([
      currentRadius,
      radius,
      '5px',
    ], '5px', { allowTransparent: true })

    // What the panel text visually sits on. In transparent / blur mode the
    // panel shows the window behind it, so panelBg (a theme surface color) is
    // the wrong luminance reference and can be dark while the real backdrop is
    // light. Prefer the window/browser background in that case.
    const referenceBg = firstUsable([
      isTransparent && windowBg,
      isTransparent && browserBg,
      panelBg,
      windowBg,
      browserBg,
    ], '#232629')

    // Guarantee readable text regardless of light/dark theme. In the default
    // dark theme the inherited colors already contrast, so these are no-ops.
    const panelFgReadable = pickReadableFg(referenceBg, panelFg, 4, '#1b1d21', '#dcdee0')
    const panelFgStrong = pickReadableFg(referenceBg, activeTabFg, 4.5, '#0f1216', '#f5f6f7')

    return {
      panelBg,
      panelBorder,
      panelFg: panelFgReadable,
      panelFgStrong,
      tabBg,
      tabHoverBg,
      activeTabBg,
      activeTabFg,
      accent,
      radiusValue,
      isUnified,
      isTransparent,
      isAccOnTabs,
      isTransparentTabs,
      isTransparentTabbar,
    }
  }

  function apply() {
    const vars = resolveThemeValues()
    const style = root.style

    setVar(style, '--svb-theme-panel-bg', vars.isTransparent ? 'transparent' : vars.panelBg)
    setVar(style, '--svb-theme-panel-border', vars.panelBorder)
    setVar(style, '--svb-theme-panel-fg', vars.panelFg)
    setVar(style, '--svb-theme-panel-fg-strong', vars.panelFgStrong)
    setVar(style, '--svb-theme-tab-bg', vars.tabBg)
    setVar(style, '--svb-theme-tab-hover-bg', vars.tabHoverBg)
    setVar(style, '--svb-theme-tab-active-bg', vars.activeTabBg)
    setVar(style, '--svb-theme-tab-active-fg', vars.activeTabFg)
    setVar(style, '--svb-theme-accent', vars.accent)
    setVar(style, '--svb-theme-radius', vars.radiusValue)

    root.classList.toggle('is-unified', vars.isUnified)
    root.classList.toggle('is-transparent', vars.isTransparent)
    root.classList.toggle('is-acc-on-tabs', vars.isAccOnTabs)
    root.classList.toggle('is-transparent-tabs', vars.isTransparentTabs)
    root.classList.toggle('is-transparent-tabbar', vars.isTransparentTabbar)
  }


  let observer = null
  let applyRafId = null

  function scheduleApply() {
    if (applyRafId !== null || typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') apply()
      return
    }
    applyRafId = window.requestAnimationFrame(() => {
      applyRafId = null
      apply()
    })
  }

  function start() {
    apply()

    observer = new MutationObserver(() => {
      scheduleApply()
    })

    observer.observe(browserEl, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    })
  }

  function dispose() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
    if (applyRafId !== null && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(applyRafId)
      applyRafId = null
    }
  }

  return { start, apply, dispose }
}

module.exports = { createThemeAdapter }

    },
    "adapters/layout.js": function(require, module, exports) {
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

    },
    "ui/pinned-grid.js": function(require, module, exports) {
// Read the full-width layout, even while the shell is collapsed. Visibility
// and translate do not affect these offsets or the space occupied by a row.
function syncPinnedGrid(grid) {
  const rows = new Map()
  const entries = Array.from(grid.children, node => ({
    node, left: node.offsetLeft, top: node.offsetTop,
  }))
  for (const entry of entries) {
    let row = rows.get(entry.top)
    if (!row) {
      row = { left: entry.left, representative: entry.node }
      rows.set(entry.top, row)
    }
    if (entry.node.classList.contains('is-active')) row.representative = entry.node
  }
  for (const { node, left, top } of entries) {
    const row = rows.get(top)
    node.dataset.stripVisible = String(node === row.representative)
    node.style.setProperty('--svb-strip-offset', `${row.left - left}px`)
  }
}

module.exports = { syncPinnedGrid }

    },
    "ui/workspace-strip.js": function(require, module, exports) {
// Calculates the translate offset for the active workspace icon in icon-strip mode
// so that it aligns seamlessly with the collapsed icon strip.
function syncWorkspaceStrip(bar) {
  if (!bar) return
  const scroller = bar.querySelector('.svb-workspaces__icons')
  if (!scroller) return
  const buttons = Array.from(scroller.querySelectorAll('.svb-workspace'))
  if (buttons.length === 0) return
  const first = buttons[0]
  const active = buttons.find(btn => btn.classList.contains('is-active')) || first
  const firstLeft = first.offsetLeft || 0
  const activeLeft = active.offsetLeft || 0
  const scrollLeft = scroller.scrollLeft || 0
  const offset = firstLeft - (activeLeft - scrollLeft)

  for (const btn of buttons) {
    if (btn === active) {
      btn.style.setProperty('--svb-strip-offset', `${offset}px`)
    } else {
      btn.style.removeProperty('--svb-strip-offset')
    }
  }
}

module.exports = { syncWorkspaceStrip }

    },
    "ui/render.js": function(require, module, exports) {
const { settingsStore } = require('../store/settings-store.js')
const { computeRoundedGuideMap } = require('../store/tree-selectors.js')
const { syncPinnedGrid } = require('./pinned-grid.js')
const { syncWorkspaceStrip } = require('./workspace-strip.js')
const { AI_PROVIDERS, getProviderConfig, fetchProviderModels } = require('../services/ai-api.js')

function getTabHoverTitle(tab, isActive) {
  let title = tab.title || ''
  const record = tab.vivExtData && typeof tab.vivExtData === 'object' && tab.vivExtData['svbTree']
  if (record && record.createdAt) {
    if (isActive) {
      title += '\n\nOpened: Just now (Active)'
    } else {
      const ageMs = Date.now() - Number(record.createdAt)
      const ageDays = Math.floor(ageMs / (1000 * 60 * 60 * 24))
      const ageHours = Math.floor((ageMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const ageMinutes = Math.floor((ageMs % (1000 * 60 * 60)) / (1000 * 60))
      title += '\n\nOpened: '
      if (ageDays > 0) title += `${ageDays}d `
      if (ageHours > 0) title += `${ageHours}h `
      if (ageDays === 0 && ageHours === 0) title += `${ageMinutes}m `
      title += 'ago'
    }
  }
  return title
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const TAB_COLOR_SWATCHES = {
  rose: 'hsl(350deg 72% 64%)',
  amber: 'hsl(34deg 92% 60%)',
  yellow: 'hsl(49deg 96% 58%)',
  green: 'hsl(142deg 52% 52%)',
  teal: 'hsl(179deg 48% 46%)',
  blue: 'hsl(211deg 82% 62%)',
  purple: 'hsl(268deg 66% 66%)',
  pink: 'hsl(319deg 72% 64%)',
}

function renderMenuIcon(name) {
  const paths = {
    top: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/><path d="M5 21h14"/>',
    bottom: '<path d="M12 5v14"/><path d="m5 12 7 7 7-7"/><path d="M5 3h14"/>',
    restore: '<path d="M5 8a6 6 0 1 1 1.8 4.3"/><path d="M5 4v4h4"/>',
    child: '<path d="M5 5h6v6H5z"/><path d="M11 8h4a4 4 0 0 1 4 4v1"/><path d="M16 11l3 3 3-3"/>',
    move: '<path d="M5 12h14"/><path d="M15 8l4 4-4 4"/>',
    window: '<path d="M4 6h16v12H4z"/><path d="M4 9h16"/>',
    workspace: '<path d="M5 5h6v6H5z"/><path d="M13 5h6v6h-6z"/><path d="M5 13h6v6H5z"/><path d="M13 13h6v6h-6z"/>',
    pin: '<path d="M8 4h8"/><path d="M10 4c.8 2.2.8 4.2 0 6l-3 4h10l-3-4c-.8-1.8-.8-3.8 0-6"/><path d="M12 14v6"/>',
    mute: '<path d="M4 10v4h3l4 3V7l-4 3H4z"/><path d="M16 9l4 6"/><path d="M20 9l-4 6"/>',
    duplicate: '<path d="M8 8h10v10H8z"/><path d="M5 15V5h10"/>',
    close: '<path d="M7 7l10 10"/><path d="M17 7 7 17"/>',
    add: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    rename: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    bookmark: '<path d="M6 5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V20l-6-3.5L6 20z"/>',
    folder: '<path d="M4 7h6l2 2h8v9H4z"/><path d="M4 7v11"/>',
    color: '<path d="M12 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/><path d="M19 15.5a2 2 0 1 1-4 0c0-1.4 2-3.8 2-3.8s2 2.4 2 3.8Z"/><path d="M8.5 18a1.5 1.5 0 1 1-3 0c0-1 1.5-2.9 1.5-2.9S8.5 17 8.5 18Z"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    settings: '<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    reload: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
    sleep: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  }
  return `<svg class="svb-menu__icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.workspace}</svg>`
}

function getActiveWorkspaceKey(state) {
  if (state.outsideWorkspace) return 'outside'
  return state.activeWorkspaceId == null ? 'none' : Number(state.activeWorkspaceId)
}

// Native workspace icons are either Vivaldi SVG markup or an emoji. Only a
// plain <svg> without scripts/handlers is inlined; anything else is text.
function renderWorkspaceIcon(icon, fallback) {
  const value = typeof icon === 'string' ? icon.trim() : ''
  if (/^<svg[\s>]/i.test(value) && !/<script|\son\w+\s*=|javascript:/i.test(value)) {
    return `<span class="svb-workspace__icon">${value}</span>`
  }
  if (value && !value.startsWith('<') && [...value].length <= 4) {
    return `<span class="svb-workspace__icon svb-workspace__icon--text">${escapeHtml(value)}</span>`
  }
  return `<span class="svb-workspace__icon">${renderMenuIcon(fallback)}</span>`
}

function getWorkspaceBarEntries(state) {
  const workspaces = Array.isArray(state.workspaces) ? state.workspaces : []
  const activeKey = getActiveWorkspaceKey(state)
  const entries = []

  if (state.hasTabsOutsideWorkspace) {
    entries.push({ id: '', name: 'Default', icon: null, fallback: 'window', isActive: activeKey === 'outside' || activeKey === 'none' })
  }

  for (const workspace of workspaces) {
    const id = Number(workspace.id)
    if (!Number.isFinite(id)) continue
    entries.push({ id, name: workspace.name || `Workspace ${id}`, icon: workspace.icon, fallback: 'workspace', isActive: activeKey === id })
  }

  return entries
}

// Workspace switcher, modeled on Vivaldi's own workspace popup: a single
// horizontally scrolling row of icon buttons (the "+" stays pinned at the
// end), with a full-width title line underneath naming the active workspace
// (or the one under the pointer).
// Hidden when there are no workspaces, so single-workspace users see no
// extra chrome.
function renderWorkspaceBar(state, creating, renamingId) {
  const workspaces = Array.isArray(state.workspaces) ? state.workspaces : []
  if (workspaces.length === 0 && !creating) return ''

  const entries = getWorkspaceBarEntries(state)
  const active = entries.find(entry => entry.isActive) || null

  const buttons = entries.map(entry => `<button class="svb-workspace${entry.isActive ? ' is-active' : ''}" data-role="switch-workspace" data-workspace-id="${entry.id}" data-workspace-name="${escapeHtml(entry.name)}" title="${escapeHtml(entry.name)}" aria-label="${escapeHtml(entry.name)}">${renderWorkspaceIcon(entry.icon, entry.fallback)}</button>`)
  const addButton = `<button class="svb-workspace svb-workspace--add" data-role="create-workspace" data-workspace-name="New workspace" title="New workspace" aria-label="New workspace">${renderMenuIcon('add')}</button>`

  // While naming/renaming, the title line becomes the input so the field is
  // full-width and never scrolls the panel.
  let titleLine
  if (creating || renamingId != null) {
    let value = ''
    if (renamingId != null) {
      const target = workspaces.find(workspace => Number(workspace.id) === Number(renamingId))
      value = target ? (target.name || '') : ''
    }
    titleLine = `<input class="svb-workspace__input" data-role="workspace-name-input" placeholder="Workspace name" spellcheck="false" maxlength="60" value="${escapeHtml(value)}">`
  } else {
    const activeName = active ? active.name : ''
    titleLine = `<div class="svb-workspaces__title" data-active-name="${escapeHtml(activeName)}">${escapeHtml(activeName)}</div>`
  }

  return `<div class="svb-workspaces__row"><div class="svb-workspaces__icons">${buttons.join('')}</div>${addButton}</div>${titleLine}`
}

function workspaceBarSignature(state, creating, renamingId) {
  const workspaces = Array.isArray(state.workspaces) ? state.workspaces : []
  if (workspaces.length === 0 && !creating) return ''
  return [
    creating ? 'creating' : '',
    renamingId != null ? `rename:${renamingId}` : '',
    getActiveWorkspaceKey(state),
    state.hasTabsOutsideWorkspace ? 'd' : '',
    ...workspaces.map(workspace => `${workspace.id}:${workspace.name || ''}:${workspace.icon || ''}`),
  ].join('|')
}

// Right-click menu for a workspace chip. Delete closes the workspace's tabs
// (matching Vivaldi's native "Delete Workspace").
function renderWorkspaceMenu(state, menu) {
  if (!menu) return ''
  const workspaces = Array.isArray(state.workspaces) ? state.workspaces : []
  const workspace = workspaces.find(ws => Number(ws.id) === Number(menu.workspaceId)) || null
  const name = workspace ? (workspace.name || `Workspace ${workspace.id}`) : `Workspace ${menu.workspaceId}`
  const menuX = Math.max(4, menu.x)
  const menuY = Math.max(4, menu.y)

  return `
    <div class="svb-menu" style="left:${menuX}px;top:${menuY}px" data-workspace-id="${escapeHtml(String(menu.workspaceId))}" role="menu">
      ${renderContextMenuItem({ action: 'rename-workspace', icon: 'rename', label: `Rename "${name}"`, workspaceId: Number(menu.workspaceId) })}
      <div class="svb-menu__separator"></div>
      ${renderContextMenuItem({ action: 'delete-workspace', icon: 'close', label: `Delete "${name}"`, danger: true, workspaceId: Number(menu.workspaceId) })}
    </div>
  `
}

function renderContextMenuItem(options) {
  const {
    action,
    icon,
    iconHtml,
    label,
    disabled = false,
    danger = false,
    submenu = '',
    workspaceId,
    bookmarkTreeId,
  } = options
  const attrs = [
    'class="svb-menu__item' + (danger ? ' is-danger' : '') + (disabled ? ' is-disabled' : '') + (submenu ? ' has-submenu' : '') + '"',
    disabled ? 'aria-disabled="true"' : '',
    action ? `data-role="context-menu-action" data-action="${escapeHtml(action)}"` : '',
    workspaceId !== undefined && workspaceId !== null ? `data-workspace-id="${escapeHtml(String(workspaceId))}"` : '',
    bookmarkTreeId != null ? `data-bookmark-tree-id="${escapeHtml(bookmarkTreeId)}"` : '',
  ].filter(Boolean).join(' ')
  const tag = submenu ? 'div' : 'button'
  const type = tag === 'button' ? ' type="button"' : ''

  const iconMarkup = iconHtml || renderMenuIcon(icon)

  return `
    <${tag} ${attrs}${type}>
      ${iconMarkup}
      <span class="svb-menu__label">${escapeHtml(label)}</span>
      ${submenu ? `${renderMenuIcon('chevron')}<span class="svb-menu__submenu">${submenu}</span>` : ''}
    </${tag}>
  `
}

function renderContextMenuColorItem(colorKey, label, currentColorKey) {
  const swatch = colorKey ? TAB_COLOR_SWATCHES[colorKey] : 'transparent'
  const currentClass = currentColorKey === colorKey ? ' is-current' : ''
  const swatchClass = colorKey ? '' : ' is-clear'

  return `
    <button
      class="svb-menu__item svb-menu__item--color${currentClass}"
      type="button"
      data-role="context-menu-action"
      data-action="set-color"
      data-color-key="${escapeHtml(colorKey || '')}"
    >
      <span class="svb-menu__swatch${swatchClass}" style="--svb-menu-swatch:${escapeHtml(swatch)}"></span>
      <span class="svb-menu__label">${escapeHtml(label)}</span>
    </button>
  `
}

function renderSavedTreeMenuItem(tree) {
  const treeId = tree && tree.id != null ? String(tree.id) : ''
  const title = tree && tree.title ? tree.title : 'Saved Tree'

  return `
    <div class="svb-menu__saved-tree">
      <button
        class="svb-menu__item svb-menu__saved-tree-open"
        type="button"
        data-role="context-menu-action"
        data-action="open-saved-tree"
        data-bookmark-tree-id="${escapeHtml(treeId)}"
      >
        ${renderMenuIcon('folder')}
        <span class="svb-menu__label">${escapeHtml(title)}</span>
      </button>
      <button
        class="svb-menu__saved-tree-delete"
        type="button"
        title="Delete saved tree"
        data-role="context-menu-action"
        data-action="delete-saved-tree"
        data-bookmark-tree-id="${escapeHtml(treeId)}"
      >
        ×
      </button>
    </div>
  `
}

function hasHibernateableTarget(tab, state, selectedCount) {
  if (!tab) return false
  const pinnedTabs = Array.isArray(state && state.pinnedTabs) ? state.pinnedTabs : []
  const regularTabs = Array.isArray(state && state.tabs) ? state.tabs : []
  const allTabs = pinnedTabs.concat(regularTabs)
  const tabsById = new Map(allTabs.map(t => [t.id, t]))
  const treeItems = Array.isArray(state && state.treeTabs) ? state.treeTabs : []
  const treeItemById = new Map(treeItems.map(item => [item.id, item]))
  const selectedIds = Array.isArray(state && state.selectedIds) ? state.selectedIds : []

  const baseIds = selectedCount > 1 && selectedIds.includes(tab.id)
    ? selectedIds
    : [tab.id]

  const childrenByParentNodeId = new Map()
  for (const t of regularTabs) {
    const svbTree = t && t.vivExtData && typeof t.vivExtData === 'object' ? t.vivExtData.svbTree : null
    const parentNodeId = svbTree && typeof svbTree.parentNodeId === 'string' ? svbTree.parentNodeId : null
    if (!parentNodeId) continue
    if (!childrenByParentNodeId.has(parentNodeId)) childrenByParentNodeId.set(parentNodeId, [])
    childrenByParentNodeId.get(parentNodeId).push(t)
  }

  for (const id of baseIds) {
    const rootTab = tabsById.get(id) || (id === tab.id ? tab : null)
    if (!rootTab) continue
    if (selectedCount <= 1 && rootTab.active) continue

    const item = treeItemById.get(id)
    const rootSvb = rootTab.vivExtData && typeof rootTab.vivExtData === 'object' ? rootTab.vivExtData.svbTree : null
    const isCollapsed = !!(item ? item.collapsed : (rootSvb && rootSvb.collapsed))

    if (!isCollapsed) {
      if (!rootTab.active && !rootTab.discarded) return true
      continue
    }

    const queue = [rootTab]
    const visited = new Set()
    while (queue.length > 0) {
      const current = queue.shift()
      if (!current || visited.has(current.id)) continue
      visited.add(current.id)
      if (!current.active && !current.discarded) return true
      const svb = current.vivExtData && typeof current.vivExtData === 'object' ? current.vivExtData.svbTree : null
      const nodeId = svb && typeof svb.nodeId === 'string' ? svb.nodeId : null
      if (nodeId && childrenByParentNodeId.has(nodeId)) {
        for (const child of childrenByParentNodeId.get(nodeId)) {
          queue.push(child)
        }
      }
    }
  }

  return false
}

function renderContextMenu(tab, state, contextMenu) {
  if (!contextMenu || !tab) return ''
  const selectedIds = Array.isArray(state.selectedIds) ? state.selectedIds : []
  const selectedCount = selectedIds.includes(tab.id) ? selectedIds.length : 1
  const isFolder = tab && tab.vivExtData && tab.vivExtData.isFolder
  const isPinnedFolder = isFolder && tab.vivExtData.pinnedFolder
  const closeLabel = selectedCount > 1 ? 'Close Selected Tabs' : 'Close Tab'
  const pinLabel = isFolder 
    ? (isPinnedFolder ? 'Unpin Folder' : 'Pin Folder')
    : (tab.pinned ? 'Unpin Tab' : 'Pin Tab')
  const muteLabel = tab.muted ? 'Unmute Tab' : 'Mute Tab'
  const currentColorKey = selectedCount === 1
    && tab.vivExtData
    && typeof tab.vivExtData.tabColor === 'string'
    && TAB_COLOR_SWATCHES[tab.vivExtData.tabColor]
      ? tab.vivExtData.tabColor
      : ''
  const isPinned = !!tab.pinned
  const hasChildren = Array.isArray(state.treeTabs)
    && state.treeTabs.some(item => item && item.id === tab.id && item.hasChildren)
  const workspaceEntries = getWorkspaceBarEntries(state)
  const workspaceItems = workspaceEntries.map(entry => renderContextMenuItem({
    action: 'move-workspace',
    iconHtml: renderWorkspaceIcon(entry.icon, entry.fallback),
    label: entry.name,
    workspaceId: entry.id,
    disabled: entry.isActive,
  })).join('')

  const isTopMode = (settingsStore.get('newTabPlacement') || 'bottom') === 'top'
  const moveSubmenu = `
    ${renderContextMenuItem({ action: 'move-top', icon: 'top', label: selectedCount > 1 ? `Move ${selectedCount} Tabs to Top` : 'Top of Tree', disabled: isPinned })}
    ${renderContextMenuItem({ action: 'move-bottom', icon: 'bottom', label: selectedCount > 1 ? `Move ${selectedCount} Tabs to Bottom` : 'Bottom of Tree', disabled: isPinned })}
    <div class="svb-menu__separator"></div>
    ${renderContextMenuItem({ action: 'move-window', icon: 'window', label: 'New Window' })}
    <div class="svb-menu__separator"></div>
    ${workspaceItems || '<div class="svb-menu__empty">No Workspaces</div>'}
    ${renderContextMenuItem({ action: 'move-new-workspace', icon: 'add', label: 'New Workspace' })}
  `
  const colorSubmenu = `
    ${renderContextMenuColorItem('rose', 'Rose', currentColorKey)}
    ${renderContextMenuColorItem('amber', 'Amber', currentColorKey)}
    ${renderContextMenuColorItem('yellow', 'Yellow', currentColorKey)}
    ${renderContextMenuColorItem('green', 'Green', currentColorKey)}
    ${renderContextMenuColorItem('teal', 'Teal', currentColorKey)}
    ${renderContextMenuColorItem('blue', 'Blue', currentColorKey)}
    ${renderContextMenuColorItem('purple', 'Purple', currentColorKey)}
    ${renderContextMenuColorItem('pink', 'Pink', currentColorKey)}
    <div class="svb-menu__separator"></div>
    ${renderContextMenuColorItem('', 'Clear Color', currentColorKey)}
  `
  const hibernateLabel = selectedCount > 1 ? `Selected Tabs (${selectedCount})` : 'This Tab'
  const hibernateDisabled = !hasHibernateableTarget(tab, state, selectedCount)
  const hibernateSubmenu = `
    ${renderContextMenuItem({ action: 'hibernate', icon: 'sleep', label: hibernateLabel, disabled: hibernateDisabled })}
    ${renderContextMenuItem({ action: 'hibernate-active', icon: 'sleep', label: 'Active Tab' })}
    ${renderContextMenuItem({ action: 'hibernate-other', icon: 'sleep', label: 'Other Tabs' })}
  `
  const savedTrees = Array.isArray(state.savedBookmarkTrees) ? state.savedBookmarkTrees : []
  const savedTreeSubmenu = savedTrees.map(renderSavedTreeMenuItem).join('')
  const copyLabelSuffix = selectedCount > 1 ? ` (${selectedCount})` : ''
  const copySubmenu = `
    ${renderContextMenuItem({ action: 'copy-url', icon: 'link', label: `Copy URL${copyLabelSuffix}` })}
    ${renderContextMenuItem({ action: 'copy-title', icon: 'type', label: `Copy Title${copyLabelSuffix}` })}
    ${renderContextMenuItem({ action: 'copy-markdown', icon: 'code', label: `Copy as Markdown Link${copyLabelSuffix}` })}
  `
  const menuX = Math.max(4, contextMenu.x)
  const menuY = Math.max(4, contextMenu.y)

  const folderMenu = `
    ${renderContextMenuItem({ action: 'new-folder-child', icon: 'child', label: 'New Child Folder', disabled: isPinned })}
    ${renderContextMenuItem({ action: 'new-folder-sibling', icon: 'add', label: 'New Sibling Folder', disabled: isPinned })}
    ${renderContextMenuItem({ action: 'new-folder-above', icon: 'add', label: 'New Folder Above', disabled: isPinned })}
  `

  return `
    <div
      class="svb-menu"
      style="left:${menuX}px;top:${menuY}px"
      data-tab-id="${tab.id}"
      role="menu"
    >
      ${renderContextMenuItem({ action: 'reload', icon: 'reload', label: 'Reload' })}
      ${renderContextMenuItem({ action: 'restore-closed', icon: 'restore', label: 'Reopen Last Closed Tab' })}
      ${renderContextMenuItem({ action: 'new-child', icon: 'child', label: 'New Child Tab', disabled: isPinned })}
      ${renderContextMenuItem({ action: 'new-sibling', icon: 'add', label: 'New Sibling Tab Below', disabled: isPinned })}
      ${renderContextMenuItem({ icon: 'folder', label: 'New Folder...', submenu: folderMenu, disabled: isPinned })}
      ${renderContextMenuItem({ icon: 'copy', label: 'Copy', submenu: copySubmenu })}
      <div class="svb-menu__separator"></div>
      ${renderContextMenuItem({ action: 'bookmark-tab', icon: 'bookmark', label: 'Bookmark Tab' })}
      ${renderContextMenuItem({ action: 'save-tree-bookmark', icon: 'bookmark', label: 'Save Tree as Bookmark', disabled: isPinned || !hasChildren })}
      ${renderContextMenuItem({ icon: 'folder', label: 'Open Saved Tree', submenu: savedTreeSubmenu || '<div class="svb-menu__empty">No Saved Trees</div>' })}
      <div class="svb-menu__separator"></div>
      ${renderContextMenuItem({
        action: isTopMode ? 'move-top' : 'move-bottom',
        icon: isTopMode ? 'top' : 'bottom',
        label: isTopMode
          ? (selectedCount > 1 ? `Move ${selectedCount} Tabs to Top` : 'Move to Top')
          : (selectedCount > 1 ? `Move ${selectedCount} Tabs to Bottom` : 'Move to Bottom'),
        disabled: isPinned,
      })}
      ${renderContextMenuItem({ icon: 'move', label: 'Move to', submenu: moveSubmenu })}
      <div class="svb-menu__separator"></div>
      ${renderContextMenuItem({ action: 'toggle-pin', icon: 'pin', label: pinLabel })}
      ${renderContextMenuItem({ action: 'toggle-mute', icon: 'mute', label: muteLabel })}
      ${renderContextMenuItem({ icon: 'sleep', label: 'Hibernate', submenu: hibernateSubmenu })}
      ${renderContextMenuItem({ icon: 'color', label: 'Set Color', submenu: colorSubmenu })}
      ${renderContextMenuItem({ action: 'duplicate', icon: 'duplicate', label: 'Duplicate' })}
      ${renderContextMenuItem({ action: 'rename', icon: 'rename', label: 'Rename', disabled: isPinned })}
      <div class="svb-menu__separator"></div>
      ${renderContextMenuItem({ action: 'close', icon: 'close', label: closeLabel, danger: true, disabled: !state.canCloseVisibleTabs })}
      ${renderContextMenuItem({ action: 'close-other', icon: 'close', label: 'Close Other Tabs', danger: true })}
      ${renderContextMenuItem({ action: 'close-below', icon: 'close', label: 'Close Tabs Below', danger: true })}
      ${renderContextMenuItem({ action: 'close-above', icon: 'close', label: 'Close Tabs Above', danger: true })}
    </div>
  `
}

function renderExpander(item) {
  if (!item || !item.hasChildren) return ''

  return `
    <span
      class="svb-tab__exp${item.collapsed ? ' is-collapsed' : ''}"
      data-role="toggle-collapse"
      data-tab-id="${item.id}"
      aria-hidden="true"
    >
      <svg class="svb-tab__exp-icon" viewBox="0 0 16 16" aria-hidden="true">
        <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="m3.17 6.73.66-1.13L8 9.3l4.17-3.7.66 1.13L8 11.03l-4.83-4.3Z"></path>
      </svg>
    </span>
  `
}

function renderChildCount(item) {
  const branchCount = item && item.subtreeSize ? Math.max(0, item.subtreeSize - 1) : 0
  if (!item || !item.hasChildren || !item.collapsed || !branchCount) return ''
  return `<span class="svb-tab__child-count" data-role="toggle-collapse" data-tab-id="${item.id}" aria-hidden="true" style="cursor:pointer;" title="Click to expand">${branchCount}</span>`
}

function renderDropIndicator(dropPosition) {
  if (!dropPosition) return ''
  return `<span class="svb-tab__drop-indicator is-${dropPosition}" aria-hidden="true"></span>`
}

function renderAddButton(tabId) {
  return `<span class="svb-tab__add" data-role="create-child-tab" data-tab-id="${tabId}" title="New child tab">+</span>`
}

function renderTreeGuides(item, treeLineStyle = 'classic', roundedGuides = null) {
  if (!item) return ''
  if (treeLineStyle === 'rounded') {
    const segments = roundedGuides ? roundedGuides.get(item.id) : null
    if (!segments || !segments.length) return ''
    const nodes = segments
      .map(seg => `<span class="svb-tab__guide svb-tab__guide--rounded is-${seg.kind}${seg.lit ? ' is-lit' : ''}" style="--svb-guide-level:${seg.level}" aria-hidden="true"></span>`)
      .join('')
    return `
    <span class="svb-tab__guides is-rounded" aria-hidden="true">
      ${nodes}
    </span>
  `
  }

  const branchGuide = item.hasChildren && !item.collapsed && item.visibleBranchSize > 1
    ? `<span class="svb-tab__guide svb-tab__guide--branch" style="--svb-guide-level:${item.depth};--svb-guide-branch-size:${item.visibleBranchSize}" aria-hidden="true"></span>`
    : ''
  if (!branchGuide) return ''

  return `
    <span class="svb-tab__guides" aria-hidden="true">
      ${branchGuide}
    </span>
  `
}

function findDirectChild(parent, selector) {
  return Array.from(parent.children).find(child => child.matches(selector)) || null
}

function syncOptionalDirectChild(parent, selector, html, insertBeforeNode = null) {
  const current = findDirectChild(parent, selector)
  if (!html) {
    if (current) current.remove()
    return null
  }

  const nextNode = createNodeFromHtml(html)
  if (!current) {
    parent.insertBefore(nextNode, insertBeforeNode)
    return nextNode
  }

  if (current.outerHTML !== nextNode.outerHTML) {
    current.replaceWith(nextNode)
    return nextNode
  }

  return current
}

function syncTabLeadIcon(lead, tab) {
  const current = Array.from(lead.children).find(child => child.matches('.svb-tab__spinner, .svb-tab__favicon'))
    
  if (tab.vivExtData && tab.vivExtData.isFolder) {
    let actualColorKey = tab.vivExtData.tabColor || tab.vivExtData.folderColor
    const folderColor = actualColorKey && TAB_COLOR_SWATCHES[actualColorKey]
      ? TAB_COLOR_SWATCHES[actualColorKey]
      : 'currentColor'
    const isPinnedFolder = !!tab.vivExtData.pinnedFolder
    const pinBadge = isPinnedFolder
      ? `<span class="svb-tab__pinned-badge" title="Pinned Folder"><svg class="svb-small-pin-icon" viewBox="0 0 16 16" width="9" height="9" fill="currentColor"><path d="M4.5 1.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H10v3.25l1.854 2.78a.5.5 0 0 1-.416.72h-2.938v5.25a.5.5 0 0 1-1 0V8.75H4.562a.5.5 0 0 1-.416-.72L6 5.25V2h-1a.5.5 0 0 1-.5-.5z"/></svg></span>`
      : ''

    const hasBadge = !!(current && current.querySelector('.svb-tab__pinned-badge'))

    if (current && current.matches('.svb-tab__favicon.is-folder') && hasBadge === isPinnedFolder) {
      current.style.color = folderColor
      return current
    }

    const folderIcon = createNodeFromHtml(`
      <span class="svb-tab__favicon is-folder" style="color: ${folderColor};">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
        </svg>
        ${pinBadge}
      </span>
    `)
    if (current) current.replaceWith(folderIcon)
    else lead.appendChild(folderIcon)
    return folderIcon
  }

  if (tab.loading) {
    if (current && current.matches('.svb-tab__spinner')) return current

    const spinner = createNodeFromHtml('<span class="svb-tab__spinner" aria-hidden="true"></span>')
    if (current) current.replaceWith(spinner)
    else lead.appendChild(spinner)
    return spinner
  }

  if (tab.favIconUrl) {
    if (current && current.matches('img.svb-tab__favicon')) {
      if (current.getAttribute('src') !== tab.favIconUrl) {
        current.setAttribute('src', tab.favIconUrl)
      }
      current.setAttribute('alt', '')
      current.className = 'svb-tab__favicon'
      return current
    }

    const favicon = createNodeFromHtml(`<img class="svb-tab__favicon" src="${escapeHtml(tab.favIconUrl)}" alt="">`)
    if (current) current.replaceWith(favicon)
    else lead.appendChild(favicon)
    return favicon
  }

  if (current && current.matches('.svb-tab__favicon--fallback')) {
    current.className = 'svb-tab__favicon svb-tab__favicon--fallback'
    return current
  }

  const fallback = createNodeFromHtml('<span class="svb-tab__favicon svb-tab__favicon--fallback"></span>')
  if (current) current.replaceWith(fallback)
  else lead.appendChild(fallback)
  return fallback
}

function renderTabBadgeIcon(name) {
  const paths = {
    audio: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mute: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  }
  return `<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;">${paths[name]}</svg>`
}

function renderTabBadge(tab) {
  if (tab.muted) {
    return `<span class="svb-tab__badge" data-role="toggle-mute" data-tab-id="${tab.id}" title="Unmute tab">${renderTabBadgeIcon('mute')}</span>`
  }
  if (tab.audible) {
    return `<span class="svb-tab__badge" data-role="toggle-mute" data-tab-id="${tab.id}" title="Mute tab">${renderTabBadgeIcon('audio')}</span>`
  }
  return ''
}

function syncTabContent(content, tab, editing, item) {
  if (editing) {
    let input = findDirectChild(content, '.svb-tab__title-input')
    if (!input) {
      content.innerHTML = `<input class="svb-tab__title-input" data-role="rename-input" data-tab-id="${tab.id}" value="${escapeHtml(tab.title)}" spellcheck="false">`
      input = findDirectChild(content, '.svb-tab__title-input')
    }

    if (input) {
      const desiredValue = String(tab.title || '')
      input.setAttribute('data-tab-id', String(tab.id))
      if (input.value !== desiredValue && document.activeElement !== input) {
        input.value = desiredValue
      }
    }

    const badge = findDirectChild(content, '.svb-tab__badge')
    if (badge) badge.remove()
    return
  }

  let titleNode = findDirectChild(content, '.svb-tab__title')
  if (!titleNode) {
    content.innerHTML = '<span class="svb-tab__title"></span>'
    titleNode = findDirectChild(content, '.svb-tab__title')
  }
  
  let displayTitle = tab.title

  if (titleNode && titleNode.textContent !== displayTitle) {
    titleNode.textContent = displayTitle
  }

  syncOptionalDirectChild(content, '.svb-tab__badge', renderTabBadge(tab), null)
}

function getTabVisualStyle(tab) {
  const styles = []
  const tiling = tab && tab.vivExtData && tab.vivExtData.tiling
  const tileId = tiling && tiling.id ? String(tiling.id) : ''
  const tabColorKey = tab && tab.vivExtData && (typeof tab.vivExtData.tabColor === 'string' ? tab.vivExtData.tabColor : (typeof tab.vivExtData.folderColor === 'string' ? tab.vivExtData.folderColor : ''))
  const tabColor = tabColorKey && TAB_COLOR_SWATCHES[tabColorKey] ? TAB_COLOR_SWATCHES[tabColorKey] : ''

  if (tabColor) {
    styles.push(`--svb-tab-color:${tabColor}`)
  }

  if (!tileId) {
    return styles.join(';')
  }

  const palette = [
    { h: 210, s: 60, l: 62 },
    { h: 155, s: 48, l: 56 },
    { h: 28, s: 68, l: 60 },
    { h: 286, s: 44, l: 62 },
    { h: 350, s: 58, l: 62 },
    { h: 48, s: 72, l: 58 },
    { h: 188, s: 54, l: 58 },
    { h: 118, s: 40, l: 58 },
  ]

  let hash = 0
  for (let index = 0; index < tileId.length; index += 1) {
    hash = ((hash << 5) - hash + tileId.charCodeAt(index)) | 0
  }

  const swatch = palette[Math.abs(hash) % palette.length]
  styles.push(`--svb-tile-accent:hsl(${swatch.h}deg ${swatch.s}% ${swatch.l}%)`)
  return styles.join(';')
}

function getDropPositionForEvent(tabButton, event) {
  const rect = tabButton.getBoundingClientRect()
  const offsetY = event.clientY - rect.top
  const zone = rect.height * 0.25

  if (offsetY < zone) return 'before'
  if (offsetY > rect.height - zone) return 'after'
  return 'inside'
}

function getTabVisualState(tabId, item, visualState) {
  const activeTabId = visualState && Number.isFinite(visualState.activeTabId) ? visualState.activeTabId : null
  const selectedIdSet = visualState && visualState.selectedIdSet ? visualState.selectedIdSet : null
  const draggedIdSet = visualState && visualState.draggedIdSet ? visualState.draggedIdSet : null
  const dropTargetId = visualState ? visualState.dropTargetId : null
  const dropPosition = visualState ? visualState.dropPosition : null
  return {
    isActive: activeTabId != null && tabId === activeTabId,
    isSelected: !!(selectedIdSet && selectedIdSet.has(tabId)),
    isDragging: !!(draggedIdSet && draggedIdSet.has(tabId)),
    isDropTarget: Number.isFinite(dropTargetId) && dropTargetId === tabId,
    dropPosition: Number.isFinite(dropTargetId) && dropTargetId === tabId ? dropPosition : (item && item.dropPosition ? item.dropPosition : null),
  }
}

function renderTab(tab, compact, canClose, item, editing = false, visualState = null, treeLineStyle = 'classic', roundedGuides = null) {
  let icon = ''
  if (tab.vivExtData && tab.vivExtData.isFolder) {
    let actualColorKey = tab.vivExtData.tabColor || tab.vivExtData.folderColor
    const folderColor = actualColorKey && TAB_COLOR_SWATCHES[actualColorKey]
      ? TAB_COLOR_SWATCHES[actualColorKey]
      : 'currentColor'
    const isPinnedFolder = !!tab.vivExtData.pinnedFolder
    const pinBadge = isPinnedFolder
      ? `<span class="svb-tab__pinned-badge" title="Pinned Folder"><svg class="svb-small-pin-icon" viewBox="0 0 16 16" width="9" height="9" fill="currentColor"><path d="M4.5 1.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1H10v3.25l1.854 2.78a.5.5 0 0 1-.416.72h-2.938v5.25a.5.5 0 0 1-1 0V8.75H4.562a.5.5 0 0 1-.416-.72L6 5.25V2h-1a.5.5 0 0 1-.5-.5z"/></svg></span>`
      : ''
    icon = `
      <span class="svb-tab__favicon is-folder" style="color: ${folderColor};">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
        </svg>
        ${pinBadge}
      </span>
    `
  } else {
    icon = tab.loading
      ? `<span class="svb-tab__spinner" aria-hidden="true"></span>`
      : tab.favIconUrl
        ? `<img class="svb-tab__favicon" src="${escapeHtml(tab.favIconUrl)}" alt="">`
        : `<span class="svb-tab__favicon svb-tab__favicon--fallback"></span>`
  }

  const media = renderTabBadge(tab)

  const hasClose = !compact && canClose
  const hasAdd = !compact
  const rowVisualState = getTabVisualState(tab.id, item, visualState)
  const discardedClass = tab.discarded ? ' is-discarded' : ''
  const tiling = tab.vivExtData && tab.vivExtData.tiling
  const isTiled = !!(tiling && (tiling.id || tiling.layout))
  const tiledClass = isTiled ? ' is-tiled' : ''
  const folderClass = tab.vivExtData && tab.vivExtData.isFolder ? ' is-folder' : ''
  const collapsedClass = item && item.collapsed ? ' is-collapsed' : ''
  const tabClass = compact
    ? `svb-tab svb-pinned-tab is-compact${folderClass}${discardedClass}${tiledClass}`
    : `svb-tab${folderClass}${discardedClass}${tiledClass}${hasClose ? ' has-close' : ''}${hasAdd ? ' has-add' : ''}${rowVisualState.isSelected ? ' is-selected' : ''}${rowVisualState.isDragging ? ' is-dragging' : ''}${rowVisualState.isDropTarget ? ' is-drop-target' : ''}${collapsedClass}`
  const depth = item && !compact ? item.depth : 0
  const visibleIndex = item && !compact ? item.visibleIndex : -1
  const subtreeSize = item && !compact ? item.subtreeSize : 1
  const parentId = item && !compact && item.parentId != null ? item.parentId : -1
  const ancestorIds = item && !compact && Array.isArray(item.ancestorIds) ? item.ancestorIds.join(',') : ''
  const dropPosition = item && !compact && rowVisualState.dropPosition ? rowVisualState.dropPosition : ''
  const hasChildren = !!(item && item.hasChildren)
  const isCollapsed = !!(item && item.collapsed)
  const visibleBranchSize = item && !compact ? item.visibleBranchSize || 1 : 1
  const colorKey = tab.vivExtData && (tab.vivExtData.tabColor || tab.vivExtData.folderColor)
  const coloredClass = colorKey && TAB_COLOR_SWATCHES[colorKey] ? ' is-colored' : ''
  const visualStyle = (tiledClass || coloredClass) ? getTabVisualStyle(tab) : ''
  const title = editing
    ? `<input class="svb-tab__title-input" data-role="rename-input" data-tab-id="${tab.id}" value="${escapeHtml(tab.title)}" spellcheck="false">`
    : `<span class="svb-tab__title">${escapeHtml(tab.title)}</span>`

  const record = tab.vivExtData && typeof tab.vivExtData === 'object' && tab.vivExtData['svbTree']
  const createdAtAttr = record && record.createdAt ? ` data-created-at="${record.createdAt}"` : ''
  const baseTitleAttr = ` data-base-title="${escapeHtml(tab.title || '')}"`

  return `
    <button class="${tabClass}${coloredClass}${rowVisualState.isActive ? ' is-active' : ''}" data-role="activate-tab" data-tab-id="${tab.id}" data-visible-index="${visibleIndex}" data-depth="${depth}" data-parent-id="${parentId}" data-subtree-size="${subtreeSize}" data-ancestor-ids="${escapeHtml(ancestorIds)}" data-drop-position="${dropPosition}" data-parent="${hasChildren}" data-folded="${isCollapsed}" title="${escapeHtml(getTabHoverTitle(tab, rowVisualState.isActive))}"${createdAtAttr}${baseTitleAttr}${visualStyle ? ` style="${visualStyle}"` : ''}>
      <span class="svb-tab__outer" style="--svb-depth:${depth};--svb-visible-branch-size:${visibleBranchSize}">
        ${compact ? '' : renderTreeGuides(item, treeLineStyle, roundedGuides)}
        <span class="svb-tab__body">
          ${compact ? '' : renderDropIndicator(rowVisualState.dropPosition)}
          <span class="svb-tab__lead">
            ${compact ? '' : renderExpander(item)}
            ${icon}
            ${compact ? '' : renderChildCount(item)}
          </span>
          ${compact ? '' : `
            <span class="svb-tab__content">
              ${title}
              ${media}
            </span>
          `}
          ${hasAdd ? renderAddButton(tab.id) : ''}
          ${hasClose ? `<span class="svb-tab__close" data-role="close-tab" data-tab-id="${tab.id}">×</span>` : ''}
        </span>
      </span>
    </button>
  `
}

function renderNewTabButton(inline) {
  return `
    <div class="svb-new-item-buttons${inline ? ' is-inline' : ' is-sticky'}">
      <button
        class="svb-new-tab-button"
        data-role="create-tab"
        title="New tab"
      >
        <span class="svb-new-tab-button__icon">+</span>
        <span class="svb-new-tab-button__label">New Tab</span>
      </button>
      <button
        class="svb-new-folder-button"
        data-role="create-folder"
        title="New Folder"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2zm5 9h-3v3h-2v-3H7v-2h3V8h2v3h3v2z"/>
        </svg>
      </button>
    </div>
  `
}

const INLINE_NEW_TAB_KEY = 'control:new-tab-inline'

function renderPinIcon(active) {
  return `
    <svg class="svb-pin-icon" viewBox="0 0 28 28" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 8h14v2H7zM7 13h14v2H7zM7 18h10v2H7z"
      />
    </svg>
  `
}
function renderCollapseAllIcon() {
  return `
    <svg class="svb-collapse-all-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 5.25 8 8.75l3.5-3.5" />
      <path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 9.25 8 12.75l3.5-3.5" />
    </svg>
  `
}

function renderSparklesIcon() {
  return `
    <svg class="svb-sparkles-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M8 1.5l1.2 3.3 3.3 1.2-3.3 1.2L8 10.5l-1.2-3.3-3.3-1.2 3.3-1.2L8 1.5zm4.5 7.5l.6 1.65 1.65.6-1.65.6-.6 1.65-.6-1.65-1.65-.6 1.65-.6.6-1.65zM3.5 9l.6 1.65 1.65.6-1.65.6-.6 1.65-.6-1.65-1.65-.6 1.65-.6.6-1.65z"/>
    </svg>
  `
}

function renderAiSpinnerIcon() {
  return `
    <svg class="svb-ai-spinner-icon" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2" stroke-opacity="0.25" />
      <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  `
}

function createNodeFromHtml(html) {
  const template = document.createElement('template')
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

function createSidebarRenderer(options) {
  const {
    root,
    dragShield,
    onActivateTab,
    onCloseTab,
    onCreateTab,
    onCreateFolderTab,
    onCreateChildTab,
    onRenameTab,
    onTogglePinned,
    onSwitchWorkspace,
    onCreateWorkspace,
    onCreateWorkspaceAndMove,
    onRenameWorkspace,
    onToggleMute,
    onToggleCollapse,
    onCollapseAll,
    onAiGroupTabs,
    onSelectTab,
    onOpenContextMenu,
    onContextMenuAction,
    onStartDrag,
    onUpdateDropTarget,
    onCommitDrop,
    onCommitExternalDrop,
    onCommitExternalContentDrop,
    onClearDrag
  } = options
  let pendingScrollToActive = false
  let pendingScrollSourceTabId = null
  let currentVisibleIds = []
  let previousActiveTabId = null
  let previousPinnedTabsSnapshot = null
  let previousTreeTabsSnapshot = null
  let previousPinnedFolderIds = new Set()
  let previousCanCloseVisibleTabs = null
  let previousPanelPinned = null
  let previousIsSettingsOpen = false
  let previousCreatingWorkspace = false
  let previousIsAiGroupingInProgress = false
  let previousNewTabPlacement = null
  let previousTreeLineStyle = null
  let previousAiGroupingEnabled = null
  let previousAiProvider = null
  let aiModelFetchTimer = null
  let aiModelFetchSeq = 0
  const lastFetchedKeyByProvider = new Map()
  const aiModelStatusByProvider = new Map()
  let previousSelectedIds = []
  let previousDraggedIds = []
  let previousDropTargetId = null
  let previousDropPosition = null
  const tabNodesByKey = new Map()
  const pinnedFolderGroupsById = new Map()
  const enteringNodes = new WeakSet()
  const pendingEnterNodes = new Set()
  let pointerDrag = null
  let externalDrag = null
  let autoScrollRafId = 0
  let suppressClick = false
  let suppressToggleClick = false
  let suppressCollapseAllClick = false
  let contextMenu = null
  let latestState = null
  let latestTreeTabs = []
  let renderCurrent = () => {}
  let shell = null
  let pinnedGridObserver = null
  let workspaceBarObserver = null
  let editingTabId = null
  let isSettingsOpen = false
  let creatingWorkspace = false
  let renamingWorkspaceId = null
  let pendingMoveToWorkspaceTarget = null
  let isAiGroupingInProgress = false
  const eventController = new AbortController()
  const eventOptions = { signal: eventController.signal }
  const tabsById = new Map()

  function updateTabsLookup(state) {
    tabsById.clear()
    if (!state) return
    const pinned = state.pinnedTabs || []
    for (let i = 0; i < pinned.length; i++) {
      tabsById.set(pinned[i].id, pinned[i])
    }
    const regular = state.tabs || []
    for (let i = 0; i < regular.length; i++) {
      tabsById.set(regular[i].id, regular[i])
    }
  }

  function findTab(tabId) {
    return tabsById.get(tabId) || null
  }

  function stopEditing(cancel) {
    if (!Number.isFinite(editingTabId)) return
    const tabId = editingTabId
    const input = root.querySelector(`.svb-tab__title-input[data-tab-id="${tabId}"]`)
    const nextValue = input ? input.value : ''
    editingTabId = null
    if (!cancel && onRenameTab) {
      onRenameTab(tabId, nextValue)
    } else {
      renderCurrent()
    }
  }

  function stopWorkspaceInput(commit, value) {
    const renameId = renamingWorkspaceId
    const wasCreating = creatingWorkspace
    const moveTarget = pendingMoveToWorkspaceTarget
    pendingMoveToWorkspaceTarget = null
    if (!wasCreating && renameId == null) return
    creatingWorkspace = false
    renamingWorkspaceId = null
    if (commit) {
      const name = typeof value === 'string' ? value.trim() : ''
      if (renameId != null) {
        if (name && onRenameWorkspace) onRenameWorkspace(renameId, name)
      } else if (moveTarget && onCreateWorkspaceAndMove) {
        onCreateWorkspaceAndMove(name, moveTarget.tabId, moveTarget.selectedIds)
      } else if (onCreateWorkspace) {
        onCreateWorkspace(name)
      }
    }
    renderCurrent()
  }

  let activeToastTimer = null

  function showToast(message, type = 'info', duration = 3500) {
    if (!shell || !shell.toastHost) return
    const host = shell.toastHost

    if (activeToastTimer) {
      clearTimeout(activeToastTimer)
      activeToastTimer = null
    }

    host.innerHTML = ''

    const toast = document.createElement('div')
    toast.className = `svb-toast svb-toast--${type}`

    const msgSpan = document.createElement('span')
    msgSpan.className = 'svb-toast__message'
    msgSpan.textContent = message
    toast.appendChild(msgSpan)

    const closeBtn = document.createElement('button')
    closeBtn.className = 'svb-toast__close'
    closeBtn.type = 'button'
    closeBtn.setAttribute('aria-label', 'Close')
    closeBtn.innerHTML = '&times;'
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      dismissToast(toast)
    })
    toast.appendChild(closeBtn)

    host.appendChild(toast)

    if (duration > 0) {
      activeToastTimer = setTimeout(() => {
        dismissToast(toast)
      }, duration)
    }
  }

  function dismissToast(toast) {
    if (!toast || !toast.parentNode) return
    toast.classList.add('is-hiding')
    setTimeout(() => {
      if (toast && toast.parentNode) {
        toast.parentNode.removeChild(toast)
      }
    }, 200)
  }

  function startEditing(tabId) {
    if (!Number.isFinite(tabId)) return
    const tab = findTab(tabId)
    if (!tab || tab.pinned) return
    editingTabId = tabId
    contextMenu = null
    renderCurrent()
  }

  function ensureShell() {
    if (shell && root.contains(shell.frame)) return shell

    root.innerHTML = `
      <div class="svb-frame">
        <div class="svb-header">
          <div class="svb-header__left">
            <button class="svb-icon-button" data-role="toggle-settings" title="Settings" aria-label="Settings"></button>
            <div class="svb-header__count">0</div>
          </div>
          <div class="svb-header__actions">
            <button class="svb-icon-button" data-role="ai-group-tabs" title="AI: Group tabs into folders" aria-label="AI: Group tabs into folders"></button>
            <button class="svb-icon-button" data-role="collapse-all" title="Collapse all trees" aria-label="Collapse all trees"></button>
            <button class="svb-icon-button" data-role="toggle-pinned" title="Pin panel"></button>
          </div>
        </div>
        <div class="svb-toast-host" aria-live="polite"></div>

        <div class="svb-main-view">
          <div class="svb-workspaces" style="display:none"></div>
          <section class="svb-section svb-section--pinned">
            <div class="svb-pinned-grid"></div>
          </section>

          <section class="svb-section svb-section--fill">
            <div class="svb-tab-list"></div>
            <div class="svb-footer"></div>
          </section>
        </div>

        <div class="svb-settings-view">
          <div class="svb-settings-header">
            <button class="svb-settings-back" data-role="toggle-settings">
              ${renderMenuIcon('chevron')}
              Back to Tabs
            </button>
            <h2 class="svb-settings-title">Settings</h2>
          </div>
          <div class="svb-settings-content">
            <div class="svb-settings-group">
              <div class="svb-settings-label">Діагностика</div>
              <button type="button" data-role="activation-trace" title="Відкрити журнал активації вкладок">Журнал</button>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">New child tab position</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="childPosition" value="top">
                  <span>Top of subtree</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="childPosition" value="bottom">
                  <span>Bottom of subtree</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Tree branch lines</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="treeLineStyle" value="classic">
                  <span>Classic straight lines</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="treeLineStyle" value="rounded">
                  <span>Rounded branches (Zen style)</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">After closing a tab</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="activateAfterClose" value="above">
                  <span>Activate tab above</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="activateAfterClose" value="below">
                  <span>Activate tab below</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Adaptive tab activation</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="checkbox" name="adaptiveActivation">
                  <span>Prioritize tree context when closing tabs</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Double-click on tab</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="doubleClickAction" value="rename">
                  <span>Rename tab</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="doubleClickAction" value="close">
                  <span>Close tab</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Panel position</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="panelPosition" value="left">
                  <span>Left side</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="panelPosition" value="right">
                  <span>Right side</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Auto-hide mode</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="autoHideMode" value="full">
                  <span>Full auto-hide</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="autoHideMode" value="icons">
                  <span>Icon strip</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">New tab & folder position</label>
              <div class="svb-settings-options">
                <label class="svb-settings-option">
                  <input type="radio" name="newTabPlacement" value="bottom">
                  <span>Bottom of list</span>
                </label>
                <label class="svb-settings-option">
                  <input type="radio" name="newTabPlacement" value="top">
                  <span>Top of list</span>
                </label>
              </div>
            </div>
            <div class="svb-settings-group">
              <label class="svb-settings-label">Auto-close old tabs & trees</label>
              <select name="autoCloseTabsDays" class="svb-settings-select">
                <option value="0">Never</option>
                <option value="1">1 day</option>
                <option value="2">2 days</option>
                <option value="3">3 days</option>
                <option value="4">4 days</option>
                <option value="5">5 days</option>
                <option value="7">1 week</option>
                <option value="14">2 weeks</option>
                <option value="21">3 weeks</option>
                <option value="30">1 month</option>
              </select>
            </div>

            <div class="svb-settings-section-divider"></div>
            <div class="svb-settings-toggle-row">
              <span class="svb-settings-title-sub">AI Tab Grouping</span>
              <label class="svb-toggle" title="Enable or disable AI Tab Grouping">
                <input type="checkbox" name="aiGroupingEnabled" aria-label="Enable AI Tab Grouping">
                <span class="svb-toggle__track"></span>
              </label>
            </div>

            <div class="svb-ai-settings-body" style="display:none">
              <div class="svb-settings-group">
                <label class="svb-settings-label" for="svb-ai-provider">AI Service</label>
                <select id="svb-ai-provider" name="aiProvider" class="svb-settings-select">
                  <option value="gemini">Google Gemini</option>
                  <option value="coarena">Coarena</option>
                  <option value="openrouter">OpenRouter (Free)</option>
                </select>
              </div>

              <div class="svb-settings-group">
                <div class="svb-settings-label-row">
                  <label class="svb-settings-label" for="svb-ai-key" data-role="ai-key-label">Google Gemini API Key</label>
                  <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener" class="svb-settings-link" data-role="ai-key-link">Get Free Key</a>
                </div>
                <input type="password" id="svb-ai-key" data-role="ai-api-key-input" class="svb-settings-input" placeholder="AIzaSy..." autocomplete="off" spellcheck="false">
                <div class="svb-settings-key-actions">
                  <button type="button" class="svb-settings-button-small" data-role="toggle-key-visibility" title="Show / Hide key">👁 Show key</button>
                </div>
              </div>

              <div class="svb-settings-group">
                <div class="svb-settings-label-row">
                  <label class="svb-settings-label" for="svb-ai-model">Model</label>
                  <button type="button" class="svb-settings-link-btn" data-role="refresh-ai-models" title="Fetch models from API">↻ Refresh</button>
                </div>
                <select id="svb-ai-model" data-role="ai-model-select" class="svb-settings-select"></select>
                <div class="svb-settings-status" data-role="ai-models-status" aria-live="polite"></div>
              </div>

              <div class="svb-settings-group">
                <label class="svb-settings-label">Folder Naming Language</label>
                <select name="geminiFolderLanguage" class="svb-settings-select">
                  <option value="uk">Українська</option>
                  <option value="en">English</option>
                  <option value="de">Deutsch</option>
                  <option value="pl">Polski</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="auto">Auto (Match content)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="svb-resize-handle" aria-hidden="true"></div>
      <div class="svb-drag-ghost" aria-hidden="true"></div>
      <div class="svb-menu-host"></div>
    `

    shell = {
      frame: root.querySelector('.svb-frame'),
      mainView: root.querySelector('.svb-main-view'),
      workspaceBar: root.querySelector('.svb-workspaces'),
      settingsView: root.querySelector('.svb-settings-view'),
      toastHost: root.querySelector('.svb-toast-host'),
      count: root.querySelector('.svb-header__count'),
      settingsButton: root.querySelector('[data-role="toggle-settings"]'),
      collapseAllButton: root.querySelector('[data-role="collapse-all"]'),
      pinButton: root.querySelector('[data-role="toggle-pinned"]'),
      aiGroupButton: root.querySelector('[data-role="ai-group-tabs"]'),
      pinnedSection: root.querySelector('.svb-section--pinned'),
      pinnedGrid: root.querySelector('.svb-pinned-grid'),
      tabList: root.querySelector('.svb-tab-list'),
      footer: root.querySelector('.svb-footer'),
      dragGhost: root.querySelector('.svb-drag-ghost'),
      menuHost: root.querySelector('.svb-menu-host'),
      emptyMessage: createNodeFromHtml('<div class="svb-empty"></div>'),
      inlineNewTabButton: createNodeFromHtml(renderNewTabButton(true)),
    }

    shell.footer.appendChild(createNodeFromHtml(renderNewTabButton(false)))

    if (pinnedGridObserver) pinnedGridObserver.disconnect()
    pinnedGridObserver = new ResizeObserver(() => syncPinnedGrid(shell.pinnedGrid))
    pinnedGridObserver.observe(shell.pinnedGrid)

    // Workspace row: a vertical wheel scrolls it horizontally (like a tab
    // strip); edge fades follow scroll position and panel width.
    if (workspaceBarObserver) workspaceBarObserver.disconnect()
    workspaceBarObserver = new ResizeObserver(() => {
      const scroller = shell.workspaceBar.querySelector('.svb-workspaces__icons')
      if (scroller) syncWorkspaceScrollEdges(scroller)
      syncWorkspaceStrip(shell.workspaceBar)
    })
    workspaceBarObserver.observe(shell.workspaceBar)
    shell.workspaceBar.addEventListener('wheel', event => {
      const scroller = event.target.closest('.svb-workspaces__icons')
      if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (!delta) return
      event.preventDefault()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientWidth : 1
      // Mouse-wheel notches glide; trackpad deltas are already fine-grained.
      const isNotch = event.deltaMode !== 0 || Math.abs(delta) >= 50
      scroller.scrollBy({ left: delta * unit, behavior: isNotch ? 'smooth' : 'auto' })
      syncWorkspaceStrip(shell.workspaceBar)
    }, { ...eventOptions, passive: false })
    shell.workspaceBar.addEventListener('scroll', event => {
      if (event.target instanceof Element && event.target.classList.contains('svb-workspaces__icons')) {
        syncWorkspaceScrollEdges(event.target)
        syncWorkspaceStrip(shell.workspaceBar)
      }
    }, { ...eventOptions, capture: true })

    // Setup native drag-and-drop for external content
    shell.frame.addEventListener('dragover', event => {
      // Only handle if it's NOT our own pointer drag
      if (pointerDrag || isSettingsOpen) return

      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'

      const drop = resolveDropTarget(event.clientX, event.clientY)
      if (drop && onUpdateDropTarget) {
        onUpdateDropTarget(drop.tabId, drop.position)
      } else if (onUpdateDropTarget) {
        onUpdateDropTarget(null, null)
      }

      updateDragAutoScroll(event.clientX, event.clientY)
    }, eventOptions)

    shell.frame.addEventListener('dragleave', event => {
      if (pointerDrag || isSettingsOpen) return
      // Use relatedTarget to check if we actually left the frame
      if (!shell.frame.contains(event.relatedTarget)) {
        if (onUpdateDropTarget) onUpdateDropTarget(null, null)
        stopDragAutoScroll()
      }
    }, eventOptions)

    shell.frame.addEventListener('drop', event => {
      if (pointerDrag || isSettingsOpen) return
      event.preventDefault()
      stopDragAutoScroll()

      const url = event.dataTransfer.getData('text/uri-list')
      const text = event.dataTransfer.getData('text/plain')
      
      const drop = resolveDropTarget(event.clientX, event.clientY)
      if (onCommitExternalContentDrop && (url || text)) {
        onCommitExternalContentDrop({
          url: url || null,
          text: text || null,
          targetId: drop ? drop.tabId : null,
          position: drop ? drop.position : null,
        })
      }

      if (onUpdateDropTarget) onUpdateDropTarget(null, null)
    }, eventOptions)

    return shell
  }

  function getTabKey(tab, compact) {
    return `${compact ? 'pinned' : 'regular'}:${tab.id}`
  }

  function collectChangedIds(previousIds, nextIds, changedIds) {
    const previous = new Set(Array.isArray(previousIds) ? previousIds : [])
    const next = new Set(Array.isArray(nextIds) ? nextIds : [])
    for (const id of previous) {
      if (!next.has(id)) changedIds.add(id)
    }
    for (const id of next) {
      if (!previous.has(id)) changedIds.add(id)
    }
  }

  function buildVisualState(state) {
    const selectedIds = Array.isArray(state.selectedIds) ? state.selectedIds : []
    const dragState = state && state.drag ? state.drag : null


    return {
      activeTabId: Number.isFinite(state.activeTabId) ? state.activeTabId : null,
      selectedIds,
      selectedIdSet: new Set(selectedIds),
      draggedIds: Array.isArray(dragState && dragState.draggedIds) ? dragState.draggedIds : [],
      draggedIdSet: new Set(Array.isArray(dragState && dragState.draggedIds) ? dragState.draggedIds : []),
      dropTargetId: dragState ? dragState.dropTargetId : null,
      dropPosition: dragState ? dragState.dropPosition : null,
    }
  }

  function areTabOrdersEqual(previousTabs, nextTabs) {
    const previous = Array.isArray(previousTabs) ? previousTabs : []
    const next = Array.isArray(nextTabs) ? nextTabs : []
    if (previous.length !== next.length) return false
    for (let index = 0; index < next.length; index += 1) {
      if (!previous[index] || previous[index].id !== next[index].id) return false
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

  function isSameTreeShape(previousItems, nextItems) {
    const previous = Array.isArray(previousItems) ? previousItems : []
    const next = Array.isArray(nextItems) ? nextItems : []
    if (previous.length !== next.length) return false

    for (let index = 0; index < next.length; index += 1) {
      const previousItem = previous[index]
      const nextItem = next[index]
      if (!previousItem || !nextItem) return false
      if (previousItem.id !== nextItem.id) return false
      if (previousItem.depth !== nextItem.depth) return false
      if ((previousItem.parentId ?? null) !== (nextItem.parentId ?? null)) return false
      if (!!previousItem.hasChildren !== !!nextItem.hasChildren) return false
      if (!!previousItem.collapsed !== !!nextItem.collapsed) return false
      if ((previousItem.subtreeSize || 1) !== (nextItem.subtreeSize || 1)) return false
      if ((previousItem.visibleBranchSize || 1) !== (nextItem.visibleBranchSize || 1)) return false
      if (!areAncestorListsEqual(previousItem.ancestorIds, nextItem.ancestorIds)) return false
    }

    return true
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

  function hasTabContentChanged(previousTab, nextTab) {
    if (!previousTab || !nextTab) return true
    return previousTab.title !== nextTab.title
      || previousTab.favIconUrl !== nextTab.favIconUrl
      || !!previousTab.loading !== !!nextTab.loading
      || !!previousTab.muted !== !!nextTab.muted
      || !!previousTab.audible !== !!nextTab.audible
      || !!previousTab.discarded !== !!nextTab.discarded
      || getTilingId(previousTab) !== getTilingId(nextTab)
      || getTabColorKey(previousTab) !== getTabColorKey(nextTab)
  }

  function collectContentChangedIds(previousPinnedTabs, nextPinnedTabs, previousTreeItems, nextTreeItems) {
    const changedIds = new Set()
    const previousPinnedById = new Map((Array.isArray(previousPinnedTabs) ? previousPinnedTabs : []).map(tab => [tab.id, tab]))
    const previousTreeById = new Map((Array.isArray(previousTreeItems) ? previousTreeItems : []).map(item => [item.id, item]))

    for (const tab of Array.isArray(nextPinnedTabs) ? nextPinnedTabs : []) {
      if (hasTabContentChanged(previousPinnedById.get(tab.id), tab)) {
        changedIds.add(tab.id)
      }
    }

    for (const item of Array.isArray(nextTreeItems) ? nextTreeItems : []) {
      const previousItem = previousTreeById.get(item.id)
      if (!previousItem || hasTabContentChanged(previousItem.tab, item.tab)) {
        changedIds.add(item.id)
      }
    }

    return changedIds
  }

  // Signature-gated, so it is cheap to call on every render.
  function syncWorkspaceBar(currentShell, state) {
    if (!currentShell.workspaceBar) return
    const signature = workspaceBarSignature(state, creatingWorkspace, renamingWorkspaceId)
    currentShell.workspaceBar.style.display = signature ? '' : 'none'
    if (currentShell.workspaceBar.dataset.sig !== signature) {
      const previousScroller = currentShell.workspaceBar.querySelector('.svb-workspaces__icons')
      const previousScrollLeft = previousScroller ? previousScroller.scrollLeft : 0
      currentShell.workspaceBar.innerHTML = signature ? renderWorkspaceBar(state, creatingWorkspace, renamingWorkspaceId) : ''
      currentShell.workspaceBar.dataset.sig = signature
      const scroller = currentShell.workspaceBar.querySelector('.svb-workspaces__icons')
      if (scroller) {
        scroller.scrollLeft = previousScrollLeft
        revealActiveWorkspace(scroller)
        syncWorkspaceScrollEdges(scroller)
      }
      if (creatingWorkspace || renamingWorkspaceId != null) {
        const input = currentShell.workspaceBar.querySelector('[data-role="workspace-name-input"]')
        if (input) { input.focus({ preventScroll: true }); input.select() }
      }
    }
    syncWorkspaceStrip(currentShell.workspaceBar)
  }

  function getAiModelsForProvider(providerId, settings) {
    const config = getProviderConfig(providerId)
    const saved = settings && Array.isArray(settings[config.modelsSetting]) ? settings[config.modelsSetting] : []
    return saved.length > 0 ? saved : config.fallbackModels
  }

  function renderAiModelOptions(selectEl, providerId, models, selectedModel) {
    if (!selectEl) return
    const config = getProviderConfig(providerId)
    const list = Array.isArray(models) && models.length > 0 ? models.slice() : config.fallbackModels.slice()
    const targetModel = selectedModel || config.defaultModel
    if (targetModel && !list.includes(targetModel)) {
      list.unshift(targetModel)
    }
    selectEl.innerHTML = list.map(m => {
      const label = m === config.defaultModel ? `${m} (Recommended)` : m
      return `<option value="${escapeHtml(m)}">${escapeHtml(label)}</option>`
    }).join('')
    selectEl.value = targetModel
  }

  function syncAiSettingsControls(currentShell, settings) {
    if (!currentShell || !currentShell.settingsView) return
    const aiEnabled = !!(settings && settings.aiGroupingEnabled)
    const aiBody = currentShell.settingsView.querySelector('.svb-ai-settings-body')
    if (aiBody) {
      aiBody.style.display = aiEnabled ? '' : 'none'
    }

    const providerId = (settings && settings.aiProvider) || 'gemini'
    const config = getProviderConfig(providerId)
    const keyLabel = currentShell.settingsView.querySelector('[data-role="ai-key-label"]')
    const keyLink = currentShell.settingsView.querySelector('[data-role="ai-key-link"]')
    const keyInput = currentShell.settingsView.querySelector('[data-role="ai-api-key-input"]')
    const modelSelect = currentShell.settingsView.querySelector('[data-role="ai-model-select"]')
    const statusEl = currentShell.settingsView.querySelector('[data-role="ai-models-status"]')

    if (keyLabel) {
      keyLabel.textContent = `${config.label} API Key`
    }
    if (keyLink) {
      keyLink.href = config.keyUrl
      keyLink.textContent = config.keyLinkLabel
    }
    if (keyInput) {
      keyInput.placeholder = config.keyPlaceholder
      keyInput.dataset.settingKey = config.keySetting
      if (document.activeElement !== keyInput) {
        keyInput.value = String((settings && settings[config.keySetting]) || '')
      }
    }
    if (modelSelect) {
      modelSelect.dataset.settingKey = config.modelSetting
      const models = getAiModelsForProvider(config.id, settings)
      const activeModel = (settings && settings[config.modelSetting]) || config.defaultModel
      renderAiModelOptions(modelSelect, config.id, models, activeModel)
    }
    if (statusEl) {
      const status = aiModelStatusByProvider.get(config.id)
      statusEl.textContent = status ? status.text : ''
      statusEl.className = status && status.tone ? `svb-settings-status is-${status.tone}` : 'svb-settings-status'
    }
  }

  async function loadModelsForProvider(providerId, rawKey, { autoTriggered = false } = {}) {
    const config = getProviderConfig(providerId)
    const apiKey = typeof rawKey === 'string' ? rawKey.trim() : ''
    const statusEl = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="ai-models-status"]') : null
    const refreshBtn = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="refresh-ai-models"]') : null
    const modelSelect = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="ai-model-select"]') : null

    if (!apiKey) {
      if (!autoTriggered && statusEl) {
        const msg = `Enter ${config.label} API key first`
        aiModelStatusByProvider.set(config.id, { text: msg, tone: 'error' })
        statusEl.textContent = msg
        statusEl.className = 'svb-settings-status is-error'
      }
      return
    }

    if (autoTriggered && lastFetchedKeyByProvider.get(config.id) === apiKey) {
      return
    }

    const seq = ++aiModelFetchSeq
    lastFetchedKeyByProvider.set(config.id, apiKey)
    aiModelStatusByProvider.set(config.id, { text: 'Fetching models...', tone: 'loading' })

    if (refreshBtn) {
      refreshBtn.textContent = '⏳ Loading...'
      refreshBtn.disabled = true
    }
    if (statusEl && (settingsStore.get('aiProvider') || 'gemini') === config.id) {
      statusEl.textContent = 'Fetching models...'
      statusEl.className = 'svb-settings-status is-loading'
    }

    try {
      const models = await fetchProviderModels(config.id, apiKey, globalThis.fetch, { strict: true })
      if (!Array.isArray(models) || models.length === 0) return

      const currentStoredKey = String(settingsStore.get(config.keySetting) || '').trim()
      if (currentStoredKey === apiKey) {
        settingsStore.set(config.modelsSetting, models.slice())
        const currentModel = settingsStore.get(config.modelSetting)
        const nextModel = models.includes(currentModel) ? currentModel : models[0]
        if (nextModel !== currentModel) {
          settingsStore.set(config.modelSetting, nextModel)
        }
        aiModelStatusByProvider.set(config.id, { text: `✓ Loaded ${models.length} models`, tone: 'success' })

        if (seq === aiModelFetchSeq && (settingsStore.get('aiProvider') || 'gemini') === config.id) {
          if (modelSelect) {
            renderAiModelOptions(modelSelect, config.id, models, nextModel)
          }
          if (statusEl) {
            statusEl.textContent = `✓ Loaded ${models.length} models`
            statusEl.className = 'svb-settings-status is-success'
          }
        }
      }
    } catch (error) {
      lastFetchedKeyByProvider.delete(config.id)
      const errText = `✕ ${error && error.message ? error.message : 'Failed to fetch models'}`
      aiModelStatusByProvider.set(config.id, { text: errText, tone: 'error' })
      if (seq === aiModelFetchSeq && statusEl && (settingsStore.get('aiProvider') || 'gemini') === config.id) {
        statusEl.textContent = errText
        statusEl.className = 'svb-settings-status is-error'
      }
    } finally {
      if (refreshBtn && seq === aiModelFetchSeq) {
        refreshBtn.textContent = '↻ Refresh'
        refreshBtn.disabled = false
      }
    }
  }

  function updateShellControls(currentShell, state, treeTabs = (latestTreeTabs || (state && state.treeTabs) || [])) {
    const safeTreeTabs = Array.isArray(treeTabs) ? treeTabs : (state && Array.isArray(state.treeTabs) ? state.treeTabs : [])
    const totalTabs = state ? state.pinnedTabs.length + state.tabs.length : 0
    currentShell.count.textContent = String(totalTabs)
    const canCollapseAll = safeTreeTabs.some(item => item && item.hasChildren && !item.collapsed)
    currentShell.collapseAllButton.className = `svb-icon-button${canCollapseAll ? '' : ' is-disabled'}`
    currentShell.collapseAllButton.disabled = !canCollapseAll
    currentShell.collapseAllButton.innerHTML = renderCollapseAllIcon()
    const aiEnabled = !!settingsStore.get('aiGroupingEnabled')
    const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
    if (currentShell.aiGroupButton) {
      currentShell.aiGroupButton.style.display = aiEnabled ? '' : 'none'
      if (isAiGroupingInProgress) {
        currentShell.aiGroupButton.className = 'svb-icon-button is-loading'
        currentShell.aiGroupButton.disabled = true
        currentShell.aiGroupButton.innerHTML = renderAiSpinnerIcon()
        currentShell.aiGroupButton.title = 'AI is grouping tabs...'
      } else {
        currentShell.aiGroupButton.className = 'svb-icon-button'
        currentShell.aiGroupButton.disabled = false
        currentShell.aiGroupButton.innerHTML = renderSparklesIcon()
        currentShell.aiGroupButton.title = `AI: Group tabs into folders (${providerConfig.label})`
      }
    }
    currentShell.pinButton.className = `svb-icon-button${state.panelPinned ? ' is-active' : ''}`
    currentShell.pinButton.title = state.panelPinned ? 'Unpin panel' : 'Pin panel'
    currentShell.pinButton.innerHTML = renderPinIcon(state.panelPinned)
    currentShell.settingsButton.innerHTML = renderMenuIcon('settings')

    syncWorkspaceBar(currentShell, state)

    const isTopMode = (settingsStore.get('newTabPlacement') || 'bottom') === 'top'
    currentShell.frame.classList.toggle('is-top-mode', isTopMode)
    const isRoundedGuides = (settingsStore.get('treeLineStyle') || 'classic') === 'rounded'
    root.classList.toggle('is-rounded-guides', isRoundedGuides)
    currentShell.mainView.style.display = isSettingsOpen ? 'none' : 'flex'
    currentShell.settingsView.style.display = isSettingsOpen ? 'flex' : 'none'

    if (isSettingsOpen) {
      const settings = settingsStore.getAll()
      const fields = currentShell.settingsView.querySelectorAll('input, select')
      for (const field of fields) {
        if (field.name in settings) {
          if (field.tagName === 'SELECT') {
            field.value = String(settings[field.name])
          } else if (field.type === 'checkbox') {
            field.checked = !!settings[field.name]
          } else if (field.type === 'password' || field.type === 'text') {
            if (document.activeElement !== field) {
              field.value = String(settings[field.name] || '')
            }
          } else {
            field.checked = String(settings[field.name]) === field.value
          }
        }
      }
      syncAiSettingsControls(currentShell, settings)
    }
  }

  function updateContextMenu(currentShell, state) {
    if (dragShield) {
      dragShield.classList.toggle('is-menu-backdrop', !!contextMenu)
    }

    if (!contextMenu) {
      if (currentShell.menuHost.childElementCount > 0) {
        currentShell.menuHost.innerHTML = ''
      }
      return
    }

    if (contextMenu.kind === 'workspace') {
      const existing = currentShell.menuHost.querySelector('.svb-menu')
      const renderedWs = existing ? existing.getAttribute('data-workspace-id') : null
      if (!existing || renderedWs !== String(contextMenu.workspaceId)) {
        currentShell.menuHost.innerHTML = renderWorkspaceMenu(state, contextMenu)
        positionContextMenu()
        const menuNode = currentShell.menuHost.querySelector('.svb-menu')
        if (menuNode) {
          void menuNode.offsetWidth
          menuNode.classList.add('is-visible')
        }
      }
      return
    }

    // Render if empty OR if requested for a different tab
    // Render if empty, if requested for a different tab, or if workspaces changed
    const existingMenu = currentShell.menuHost.querySelector('.svb-menu')
    const renderedTabId = existingMenu ? Number(existingMenu.getAttribute('data-tab-id')) : null
    const renderedWorkspaces = existingMenu ? existingMenu.getAttribute('data-workspaces') : null
    const currentWorkspaces = (Array.isArray(state.workspaces) ? state.workspaces : []).map(w => w.id).join(',')

    if (!existingMenu || renderedTabId !== contextMenu.tabId || renderedWorkspaces !== currentWorkspaces) {
      const allTabsById = new Map(state.pinnedTabs.concat(state.tabs).map(tab => [tab.id, tab]))
      const contextTab = allTabsById.get(contextMenu.tabId) || null
      if (!contextTab) return

      currentShell.menuHost.innerHTML = renderContextMenu(contextTab, state, contextMenu)
      positionContextMenu()

      const menuNode = currentShell.menuHost.querySelector('.svb-menu')
      if (menuNode) {
        menuNode.setAttribute('data-workspaces', currentWorkspaces)
        void menuNode.offsetWidth
        menuNode.classList.add('is-visible')
      }
    }
  }

  function updateVisualOnlyNodes(state, treeTabs, visualState, currentShell, contentChangedIds = null, treeLineStyle = 'classic', roundedGuides = null) {
    const changedIds = new Set()
    if (contentChangedIds) {
      for (const tabId of contentChangedIds) {
        changedIds.add(tabId)
      }
    }
    collectChangedIds(previousSelectedIds, visualState.selectedIds, changedIds)
    collectChangedIds(previousDraggedIds, visualState.draggedIds, changedIds)
    if (Number.isFinite(previousActiveTabId)) changedIds.add(previousActiveTabId)
    if (Number.isFinite(visualState.activeTabId)) changedIds.add(visualState.activeTabId)
    if (Number.isFinite(previousDropTargetId)) changedIds.add(previousDropTargetId)
    if (Number.isFinite(visualState.dropTargetId)) changedIds.add(visualState.dropTargetId)

    const treeItemsById = new Map(treeTabs.map(item => [item.id, item]))
    const pinnedTabsById = new Map((Array.isArray(state.pinnedTabs) ? state.pinnedTabs : []).map(tab => [tab.id, tab]))
    const regularTabsById = new Map((Array.isArray(state.tabs) ? state.tabs : []).map(tab => [tab.id, tab]))

    for (const tabId of changedIds) {
      const pinnedTab = pinnedTabsById.get(tabId)
      if (pinnedTab) {
        const key = getTabKey(pinnedTab, true)
        const node = tabNodesByKey.get(key)
        if (node) {
          syncTabNode(node, pinnedTab, true, state.canCloseVisibleTabs, null, false, visualState, treeLineStyle, roundedGuides)
        }
        continue
      }

      const item = treeItemsById.get(tabId)
      const regularTab = regularTabsById.get(tabId) || (item ? item.tab : null)
      if (!item || !regularTab) continue
      const key = getTabKey(regularTab, false)
      const node = tabNodesByKey.get(key)
      if (node) {
        syncTabNode(node, regularTab, false, state.canCloseVisibleTabs, item, editingTabId === tabId, visualState, treeLineStyle, roundedGuides)
      }
    }

    if (previousCanCloseVisibleTabs !== state.canCloseVisibleTabs) {
      for (const item of treeTabs) {
        const key = getTabKey(item.tab, false)
        const node = tabNodesByKey.get(key)
        if (node) {
          syncTabNode(node, item.tab, false, state.canCloseVisibleTabs, item, editingTabId === item.id, visualState, treeLineStyle, roundedGuides)
        }
      }
    } else if (treeLineStyle === 'rounded' && previousActiveTabId !== visualState.activeTabId) {
      for (const item of treeTabs) {
        if (changedIds.has(item.id)) continue
        const key = getTabKey(item.tab, false)
        const node = tabNodesByKey.get(key)
        const outer = node && findDirectChild(node, '.svb-tab__outer')
        const body = outer && findDirectChild(outer, '.svb-tab__body')
        if (outer && body) {
          syncOptionalDirectChild(outer, '.svb-tab__guides', renderTreeGuides(item, treeLineStyle, roundedGuides), body)
        }
      }
    }

    if (
      previousPanelPinned !== state.panelPinned
      || previousIsSettingsOpen !== isSettingsOpen
      || previousCreatingWorkspace !== creatingWorkspace
      || previousIsAiGroupingInProgress !== isAiGroupingInProgress
    ) {
      updateShellControls(currentShell, state, treeTabs)
    } else {
      syncWorkspaceBar(currentShell, state)
    }

    updateContextMenu(currentShell, state)
  }

  function syncTabNode(node, tab, compact, canClose, item, editing, visualState, treeLineStyle = 'classic', roundedGuides = null) {
    const hasClose = !compact && canClose
    const hasAdd = !compact
    const rowVisualState = getTabVisualState(tab.id, item, visualState)
    const isActuallyMultiSelected = rowVisualState.isSelected && visualState.selectedIds && visualState.selectedIds.length > 1
    const discardedClass = tab.discarded ? ' is-discarded' : ''
    const tiling = tab.vivExtData && tab.vivExtData.tiling
    const isTiled = !!(tiling && (tiling.id || tiling.layout))
    const tiledClass = isTiled ? ' is-tiled' : ''
    const isFolder = tab.vivExtData && tab.vivExtData.isFolder
    const folderClass = isFolder ? ' is-folder' : ''
    const tabClass = compact
      ? `svb-tab svb-pinned-tab is-compact${discardedClass}${tiledClass}${folderClass}`
      : `svb-tab${discardedClass}${tiledClass}${folderClass}${hasClose ? ' has-close' : ''}${hasAdd ? ' has-add' : ''}${isActuallyMultiSelected ? ' is-selected' : ''}${rowVisualState.isDragging ? ' is-dragging' : ''}${rowVisualState.isDropTarget ? ' is-drop-target' : ''}`
    const depth = item && !compact ? item.depth : 0
    const visibleIndex = item && !compact ? item.visibleIndex : -1
    const subtreeSize = item && !compact ? item.subtreeSize : 1
    const parentId = item && !compact && item.parentId != null ? item.parentId : ''
    const ancestorIds = item && !compact && Array.isArray(item.ancestorIds) ? item.ancestorIds.join(',') : ''
    const dropPosition = item && !compact && rowVisualState.dropPosition ? rowVisualState.dropPosition : ''
    const hasChildren = !!(item && item.hasChildren)
    const isCollapsed = !!(item && item.collapsed)
    const visibleBranchSize = item && !compact ? item.visibleBranchSize || 1 : 1
    const colorKey = tab.vivExtData && (tab.vivExtData.tabColor || tab.vivExtData.folderColor)
    const coloredClass = colorKey && TAB_COLOR_SWATCHES[colorKey] ? ' is-colored' : ''
    const visualStyle = (tiledClass || coloredClass) ? getTabVisualStyle(tab) : ''

    node.className = `${tabClass}${coloredClass}${rowVisualState.isActive ? ' is-active' : ''}`
    node.setAttribute('data-role', 'activate-tab')
    node.setAttribute('data-tab-id', String(tab.id))
    node.setAttribute('data-visible-index', String(visibleIndex))
    node.setAttribute('data-depth', String(depth))
    node.setAttribute('data-parent-id', String(parentId))
    node.setAttribute('data-subtree-size', String(subtreeSize))
    node.setAttribute('data-ancestor-ids', ancestorIds)
    node.setAttribute('data-drop-position', dropPosition)
    node.setAttribute('data-parent', hasChildren ? 'true' : 'false')
    node.setAttribute('data-folded', isCollapsed ? 'true' : 'false')
    node.setAttribute('title', getTabHoverTitle(tab, rowVisualState.isActive))
    node.setAttribute('data-base-title', tab.title || '')
    const record = tab.vivExtData && typeof tab.vivExtData === 'object' && tab.vivExtData['svbTree']
    if (record && record.createdAt) {
      node.setAttribute('data-created-at', record.createdAt)
    } else {
      node.removeAttribute('data-created-at')
    }
    if (visualStyle) node.setAttribute('style', visualStyle)
    else node.removeAttribute('style')

    const outer = findDirectChild(node, '.svb-tab__outer')
    const body = outer && findDirectChild(outer, '.svb-tab__body')
    const lead = body && findDirectChild(body, '.svb-tab__lead')
    if (!outer || !body || !lead) {
      return false
    }

    outer.style.setProperty('--svb-depth', String(depth))
    outer.style.setProperty('--svb-visible-branch-size', String(visibleBranchSize))

    syncOptionalDirectChild(outer, '.svb-tab__guides', compact ? '' : renderTreeGuides(item, treeLineStyle, roundedGuides), body)
    syncOptionalDirectChild(body, '.svb-tab__drop-indicator', compact ? '' : renderDropIndicator(rowVisualState.dropPosition), lead)

    const iconNode = syncTabLeadIcon(lead, tab)
    syncOptionalDirectChild(lead, '.svb-tab__exp', compact ? '' : renderExpander(item), iconNode)
    syncOptionalDirectChild(lead, '.svb-tab__child-count', compact ? '' : renderChildCount(item), null)

    const addNode = findDirectChild(body, '.svb-tab__add')
    const closeNode = findDirectChild(body, '.svb-tab__close')
    const content = findDirectChild(body, '.svb-tab__content')
    if (compact) {
      if (content) content.remove()
    } else {
      let contentNode = content
      if (!contentNode) {
        contentNode = createNodeFromHtml('<span class="svb-tab__content"></span>')
        body.insertBefore(contentNode, addNode || closeNode || null)
      }
      syncTabContent(contentNode, tab, editing, item)
    }

    syncOptionalDirectChild(body, '.svb-tab__add', hasAdd ? renderAddButton(tab.id) : '', null)
    syncOptionalDirectChild(body, '.svb-tab__close', hasClose ? `<span class="svb-tab__close" data-role="close-tab" data-tab-id="${tab.id}">×</span>` : '', null)
    return true
  }

  function animateTabEnter(node) {
    if (!node || enteringNodes.has(node) || !node.isConnected) return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    enteringNodes.add(node)
    const animation = node.animate([
      { opacity: 0, transform: 'translateY(-6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], {
      duration: 200,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'none',
    })

    animation.finished.then(() => {
      enteringNodes.delete(node)
      node.style.opacity = ''
      node.style.transform = ''
    }).catch(() => {
      enteringNodes.delete(node)
      node.style.opacity = ''
      node.style.transform = ''
    })
  }

  function getOrUpdateTabNode(tab, compact, canClose, item, visualState, treeLineStyle = 'classic', roundedGuides = null) {
    const key = getTabKey(tab, compact)
    const editing = !compact && editingTabId === tab.id
    const html = renderTab(tab, compact, canClose, item, editing, visualState, treeLineStyle, roundedGuides)
    let node = tabNodesByKey.get(key)
    if (!node) {
      node = createNodeFromHtml(html)
      pendingEnterNodes.add(node)
      tabNodesByKey.set(key, node)
      return node
    }

    if (!syncTabNode(node, tab, compact, canClose, item, editing, visualState, treeLineStyle, roundedGuides)) {
      const nextNode = createNodeFromHtml(html)
      node.replaceWith(nextNode)
      node = nextNode
      tabNodesByKey.set(key, node)
    }
    return node
  }

  function pruneTabNodes(activeKeys) {
    for (const [key, node] of tabNodesByKey.entries()) {
      if (activeKeys.has(key)) continue
      node.remove()
      tabNodesByKey.delete(key)
      pendingEnterNodes.delete(node)
    }
  }

  function syncChildren(parent, nodes) {
    nodes.forEach((node, index) => {
      if (node.parentNode !== parent) {
        parent.insertBefore(node, parent.children[index] || null)
        return
      }

      if (parent.children[index] !== node) {
        parent.insertBefore(node, parent.children[index] || null)
      }
    })

    while (parent.children.length > nodes.length) {
      parent.removeChild(parent.lastElementChild)
    }
  }

  function flushEnterAnimations() {
    if (pendingEnterNodes.size === 0) return

    const nodes = Array.from(pendingEnterNodes)
    pendingEnterNodes.clear()
    nodes.forEach(node => {
      if (node.isConnected) {
        animateTabEnter(node)
      }
    })
  }

  function measureTabRects() {
    const rects = new Map()
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1000
    for (const [key, node] of tabNodesByKey.entries()) {
      if (!node.isConnected) continue
      const rect = node.getBoundingClientRect()
      if (rect.top > viewportHeight + 250 || rect.bottom < -250) continue
      rects.set(key, {
        left: rect.left,
        top: rect.top,
      })
    }
    if (shell && shell.inlineNewTabButton && shell.inlineNewTabButton.isConnected) {
      const rect = shell.inlineNewTabButton.getBoundingClientRect()
      if (rect.top <= viewportHeight + 250 && rect.bottom >= -250) {
        rects.set(INLINE_NEW_TAB_KEY, {
          left: rect.left,
          top: rect.top,
        })
      }
    }
    return rects
  }

  function animateMovedTabs(previousRects, enteringNodeSet = null) {
    if (!previousRects || previousRects.size === 0) return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const updates = []
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 1000
    const motionNodes = Array.from(tabNodesByKey.entries())
    if (shell && shell.inlineNewTabButton) {
      motionNodes.push([INLINE_NEW_TAB_KEY, shell.inlineNewTabButton])
    }

    // Pass 1: READ ONLY — measure all rects without any style writes in between.
    // This completely eliminates layout thrashing (forced synchronous reflow).
    for (const [key, node] of motionNodes) {
      const previousRect = previousRects.get(key)
      if (!previousRect || !node.isConnected || enteringNodes.has(node) || (enteringNodeSet && enteringNodeSet.has(node)) || (node.classList && node.classList.contains('is-closing'))) continue

      const rect = node.getBoundingClientRect()
      if (rect.top > viewportHeight + 250 || rect.bottom < -250) continue

      const deltaX = previousRect.left - rect.left
      const deltaY = previousRect.top - rect.top
      if (Math.abs(deltaX) < 0.5 && Math.abs(deltaY) < 0.5) continue

      updates.push({ node, deltaX, deltaY })
    }

    if (!updates.length) return

    // Pass 2: WRITE ONLY — batch all initial transform offsets.
    const movedNodes = []
    for (const { node, deltaX, deltaY } of updates) {
      node.style.transition = 'none'
      node.style.transform = `translate(${deltaX}px, ${deltaY}px)`
      movedNodes.push(node)
    }

    // Pass 3: Single forced reflow to register initial transform positions.
    root.offsetHeight

    // Pass 4: Start FLIP transitions.
    for (const node of movedNodes) {
      node.style.transition = 'transform var(--svb-d-norm) var(--svb-ease-out), opacity var(--svb-d-fast) linear'
      node.style.transform = ''
      node.addEventListener('transitionend', () => {
        node.style.transition = ''
        node.style.transform = ''
      }, { once: true })
    }
  }

  function resolveDropTarget(clientX, clientY) {
    const hovered = document.elementFromPoint(clientX, clientY)
    const tabButton = hovered && hovered.closest ? hovered.closest('.svb-tab[data-tab-id]:not(.is-compact)') : null
    if (!tabButton) return null

    const tabId = Number(tabButton.getAttribute('data-tab-id'))
    if (!Number.isFinite(tabId)) return null

    return {
      tabId,
      position: getDropPositionForEvent(tabButton, {
        clientY,
      }),
    }
  }

  function isPointOutsidePanel(clientX, clientY) {
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return false
    const rect = root.getBoundingClientRect()
    return clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom
  }

  function updateDragGhost(clientX, clientY) {
    const currentShell = ensureShell()
    const ghost = currentShell.dragGhost
    if (!ghost || !pointerDrag || !pointerDrag.dragging) return

    const rect = root.getBoundingClientRect()
    ghost.style.transform = `translate(${Math.round(clientX - rect.left + 12)}px, ${Math.round(clientY - rect.top + 10)}px)`
  }

  function stopDragAutoScroll() {
    if (autoScrollRafId) {
      window.cancelAnimationFrame(autoScrollRafId)
      autoScrollRafId = 0
    }
    if (pointerDrag) {
      pointerDrag.autoScrollVelocity = 0
      pointerDrag.lastPointerX = null
      pointerDrag.lastPointerY = null
    }
  }

  function applyDragAutoScroll() {
    if (!pointerDrag || !pointerDrag.dragging) {
      stopDragAutoScroll()
      return
    }

    const currentShell = ensureShell()
    const list = currentShell.tabList
    const velocity = Number(pointerDrag.autoScrollVelocity) || 0
    if (!list || Math.abs(velocity) < 0.1) {
      autoScrollRafId = 0
      return
    }

    const previousScrollTop = list.scrollTop
    const maxScrollTop = Math.max(0, list.scrollHeight - list.clientHeight)
    const nextScrollTop = Math.max(0, Math.min(maxScrollTop, previousScrollTop + velocity))
    if (Math.abs(nextScrollTop - previousScrollTop) < 0.1) {
      autoScrollRafId = 0
      return
    }

    list.scrollTop = nextScrollTop

    const pointerX = Number(pointerDrag.lastPointerX)
    const pointerY = Number(pointerDrag.lastPointerY)
    if (Number.isFinite(pointerX) && Number.isFinite(pointerY)) {
      updateDragGhost(pointerX, pointerY)
      const drop = resolveDropTarget(pointerX, pointerY)
      if (drop && onUpdateDropTarget) {
        onUpdateDropTarget(drop.tabId, drop.position)
      } else if (onUpdateDropTarget) {
        onUpdateDropTarget(null, null)
      }
    }

    autoScrollRafId = window.requestAnimationFrame(applyDragAutoScroll)
  }

  function updateDragAutoScroll(clientX, clientY) {
    const currentShell = ensureShell()
    const list = currentShell.tabList
    if (!pointerDrag || !list) return

    pointerDrag.lastPointerX = clientX
    pointerDrag.lastPointerY = clientY

    const rect = list.getBoundingClientRect()
    const withinHorizontalBounds = clientX >= rect.left && clientX <= rect.right
    const withinVerticalBounds = clientY >= rect.top && clientY <= rect.bottom

    if (!withinHorizontalBounds || !withinVerticalBounds) {
      stopDragAutoScroll()
      return
    }

    const edgeDistance = 40
    let velocity = 0

    if (clientY < rect.top + edgeDistance) {
      const progress = 1 - ((clientY - rect.top) / edgeDistance)
      velocity = -Math.max(4, progress * 18)
    } else if (clientY > rect.bottom - edgeDistance) {
      const progress = 1 - ((rect.bottom - clientY) / edgeDistance)
      velocity = Math.max(4, progress * 18)
    }

    pointerDrag.autoScrollVelocity = velocity
    if (Math.abs(velocity) < 0.1) {
      stopDragAutoScroll()
      return
    }

    if (!autoScrollRafId) {
      autoScrollRafId = window.requestAnimationFrame(applyDragAutoScroll)
    }
  }

  function showDragGhost(tabId, clientX, clientY) {
    const currentShell = ensureShell()
    const ghost = currentShell.dragGhost
    if (!ghost) return

    const treeItems = latestState && Array.isArray(latestState.treeTabs) ? latestState.treeTabs : []
    const draggedIds = latestState && latestState.drag && Array.isArray(latestState.drag.draggedIds)
      ? latestState.drag.draggedIds
      : [tabId]
    const ghostItems = draggedIds
      .map(id => treeItems.find(item => item && item.id === id))
      .filter(Boolean)
    const fallbackTab = findTab(tabId)
    const items = ghostItems.length
      ? ghostItems
      : [{
        id: tabId,
        tab: fallbackTab || { title: 'Tab' },
        subtreeSize: 1,
      }]
    const visibleItems = items.slice(0, 4)
    const extraCount = Math.max(0, items.length - visibleItems.length)

    ghost.innerHTML = `
      <div class="svb-drag-ghost__stack${items.length > 1 ? ' is-multi' : ''}">
        ${visibleItems.map((item, index) => {
          const subtreeSize = Number(item.subtreeSize) || 1
          const title = item.tab && item.tab.title ? item.tab.title : 'Tab'
          return `
            <div class="svb-drag-ghost__card" style="--svb-ghost-index:${index};--svb-ghost-x:${index * 6}px;--svb-ghost-y:${index * 8}px">
              <span class="svb-drag-ghost__icon"></span>
              <span class="svb-drag-ghost__title">${escapeHtml(title)}</span>
              ${subtreeSize > 1 ? `<span class="svb-drag-ghost__count">${subtreeSize}</span>` : ''}
            </div>
          `
        }).join('')}
        ${extraCount > 0 ? `<span class="svb-drag-ghost__more">+${extraCount}</span>` : ''}
      </div>
    `
    ghost.classList.add('is-visible')
    updateDragGhost(clientX, clientY)
  }

  function hideDragGhost() {
    const currentShell = shell
    const ghost = currentShell && currentShell.dragGhost
    if (!ghost) return

    ghost.classList.remove('is-visible')
    ghost.innerHTML = ''
    ghost.style.transform = ''
  }

  function finishPointerDrag(clientX, clientY, allowExternalDrop = true) {
    if (!pointerDrag) return
    stopDragAutoScroll()

    const drop = pointerDrag.dragging ? resolveDropTarget(clientX, clientY) : null
    if (pointerDrag.dragging && drop && onCommitDrop) {
      onCommitDrop(drop.tabId, drop.position)
    } else if (pointerDrag.dragging && allowExternalDrop && isPointOutsidePanel(clientX, clientY) && onCommitExternalDrop) {
      onCommitExternalDrop()
    } else if (pointerDrag.dragging && onClearDrag) {
      onClearDrag()
    }

    pointerDrag = null
    hideDragGhost()
  }

  function positionSubmenu(menuItem) {
    if (!menuItem) return
    const submenu = menuItem.querySelector('.svb-menu__submenu')
    if (!submenu) return

    menuItem.classList.remove('is-submenu-up')
    submenu.style.maxHeight = ''
    submenu.style.overflowY = ''
    submenu.style.visibility = 'hidden'
    submenu.style.display = 'block'

    const margin = 6
    const itemRect = menuItem.getBoundingClientRect()
    const submenuRect = submenu.getBoundingClientRect()
    const fitsBelow = itemRect.top - 5 + submenuRect.height <= window.innerHeight - margin

    if (!fitsBelow) {
      menuItem.classList.add('is-submenu-up')
    }

    const availableHeight = menuItem.classList.contains('is-submenu-up')
      ? Math.max(120, itemRect.bottom - margin)
      : Math.max(120, window.innerHeight - itemRect.top - margin)

    submenu.style.maxHeight = `${availableHeight}px`
    submenu.style.overflowY = 'auto'
    submenu.style.display = ''
    submenu.style.visibility = ''
  }

  if (dragShield) {
    dragShield.addEventListener('click', event => {
      if (contextMenu) {
        event.preventDefault()
        event.stopPropagation()
        contextMenu = null
        renderCurrent()
      }
    }, eventOptions)

    dragShield.addEventListener('contextmenu', event => {
      if (contextMenu) {
        event.preventDefault()
        event.stopPropagation()
        contextMenu = null
        renderCurrent()
      }
    }, eventOptions)
  }

  root.addEventListener('click', event => {
    if (event.target.closest('[data-role="rename-input"]')) return

    const menuAction = event.target.closest('[data-role="context-menu-action"]')
    if (menuAction) {
      event.preventDefault()
      event.stopPropagation()

      // Workspace rename is a renderer-side edit mode, not a store action.
      if (menuAction.getAttribute('data-action') === 'rename-workspace') {
        const wsId = Number(menuAction.getAttribute('data-workspace-id'))
        if (Number.isFinite(wsId)) renamingWorkspaceId = wsId
        contextMenu = null
        renderCurrent()
        return
      }

      if (menuAction.getAttribute('data-action') === 'move-new-workspace' && contextMenu) {
        const targetTabId = contextMenu.tabId
        const selIds = previousSelectedIds.includes(targetTabId) ? previousSelectedIds.slice() : [targetTabId]
        pendingMoveToWorkspaceTarget = { tabId: targetTabId, selectedIds: selIds }
        creatingWorkspace = true
        contextMenu = null
        renderCurrent()
        return
      }

      if (!menuAction.classList.contains('is-disabled') && contextMenu && onContextMenuAction) {
        const rawWs = menuAction.getAttribute('data-workspace-id')
        const workspaceId = rawWs === '' ? '' : (rawWs != null ? Number(rawWs) : null)
        const colorKey = menuAction.getAttribute('data-color-key')
        const bookmarkTreeId = menuAction.getAttribute('data-bookmark-tree-id')
        onContextMenuAction(menuAction.getAttribute('data-action'), {
          tabId: contextMenu.tabId,
          workspaceId: workspaceId === '' ? '' : (Number.isFinite(workspaceId) ? workspaceId : null),
          colorKey: typeof colorKey === 'string' ? colorKey : null,
          bookmarkTreeId: bookmarkTreeId || null,
        })
      }

      if (menuAction.getAttribute('data-action') === 'rename' && contextMenu) {
        startEditing(contextMenu.tabId)
      }

      contextMenu = null
      renderCurrent()
      return
    }

    if (contextMenu && !event.target.closest('.svb-menu')) {
      contextMenu = null
      renderCurrent()
      return
    }

    if (suppressClick) {
      suppressClick = false
      event.preventDefault()
      event.stopPropagation()
      return
    }

    const target = event.target.closest('[data-role]')
    if (!target) return

    const role = target.dataset.role
    const tabId = Number(target.getAttribute('data-tab-id'))

    if (role === 'switch-workspace') {
      const raw = target.getAttribute('data-workspace-id')
      const workspaceId = raw === '' || raw == null ? null : Number(raw)
      if (onSwitchWorkspace) onSwitchWorkspace(workspaceId)
      return
    }

    if (role === 'create-workspace') {
      creatingWorkspace = true
      renderCurrent()
      return
    }

    if (role === 'toggle-mute' && Number.isFinite(tabId)) {
      event.preventDefault()
      event.stopPropagation()
      if (onToggleMute) onToggleMute(tabId)
      return
    }

    if (role === 'activate-tab' && Number.isFinite(tabId)) {
      if (editingTabId === tabId) return
      const isPinnedTab = !!target.closest('.svb-pinned-tab')
      const selectionMode = event.shiftKey
        ? 'range'
        : (event.ctrlKey || event.metaKey)
          ? 'toggle'
          : 'single'

      if (isPinnedTab || !onSelectTab) {
        onActivateTab(tabId)
        return
      }

      onSelectTab(tabId, {
        mode: selectionMode,
        orderedVisibleIds: currentVisibleIds.slice(),
        activate: selectionMode === 'single',
      })
      return
    }

    if (role === 'close-tab' && Number.isFinite(tabId)) {
      event.stopPropagation()
      const tabButton = event.target.closest('.svb-tab')
      if (tabButton) {
        tabButton.style.pointerEvents = 'none'
        tabButton.classList.add('is-closing')
      }
      onCloseTab(tabId)
      return
    }

    if (role === 'toggle-collapse') {
      event.preventDefault()
      event.stopPropagation()
      if (suppressToggleClick) {
        suppressToggleClick = false
        return
      }
      if (Number.isFinite(tabId) && onToggleCollapse) {
        onToggleCollapse(tabId)
      }
      return
    }

    if (role === 'create-tab') {
      pendingScrollToActive = true
      pendingScrollSourceTabId = latestState && Number.isFinite(latestState.activeTabId)
        ? latestState.activeTabId
        : null
      onCreateTab()
    }
    if (role === 'create-folder') {
      pendingScrollToActive = true
      pendingScrollSourceTabId = latestState && Number.isFinite(latestState.activeTabId)
        ? latestState.activeTabId
        : null
      onCreateFolderTab()
    }
    if (role === 'create-child-tab' && Number.isFinite(tabId)) {
      pendingScrollToActive = true
      pendingScrollSourceTabId = latestState && Number.isFinite(latestState.activeTabId)
        ? latestState.activeTabId
        : null
      onCreateChildTab(tabId)
      return
    }
    if (role === 'ai-group-tabs') {
      event.preventDefault()
      event.stopPropagation()
      if (!settingsStore.get('aiGroupingEnabled')) return
      const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
      const apiKey = settingsStore.get(providerConfig.keySetting)
      if (!apiKey || !String(apiKey).trim()) {
        showToast(`⚠️ Please enter a ${providerConfig.label} API Key in Settings.`, 'warning', 4000)
        isSettingsOpen = true
        renderCurrent()
        setTimeout(() => {
          const input = root.querySelector('.svb-settings-view [data-role="ai-api-key-input"]')
          if (input) {
            input.focus()
            input.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
        }, 50)
        return
      }

      if (isAiGroupingInProgress) return
      isAiGroupingInProgress = true

      try {
        updateShellControls(shell, latestState, latestTreeTabs)
      } catch (err) {
        console.warn('[svb-ui] Failed to update shell controls before AI grouping', err)
      }

      Promise.resolve()
        .then(async () => {
          if (!onAiGroupTabs) return
          const res = await onAiGroupTabs()
          if (!res) return

          if (res.success) {
            if (res.count > 0) {
              const fCount = res.foldersCount || 1
              showToast(
                `✨ Organized ${res.count} tab${res.count === 1 ? '' : 's'} into ${fCount} folder${fCount === 1 ? '' : 's'}!`,
                'success',
                4000
              )
            } else {
              showToast('✨ All tabs are already organized in folders.', 'info', 3500)
            }
          } else {
            if (res.reason === 'missing-key') {
              const activeProvider = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
              showToast(`⚠️ Please enter a ${activeProvider.label} API Key in Settings.`, 'warning', 4000)
              isSettingsOpen = true
            } else if (res.reason === 'not-enough-tabs') {
              showToast('⚠️ At least 2 tabs are required for AI grouping.', 'warning', 3500)
            } else if (res.reason === 'api-error') {
              showToast(`❌ AI grouping failed: ${res.error || 'API error'}`, 'error', 5000)
            } else {
              showToast('❌ Failed to group tabs.', 'error', 4000)
            }
          }
        })
        .catch(err => {
          console.error('[svb-ui] AI grouping error', err)
          showToast(`❌ Error: ${err.message || 'Something went wrong'}`, 'error', 5000)
        })
        .finally(() => {
          isAiGroupingInProgress = false
          if (shell) {
            try {
              updateShellControls(shell, latestState, latestTreeTabs)
            } catch (_e) {
              void _e
            }
          }
          renderCurrent()
        })
      return
    }
    if (role === 'toggle-key-visibility') {
      event.preventDefault()
      event.stopPropagation()
      const keyInput = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="ai-api-key-input"]') : null
      const btn = event.target.closest('[data-role="toggle-key-visibility"]')
      if (keyInput) {
        const isPassword = keyInput.type === 'password'
        keyInput.type = isPassword ? 'text' : 'password'
        if (btn) {
          btn.textContent = isPassword ? '🙈 Hide key' : '👁 Show key'
        }
      }
      return
    }
    if (role === 'refresh-ai-models') {
      event.preventDefault()
      event.stopPropagation()
      const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
      const keyInput = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="ai-api-key-input"]') : null
      const apiKey = keyInput ? keyInput.value : settingsStore.get(providerConfig.keySetting)
      void loadModelsForProvider(providerConfig.id, apiKey, { autoTriggered: false })
      return
    }
    if (role === 'collapse-all') {
      event.preventDefault()
      event.stopPropagation()
      if (suppressCollapseAllClick) {
        suppressCollapseAllClick = false
        return
      }
      if (onCollapseAll) onCollapseAll()
      return
    }
    if (role === 'toggle-pinned') onTogglePinned()
    if (role === 'toggle-settings') {
      isSettingsOpen = !isSettingsOpen
      renderCurrent()
      if (isSettingsOpen && settingsStore.get('aiGroupingEnabled')) {
        const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
        const savedKey = String(settingsStore.get(providerConfig.keySetting) || '').trim()
        const savedModels = settingsStore.get(providerConfig.modelsSetting)
        if (savedKey && (!Array.isArray(savedModels) || savedModels.length === 0)) {
          void loadModelsForProvider(providerConfig.id, savedKey, { autoTriggered: true })
        }
      }
    }
  }, eventOptions)

  root.addEventListener('change', event => {
    const field = event.target.closest('.svb-settings-view input, .svb-settings-view select')
    if (!field) return
    const settingKey = field.name || field.dataset.settingKey
    if (!settingKey) return

    const rawValue = field.type === 'checkbox' ? field.checked : field.value
    const value = settingKey === 'autoCloseTabsDays' ? Number(rawValue) : rawValue
    settingsStore.set(settingKey, value)
    renderCurrent()

    if (field.dataset.role === 'ai-api-key-input') {
      if (aiModelFetchTimer) {
        clearTimeout(aiModelFetchTimer)
        aiModelFetchTimer = null
      }
      const trimmedKey = String(value || '').trim()
      if (trimmedKey) {
        const providerId = settingsStore.get('aiProvider') || 'gemini'
        void loadModelsForProvider(providerId, trimmedKey, { autoTriggered: true })
      }
    } else if (settingKey === 'aiProvider' || (settingKey === 'aiGroupingEnabled' && value === true)) {
      const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
      const savedKey = String(settingsStore.get(providerConfig.keySetting) || '').trim()
      const savedModels = settingsStore.get(providerConfig.modelsSetting)
      if (savedKey && (!Array.isArray(savedModels) || savedModels.length === 0)) {
        void loadModelsForProvider(providerConfig.id, savedKey, { autoTriggered: true })
      }
    }
  }, eventOptions)

  root.addEventListener('input', event => {
    const field = event.target.closest('.svb-settings-view input[type="password"], .svb-settings-view input[type="text"]')
    if (!field) return
    const settingKey = field.name || field.dataset.settingKey
    if (!settingKey) return
    const trimmedKey = field.value.trim()
    settingsStore.set(settingKey, trimmedKey)

    if (field.dataset.role === 'ai-api-key-input') {
      if (aiModelFetchTimer) {
        clearTimeout(aiModelFetchTimer)
        aiModelFetchTimer = null
      }
      const providerConfig = getProviderConfig(settingsStore.get('aiProvider') || 'gemini')
      if (!trimmedKey) {
        aiModelStatusByProvider.delete(providerConfig.id)
        lastFetchedKeyByProvider.delete(providerConfig.id)
        const statusEl = shell && shell.settingsView ? shell.settingsView.querySelector('[data-role="ai-models-status"]') : null
        if (statusEl) {
          statusEl.textContent = ''
          statusEl.className = 'svb-settings-status'
        }
        return
      }
      if (trimmedKey.length >= 8) {
        const activeProviderId = providerConfig.id
        aiModelFetchTimer = setTimeout(() => {
          aiModelFetchTimer = null
          void loadModelsForProvider(activeProviderId, trimmedKey, { autoTriggered: true })
        }, 500)
        if (typeof aiModelFetchTimer.unref === 'function') {
          aiModelFetchTimer.unref()
        }
      }
    }
  }, eventOptions)

  root.addEventListener('dblclick', event => {
    const input = event.target.closest('[data-role="rename-input"]')
    if (input) return
    if (event.target.closest('[data-role="close-tab"], [data-role="toggle-collapse"], [data-role="create-child-tab"], [data-role="toggle-mute"]')) return

    const tabButton = event.target.closest('.svb-tab[data-tab-id]:not(.is-compact)')
    if (!tabButton) return

    const tabId = Number(tabButton.getAttribute('data-tab-id'))
    if (!Number.isFinite(tabId)) return

    event.preventDefault()
    event.stopPropagation()

    const action = settingsStore.get('doubleClickAction')
    if (action === 'close') {
      onCloseTab(tabId)
    } else {
      startEditing(tabId)
    }
  }, eventOptions)

  root.addEventListener('pointerdown', event => {
    if (event.button === 1) {
      const tabButton = event.target.closest('.svb-tab[data-tab-id]')
      if (!tabButton || event.target.closest('[data-role="close-tab"], [data-role="toggle-collapse"], [data-role="create-child-tab"], [data-role="rename-input"], [data-role="toggle-mute"]')) return
      if (tabButton.classList.contains('svb-pinned-tab')) return

      const tabId = Number(tabButton.getAttribute('data-tab-id'))
      if (!Number.isFinite(tabId)) return

      event.preventDefault()
      event.stopPropagation()
      tabButton.style.pointerEvents = 'none'
      tabButton.classList.add('is-closing')
      onCloseTab(tabId)
      return
    }

    if (event.button !== 0) return
    if (event.target.closest('.svb-menu')) return
    if (event.target.closest('[data-role="rename-input"]')) return

    const toggleTarget = event.target.closest('[data-role="toggle-collapse"]')
    if (toggleTarget) {
      const tabButton = event.target.closest('.svb-tab[data-tab-id]')
      const tabIdRaw = toggleTarget.getAttribute('data-tab-id') || (tabButton ? tabButton.getAttribute('data-tab-id') : null)
      const tabId = Number(tabIdRaw)
      event.preventDefault()
      event.stopPropagation()
      suppressToggleClick = true
      if (Number.isFinite(tabId) && onToggleCollapse) {
        onToggleCollapse(tabId)
      }
      return
    }

    const collapseAllTarget = event.target.closest('[data-role="collapse-all"]')
    if (collapseAllTarget) {
      event.preventDefault()
      event.stopPropagation()
      suppressCollapseAllClick = true
      if (onCollapseAll) {
        onCollapseAll()
      }
      return
    }

    if (event.target.closest('[data-role="close-tab"], [data-role="create-child-tab"], [data-role="toggle-mute"]')) return

    const tabButton = event.target.closest('.svb-tab[data-tab-id]:not(.is-compact)')
    if (tabButton) {
      event.preventDefault()
    }
    if (!tabButton || !onStartDrag) return

    const tabId = Number(tabButton.getAttribute('data-tab-id'))
    const parentIdRaw = tabButton.getAttribute('data-parent-id')
    const sourceParentId = parentIdRaw === '' ? null : Number(parentIdRaw)
    if (!Number.isFinite(tabId)) return

    pointerDrag = {
      tabId,
      sourceParentId: Number.isFinite(sourceParentId) ? sourceParentId : null,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
      autoScrollVelocity: 0,
      lastPointerX: null,
      lastPointerY: null,
      pointerId: event.pointerId,
    }

    if (typeof tabButton.setPointerCapture === 'function') {
      try {
        tabButton.setPointerCapture(event.pointerId)
      } catch (_error) {
        void _error
      }
    }
  }, eventOptions)

  root.addEventListener('pointermove', event => {
    if (!pointerDrag) return

    const deltaX = event.clientX - pointerDrag.startX
    const deltaY = event.clientY - pointerDrag.startY
    const movedEnough = Math.abs(deltaX) >= 6 || Math.abs(deltaY) >= 6

    if (!pointerDrag.dragging && movedEnough) {
      pointerDrag.dragging = true
      suppressClick = true
      onStartDrag(pointerDrag.tabId, {
        sourceParentId: pointerDrag.sourceParentId,
      })
      showDragGhost(pointerDrag.tabId, event.clientX, event.clientY)
    }

    if (!pointerDrag.dragging) return
    updateDragGhost(event.clientX, event.clientY)
    updateDragAutoScroll(event.clientX, event.clientY)

    const drop = resolveDropTarget(event.clientX, event.clientY)
    if (drop && onUpdateDropTarget) {
      onUpdateDropTarget(drop.tabId, drop.position)
      return
    }

    if (onUpdateDropTarget) {
      onUpdateDropTarget(null, null)
    }
  }, eventOptions)

  root.addEventListener('pointerup', event => {
    finishPointerDrag(event.clientX, event.clientY)
  }, eventOptions)

  root.addEventListener('pointercancel', () => {
    finishPointerDrag(-1, -1, false)
  }, eventOptions)

  root.addEventListener('lostpointercapture', () => {
    finishPointerDrag(-1, -1, false)
  }, eventOptions)

  root.addEventListener('contextmenu', event => {
    if (event.target.closest('[data-role="rename-input"]') || event.target.closest('[data-role="workspace-name-input"]')) return

    const chip = event.target.closest('.svb-workspace[data-workspace-id]')
    if (chip) {
      const raw = chip.getAttribute('data-workspace-id')
      const workspaceId = raw === '' || raw == null ? null : Number(raw)
      if (!Number.isFinite(workspaceId)) return
      event.preventDefault()
      event.stopPropagation()
      const rootRect = root.getBoundingClientRect()
      contextMenu = {
        kind: 'workspace',
        workspaceId,
        x: event.clientX - rootRect.left,
        y: event.clientY - rootRect.top,
        viewportX: event.clientX,
        viewportY: event.clientY,
      }
      renderCurrent()
      return
    }

    const tabButton = event.target.closest('.svb-tab[data-tab-id]')
    if (!tabButton) return

    const tabId = Number(tabButton.getAttribute('data-tab-id'))
    if (!Number.isFinite(tabId)) return

    event.preventDefault()
    event.stopPropagation()

    root.classList.add('is-menu-open')
    
    const showMenu = () => {
      const rootRect = root.getBoundingClientRect()
      contextMenu = {
        tabId,
        x: event.clientX - rootRect.left,
        y: event.clientY - rootRect.top,
        viewportY: event.clientY,
        viewportX: event.clientX,
      }
      renderCurrent()
    }

    if (onOpenContextMenu) {
      const result = onOpenContextMenu(tabId)
      if (result && typeof result.then === 'function') {
        result.then(showMenu).catch(err => {
          console.error(err)
          root.classList.remove('is-menu-open')
        })
      } else {
        showMenu()
      }
    } else {
      showMenu()
    }
  }, eventOptions)

  root.addEventListener('pointerover', event => {
    const tabNode = event.target.closest('[data-role="activate-tab"][data-created-at]')
    if (tabNode) {
      const createdAt = Number(tabNode.getAttribute('data-created-at'))
      if (createdAt) {
        const baseTitle = tabNode.getAttribute('data-base-title') || ''
        let title = baseTitle
        
        if (tabNode.classList.contains('is-active')) {
          title += '\n\nOpened: Just now (Active)'
        } else {
          const now = Date.now()
          const ageMs = now - createdAt
          const ageDays = Math.floor(ageMs / (1000 * 60 * 60 * 24))
          const ageHours = Math.floor((ageMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          const ageMinutes = Math.floor((ageMs % (1000 * 60 * 60)) / (1000 * 60))
          
          title += '\n\nOpened: '
          if (ageDays > 0) title += `${ageDays}d `
          if (ageHours > 0) title += `${ageHours}h `
          if (ageDays === 0 && ageHours === 0) title += `${ageMinutes}m `
          title += 'ago'
        }
        
        tabNode.setAttribute('title', title)
      }
    }

    const menuItem = event.target.closest('.svb-menu__item.has-submenu')
    if (menuItem) positionSubmenu(menuItem)
    syncWorkspaceTitle(event.target.closest('.svb-workspace[data-workspace-name]'))
  }, eventOptions)

  root.addEventListener('pointerout', event => {
    if (!event.target.closest('.svb-workspace[data-workspace-name]')) return
    const next = event.relatedTarget instanceof Element ? event.relatedTarget.closest('.svb-workspace[data-workspace-name]') : null
    syncWorkspaceTitle(next)
  }, eventOptions)

  // Keep the active workspace icon inside the visible part of the scroller.
  function revealActiveWorkspace(scroller) {
    const active = scroller.querySelector('.svb-workspace.is-active')
    if (!active) return
    const start = active.offsetLeft
    const end = start + active.offsetWidth
    if (start < scroller.scrollLeft) {
      scroller.scrollLeft = start
    } else if (end > scroller.scrollLeft + scroller.clientWidth) {
      scroller.scrollLeft = end - scroller.clientWidth
    }
  }

  // Fade whichever edge has more icons hidden behind it.
  function syncWorkspaceScrollEdges(scroller) {
    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    scroller.classList.toggle('has-overflow-start', scroller.scrollLeft > 1)
    scroller.classList.toggle('has-overflow-end', maxScroll - scroller.scrollLeft > 1)
  }

  // The title line under the workspace icons previews the hovered workspace
  // and falls back to the active one. Text-only update; no re-render.
  function syncWorkspaceTitle(button) {
    const title = shell && shell.workspaceBar ? shell.workspaceBar.querySelector('.svb-workspaces__title') : null
    if (!title) return
    const text = button ? button.getAttribute('data-workspace-name') : title.getAttribute('data-active-name')
    if (title.textContent !== text) title.textContent = text || ''
    title.classList.toggle('is-preview', !!button && !button.classList.contains('is-active'))
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && pointerDrag) {
      event.preventDefault()
      suppressClick = false
      stopDragAutoScroll()
      finishPointerDrag(-1, -1, false)
      return
    }
    if (editingTabId != null && event.key === 'Escape') {
      event.preventDefault()
      stopEditing(true)
      return
    }
    if (!contextMenu || event.key !== 'Escape') return
    contextMenu = null
    renderCurrent()
  }, eventOptions)

  document.addEventListener('pointerdown', event => {
    if (!contextMenu) return
    if (root.contains(event.target)) return
    contextMenu = null
    renderCurrent()
  }, { capture: true, signal: eventController.signal })

  window.addEventListener('blur', () => {
    if (contextMenu) {
      contextMenu = null
      renderCurrent()
    }
  }, { signal: eventController.signal })

  root.addEventListener('keydown', event => {
    const input = event.target.closest('[data-role="rename-input"]')
    if (!input) return

    if (event.key === 'Enter') {
      event.preventDefault()
      stopEditing(false)
      return
    }

    if (event.key === 'Escape') {
      event.preventDefault()
      stopEditing(true)
    }
  }, eventOptions)

  root.addEventListener('focusout', event => {
    const input = event.target.closest('[data-role="rename-input"]')
    if (!input) return
    if (input.contains(event.relatedTarget)) return
    stopEditing(false)
  }, eventOptions)

  root.addEventListener('keydown', event => {
    const input = event.target.closest('[data-role="workspace-name-input"]')
    if (!input) return

    if (event.key === 'Enter') {
      event.preventDefault()
      stopWorkspaceInput(true, input.value)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      stopWorkspaceInput(false)
    }
  }, eventOptions)

  root.addEventListener('focusout', event => {
    if (!event.target.closest('[data-role="workspace-name-input"]')) return
    stopWorkspaceInput(false)
  }, eventOptions)

  function syncScroll(list, state, previousScrollTop) {
    if (typeof previousScrollTop !== 'number' && (!pendingScrollToActive || !state.activeTabId)) return
    if (!list) return
    if (typeof previousScrollTop === 'number') {
      list.scrollTop = previousScrollTop
    }

    if (!pendingScrollToActive || !state.activeTabId) return
    if (Number.isFinite(pendingScrollSourceTabId) && state.activeTabId === pendingScrollSourceTabId) {
      return
    }

    const activeTab = list.querySelector(`.svb-tab[data-tab-id="${state.activeTabId}"]`)
    if (activeTab) {
      if (activeTab.closest('.svb-pinned-folder-group')) {
        pendingScrollToActive = false
        pendingScrollSourceTabId = null
        return
      }

      const listRect = list.getBoundingClientRect()
      const activeRect = activeTab.getBoundingClientRect()
      const epsilon = 1

      let stickyTopLimit = listRect.top
      const topButtons = list.querySelector('.svb-new-item-buttons.is-inline.is-top')
      if (topButtons) {
        const btnRect = topButtons.getBoundingClientRect()
        stickyTopLimit = Math.max(stickyTopLimit, btnRect.bottom)
      }
      const pinnedGroups = list.querySelectorAll('.svb-pinned-folder-group')
      for (const group of pinnedGroups) {
        const groupRect = group.getBoundingClientRect()
        stickyTopLimit = Math.max(stickyTopLimit, groupRect.bottom)
      }

      const visibleTop = stickyTopLimit + 2
      const visibleBottom = listRect.bottom - 2

      if (activeRect.top < visibleTop - epsilon) {
        list.scrollTop += activeRect.top - visibleTop
      } else if (activeRect.bottom > visibleBottom + epsilon) {
        list.scrollTop += activeRect.bottom - visibleBottom
      }
    }

    pendingScrollToActive = false
    pendingScrollSourceTabId = null
  }

  function syncOverflowState() {
    const currentShell = ensureShell()
    const frame = currentShell.frame
    const list = currentShell.tabList
    if (!frame || !list) return

    const hasScroll = list.scrollHeight > list.clientHeight + 1
    frame.classList.toggle('has-scroll', hasScroll)
  }

  function positionContextMenu() {
    const currentShell = ensureShell()
    const menu = currentShell.menuHost.querySelector('.svb-menu')
    if (!menu || !contextMenu) return

    const margin = 10
    const rect = menu.getBoundingClientRect()
    const panelPosition = settingsStore.get('panelPosition')
    const isRight = panelPosition === 'right'

    // Vertical positioning
    let top = contextMenu.y
    if (contextMenu.viewportY + rect.height > window.innerHeight - margin) {
      top = contextMenu.y - rect.height
      if (contextMenu.viewportY - rect.height < margin) {
        const rootRect = root.getBoundingClientRect()
        top = window.innerHeight - rect.height - margin - rootRect.top
      }
    }

    // Horizontal positioning
    let left = contextMenu.x
    if (isRight) {
      // Position to the left of the cursor
      left = contextMenu.x - rect.width
      // Ensure it doesn't go off-screen to the left
      if (contextMenu.viewportX - rect.width < margin) {
        left = margin - root.getBoundingClientRect().left
      }
    } else {
      // Default: position to the right of the cursor
      // Ensure it doesn't go off-screen to the right
      if (contextMenu.viewportX + rect.width > window.innerWidth - margin) {
        left = window.innerWidth - rect.width - margin - root.getBoundingClientRect().left
      }
    }

    menu.style.left = `${left}px`
    menu.style.top = `${top}px`
    menu.classList.toggle('is-right-side', isRight)
  }
  return {
    render(state) {
      if (!state) return
      latestState = state
      latestTreeTabs = Array.isArray(state.treeTabs) ? state.treeTabs : []
      updateTabsLookup(state)
      renderCurrent = () => this.render(latestState)
      const currentShell = ensureShell()
      root.classList.toggle('is-menu-open', !!contextMenu)
      const visualState = buildVisualState(state)
      const treeTabs = Array.isArray(state.treeTabs) ? state.treeTabs : []
      const isDragging = visualState.draggedIdSet.size > 0
      const currentPinnedFolderIds = new Set()
      for (const item of treeTabs) {
        const tab = findTab(item.id)
        if (tab && tab.vivExtData && tab.vivExtData.pinnedFolder) {
          currentPinnedFolderIds.add(item.id)
        }
      }
      const currentNewTabPlacement = settingsStore.get('newTabPlacement') || 'bottom'
      const newTabPlacementChanged = currentNewTabPlacement !== previousNewTabPlacement
      const currentTreeLineStyle = settingsStore.get('treeLineStyle') || 'classic'
      const treeLineStyleChanged = currentTreeLineStyle !== previousTreeLineStyle
      const currentAiGroupingEnabled = !!settingsStore.get('aiGroupingEnabled')
      const aiGroupingEnabledChanged = currentAiGroupingEnabled !== previousAiGroupingEnabled
      const currentAiProvider = settingsStore.get('aiProvider') || 'gemini'
      const aiProviderChanged = currentAiProvider !== previousAiProvider
      const roundedGuides = currentTreeLineStyle === 'rounded'
        ? computeRoundedGuideMap(treeTabs, state.activeTabId)
        : null
      const isSettingsOpenChanged = isSettingsOpen !== previousIsSettingsOpen
      const pinnedFolderChanged = currentPinnedFolderIds.size !== previousPinnedFolderIds.size
        || [...currentPinnedFolderIds].some(id => !previousPinnedFolderIds.has(id))
      const structureChanged = pinnedFolderChanged
        || newTabPlacementChanged
        || treeLineStyleChanged
        || aiGroupingEnabledChanged
        || aiProviderChanged
        || isSettingsOpenChanged
        || !areTabOrdersEqual(previousPinnedTabsSnapshot, state.pinnedTabs)
        || !isSameTreeShape(previousTreeTabsSnapshot, treeTabs)
      const contentChangedIds = structureChanged
        ? new Set()
        : collectContentChangedIds(previousPinnedTabsSnapshot, state.pinnedTabs, previousTreeTabsSnapshot, treeTabs)

      if (structureChanged || currentVisibleIds.length !== treeTabs.length) {
        currentVisibleIds = treeTabs.map(item => item.id)
      }
      const activeTabChanged = state.activeTabId !== previousActiveTabId
      const activeRegularTabVisible = Number.isFinite(state.activeTabId) && currentVisibleIds.includes(state.activeTabId)
      if (activeTabChanged && activeRegularTabVisible) {
        pendingScrollToActive = true
        pendingScrollSourceTabId = previousActiveTabId
      }
      if (!structureChanged) {
        updateVisualOnlyNodes(state, treeTabs, visualState, currentShell, contentChangedIds, currentTreeLineStyle, roundedGuides)
        syncPinnedGrid(currentShell.pinnedGrid)
        syncScroll(currentShell.tabList, state)
      } else {
        const previousScrollTop = currentShell.tabList ? currentShell.tabList.scrollTop : 0
        const previousRects = measureTabRects()
        const empty = state.ready && state.tabs.length === 0 && state.pinnedTabs.length === 0
        const emptyMessage = state.outsideWorkspace
          ? 'No tabs outside workspaces'
          : state.filteredByWorkspace
            ? 'No tabs in this workspace'
            : 'No tabs in this window'

        updateShellControls(currentShell, state, treeTabs)

        const activeKeys = new Set()
        const pinnedNodes = state.pinnedTabs.map(tab => {
          activeKeys.add(getTabKey(tab, true))
          return getOrUpdateTabNode(tab, true, state.canCloseVisibleTabs, null, visualState)
        })

        const pinnedFolderIds = new Set()
        for (const item of treeTabs) {
          const tab = findTab(item.id)
          if (tab && tab.vivExtData && tab.vivExtData.pinnedFolder) {
            pinnedFolderIds.add(item.id)
          }
        }

        const regularNodes = []
        let currentPinnedFolderId = null
        let currentGroupNodes = []

        const flushCurrentStickyGroup = () => {
          if (currentPinnedFolderId != null && currentGroupNodes.length > 0) {
            let group = pinnedFolderGroupsById.get(currentPinnedFolderId)
            if (!group) {
              group = document.createElement('div')
              group.className = 'svb-pinned-folder-group'
              group.setAttribute('data-pinned-folder-id', String(currentPinnedFolderId))
              pinnedFolderGroupsById.set(currentPinnedFolderId, group)
            }
            syncChildren(group, currentGroupNodes)
            regularNodes.push(group)
            currentPinnedFolderId = null
            currentGroupNodes = []
          }
        }

        for (const item of treeTabs) {
          const tab = findTab(item.id)
          if (!tab) continue
          activeKeys.add(getTabKey(tab, false))
          const node = getOrUpdateTabNode(tab, false, state.canCloseVisibleTabs, item, visualState, currentTreeLineStyle, roundedGuides)

          let parentPinnedFolderId = null
          if (pinnedFolderIds.has(item.id)) {
            parentPinnedFolderId = item.id
          } else if (item.ancestorIds && item.ancestorIds.length > 0) {
            parentPinnedFolderId = item.ancestorIds.find(id => pinnedFolderIds.has(id)) || null
          }

          if (parentPinnedFolderId != null) {
            if (currentPinnedFolderId != null && currentPinnedFolderId !== parentPinnedFolderId) {
              flushCurrentStickyGroup()
            }
            currentPinnedFolderId = parentPinnedFolderId
            currentGroupNodes.push(node)
          } else {
            flushCurrentStickyGroup()
            regularNodes.push(node)
          }
        }
        flushCurrentStickyGroup()

        for (const [folderId, group] of pinnedFolderGroupsById.entries()) {
          if (!pinnedFolderIds.has(folderId)) {
            group.remove()
            pinnedFolderGroupsById.delete(folderId)
          }
        }

        pruneTabNodes(activeKeys)

        syncChildren(currentShell.pinnedGrid, pinnedNodes)
        currentShell.pinnedSection.style.display = state.pinnedTabs.length ? '' : 'none'

        const isTopMode = currentNewTabPlacement === 'top'
        currentShell.inlineNewTabButton.classList.toggle('is-top', isTopMode)

        let listNodes
        if (empty) {
          listNodes = isTopMode
            ? [currentShell.inlineNewTabButton, currentShell.emptyMessage]
            : [currentShell.emptyMessage, currentShell.inlineNewTabButton]
          currentShell.emptyMessage.textContent = emptyMessage
        } else if (isTopMode) {
          let insertIndex = 0
          for (let i = 0; i < regularNodes.length; i++) {
            if (regularNodes[i].classList && regularNodes[i].classList.contains('svb-pinned-folder-group')) {
              insertIndex = i + 1
            } else {
              break
            }
          }
          listNodes = [
            ...regularNodes.slice(0, insertIndex),
            currentShell.inlineNewTabButton,
            ...regularNodes.slice(insertIndex),
          ]
        } else {
          listNodes = regularNodes.concat(currentShell.inlineNewTabButton)
        }

        syncChildren(currentShell.tabList, listNodes)

        if (isTopMode) {
          let topOffset = 0
          for (let i = 0; i < regularNodes.length; i++) {
            if (regularNodes[i].classList && regularNodes[i].classList.contains('svb-pinned-folder-group')) {
              topOffset += (regularNodes[i].offsetHeight || 0)
            } else {
              break
            }
          }
          currentShell.inlineNewTabButton.style.top = `${topOffset}px`
        } else {
          currentShell.inlineNewTabButton.style.top = ''
        }

        syncPinnedGrid(currentShell.pinnedGrid)
        syncWorkspaceStrip(currentShell.workspaceBar)
        updateContextMenu(currentShell, state)

        syncOverflowState()
        syncScroll(currentShell.tabList, state, previousScrollTop)
        const enteringNodeSnapshot = new Set(pendingEnterNodes)
        if (!isDragging) {
          animateMovedTabs(previousRects, enteringNodeSnapshot)
        }
        flushEnterAnimations()
      }

      previousPinnedTabsSnapshot = state.pinnedTabs
      previousTreeTabsSnapshot = treeTabs
      previousPinnedFolderIds = currentPinnedFolderIds
      previousActiveTabId = state.activeTabId
      previousCanCloseVisibleTabs = state.canCloseVisibleTabs
      previousPanelPinned = state.panelPinned
      previousIsSettingsOpen = isSettingsOpen
      previousCreatingWorkspace = creatingWorkspace
      previousIsAiGroupingInProgress = isAiGroupingInProgress
      previousNewTabPlacement = currentNewTabPlacement
      previousTreeLineStyle = currentTreeLineStyle
      previousAiGroupingEnabled = currentAiGroupingEnabled
      previousAiProvider = currentAiProvider
      previousSelectedIds = visualState.selectedIds.slice()
      previousDraggedIds = visualState.draggedIds.slice()
      previousDropTargetId = visualState.dropTargetId
      previousDropPosition = visualState.dropPosition
      if (editingTabId != null) {
        const input = root.querySelector(`.svb-tab__title-input[data-tab-id="${editingTabId}"]`)
        if (input && document.activeElement !== input) {
          input.focus()
          input.select()
        }
      }
    },

    dispose() {
      if (activeToastTimer) {
        clearTimeout(activeToastTimer)
        activeToastTimer = null
      }
      if (aiModelFetchTimer) {
        clearTimeout(aiModelFetchTimer)
        aiModelFetchTimer = null
      }
      if (pinnedGridObserver) pinnedGridObserver.disconnect()
      if (workspaceBarObserver) workspaceBarObserver.disconnect()
      eventController.abort()
      stopDragAutoScroll()
      pointerDrag = null
      hideDragGhost()
      contextMenu = null
      pendingEnterNodes.clear()
      tabNodesByKey.clear()
      pinnedFolderGroupsById.clear()
      renderCurrent = () => {}
      latestState = null
      latestTreeTabs = []
    },
  }
}

module.exports = { createSidebarRenderer, renderContextMenu }

    },
    "diagnostics/activation-trace.js": function(require, module, exports) {
// Temporary, bounded diagnostics. Never retain titles, URLs or error messages.
function createActivationTrace(raw, capacity = 2000) {
  const records = []
  let sequence = 0
  let operation = 0
  const started = Date.now()
  const removers = []
  function record(event, data = {}) {
    records.push({ sequence: ++sequence, ms: Date.now() - started, event, data })
    if (records.length > capacity) records.shift()
  }
  const summarizeTabs = tabs => Array.isArray(tabs) ? tabs.map(tab => ({
    id: tab.id, index: tab.index, active: tab.active, pinned: tab.pinned,
    openerTabId: tab.openerTabId, windowId: tab.windowId,
  })) : undefined
  const api = { ...raw }
  for (const name of ['activateTab', 'closeTab', 'closeTabs', 'getTabs', 'moveTab', 'syncNativeSelection']) {
    if (typeof raw[name] !== 'function') continue
    api[name] = (...args) => {
      const id = ++operation
      record(`api.${name}.start`, { id, args: args.map(arg => Array.isArray(arg) ? arg.slice() : arg) })
      try {
        const result = raw[name](...args)
        const done = value => record(`api.${name}.done`, { id, tabs: name === 'getTabs' ? summarizeTabs(value) : undefined })
        if (result && typeof result.then === 'function') {
          result.then(done, () => record(`api.${name}.error`, { id }))
        } else done(result)
        return result
      } catch (error) {
        record(`api.${name}.error`, { id })
        throw error
      }
    }
  }
  if (raw.onActivated) removers.push(raw.onActivated(info => record('browser.activated', {
    tabId: info.tabId, windowId: info.windowId,
  })))
  if (raw.onRemoved) removers.push(raw.onRemoved((tabId, info) => record('browser.removed', {
    tabId, windowId: info && info.windowId, isWindowClosing: info && info.isWindowClosing,
  })))
  return {
    api, record,
    snapshot: () => JSON.parse(JSON.stringify(records)),
    dispose: () => removers.forEach(remove => { if (typeof remove === 'function') remove() }),
  }
}

function installTraceDownload(trace, root, getContext) {
  let dialog = null
  function download() {
    const payload = { format: 'svb-activation-trace-v1', capturedAt: new Date().toISOString(), context: getContext(), events: trace.snapshot() }
    if (dialog) dialog.remove()
    dialog = document.createElement('dialog')
    dialog.style.cssText = 'width: min(720px, 85vw); padding: 20px; background: #242424; color: white; border: 1px solid #888; border-radius: 8px;'
    const heading = document.createElement('h2')
    heading.textContent = 'Журнал активації вкладок'
    const help = document.createElement('p')
    help.textContent = 'Скопіюй текст (Ctrl+A, Ctrl+C) і надішли його в чат або збережи у файл .json.'
    const field = document.createElement('textarea')
    field.readOnly = true
    field.setAttribute('aria-label', 'Журнал активації вкладок JSON')
    field.style.cssText = 'display: block; width: 100%; height: 45vh; margin-bottom: 12px;'
    field.value = JSON.stringify(payload, null, 2)
    const save = document.createElement('button')
    save.textContent = 'Зберегти JSON'
    save.onclick = () => {
      const url = URL.createObjectURL(new Blob([field.value], { type: 'application/json' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `svb-activation-${Date.now()}.json`
      dialog.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    }
    const close = document.createElement('button')
    close.textContent = 'Закрити'
    close.onclick = () => { dialog.remove(); dialog = null }
    dialog.append(heading, help, field, save, close)
    document.body.appendChild(dialog)
    dialog.showModal()
    field.focus()
    field.select()
  }

  // Capture before rendering can replace the clicked row.
  function click(event) {
    const target = event.target.closest('[data-role]')
    if (target && target.dataset.role === 'activation-trace') {
      event.preventDefault()
      event.stopPropagation()
      download()
      return
    }
    if (target) trace.record('panel.click', { role: target.dataset.role, tabId: Number(target.dataset.tabId) || null })
  }
  function key(event) {
    if (event.ctrlKey && event.altKey && event.shiftKey && event.code === 'KeyD') {
      event.preventDefault()
      event.stopPropagation()
      download()
    }
  }
  root.addEventListener('click', click, true)
  window.addEventListener('keydown', key, true)
  window.__svbDownloadActivationTrace = download
  return () => {
    root.removeEventListener('click', click, true)
    window.removeEventListener('keydown', key, true)
    delete window.__svbDownloadActivationTrace
    if (dialog) dialog.remove()
    trace.dispose()
  }
}

module.exports = { createActivationTrace, installTraceDownload }

    },
    "entry.js": function(require, module, exports) {
const { waitForBrowser } = require('./bootstrap/wait-for-browser.js')
const { mountRoot, shouldMountInCurrentWindow } = require('./bootstrap/mount-root.js')
const { createTabStore } = require('./store/tab-store.js')
const { createPanelStore } = require('./store/panel-store.js')
const { createSelectionStore } = require('./store/selection-store.js')
const { createDragStore } = require('./store/drag-store.js')
const { createTabsApi } = require('./adapters/tabs-api.js')
const { createThemeAdapter } = require('./adapters/theme.js')
const { createLayoutAdapter } = require('./adapters/layout.js')
const { createSidebarRenderer } = require('./ui/render.js')
const { settingsStore } = require('./store/settings-store.js')

const { createActivationTrace, installTraceDownload } = require('./diagnostics/activation-trace.js')

const APP_ID = 'svb-root'

function createTabLookupCache() {
  let tabStateRef = null
  let cached = null

  return function getLookup(tabState) {
    if (tabStateRef === tabState && cached) {
      return cached
    }

    const pinnedTabs = Array.isArray(tabState && tabState.pinnedTabs) ? tabState.pinnedTabs : []
    const tabs = Array.isArray(tabState && tabState.tabs) ? tabState.tabs : []
    const treeTabs = Array.isArray(tabState && tabState.treeTabs) ? tabState.treeTabs : []
    const visibleIds = []
    const visibleIdSet = new Set()
    const treeItemsById = new Map()

    for (const tab of pinnedTabs) {
      visibleIds.push(tab.id)
      visibleIdSet.add(tab.id)
    }
    for (const tab of tabs) {
      visibleIds.push(tab.id)
      visibleIdSet.add(tab.id)
    }
    for (const item of treeTabs) {
      treeItemsById.set(item.id, item)
    }

    cached = { visibleIds, visibleIdSet, treeItemsById }
    tabStateRef = tabState
    return cached
  }
}

async function main() {
  if (window.__svbInitialized) return
  window.__svbInitialized = true

  await waitForBrowser()

  if (!shouldMountInCurrentWindow()) return

  if (typeof chrome !== 'undefined' && chrome.windows && typeof chrome.windows.getCurrent === 'function') {
    const currentWindow = await new Promise(resolve => {
      try {
        chrome.windows.getCurrent({ populate: false }, win => resolve(win || null))
      } catch (_error) {
        resolve(null)
      }
    })
    if (currentWindow && (currentWindow.type === 'popup' || currentWindow.type === 'devtools')) {
      return
    }
  }

  const mount = mountRoot(APP_ID)
  if (!mount) {
    window.__svbInitialized = false
    return
  }

  const theme = createThemeAdapter(mount.root)
  const panelStore = createPanelStore()
  await panelStore.init()
  await settingsStore.init()
  const layout = createLayoutAdapter({
    root: mount.root,
    host: mount.host,
    trigger: mount.trigger,
    dragShield: mount.dragShield,
    panelStore,
  })
  const activationTrace = createActivationTrace(createTabsApi())
  const api = activationTrace.api
  const store = createTabStore(api)
  const selectionStore = createSelectionStore()
  const dragStore = createDragStore()
  const renderer = createSidebarRenderer({
    root: mount.root,
    dragShield: mount.dragShield,
    onActivateTab: id => {
      selectionStore.clear()
      store.activateTab(id)
    },
    onCloseTab: id => store.closeTab(id),
    onCreateTab: () => store.createTab(),
    onCreateFolderTab: () => store.createFolderTab(),
    onCreateChildTab: id => store.createChildTab(id),
    onRenameTab: (id, title) => { void store.renameTab(id, title) },
    onTogglePinned: () => panelStore.togglePinned(),
    onSwitchWorkspace: workspaceId => { void store.switchToWorkspace(workspaceId) },
    onCreateWorkspace: name => { void store.createWorkspace(name) },
    onCreateWorkspaceAndMove: (name, tabId, selectedIds) => {
      void store.createWorkspaceAndMoveSelection(tabId, selectedIds, name)
    },
    onRenameWorkspace: (workspaceId, name) => { void store.renameWorkspace(workspaceId, name) },
    onToggleMute: id => {
      const selectedIds = selectionStore.getState().selectedIds || []
      void store.toggleMutedForSelection(id, selectedIds)
    },
    onToggleCollapse: id => { void store.toggleCollapsed(id) },
    onCollapseAll: () => { void store.collapseAll() },
    onAiGroupTabs: () => store.aiGroupTabs(),
    onOpenContextMenu: id => {
      const selectedIds = latestSelectionState.selectedIds || []
      if (!selectedIds.includes(id)) {
        selectionStore.selectSingle(id)
      }
      if (store.refreshWorkspaces) {
        return store.refreshWorkspaces()
      }
    },
    onContextMenuAction: (action, payload) => {
      if (action === 'delete-workspace') {
        void store.deleteWorkspace(payload && payload.workspaceId)
        return
      }

      const tabId = payload && payload.tabId
      const selectedIds = latestSelectionState.selectedIds || []
      if (!Number.isFinite(tabId)) return

      if (action === 'restore-closed') {
        store.restoreLastClosedTab()
      } else if (action === 'new-child') {
        store.createChildTab(tabId)
      } else if (action === 'new-sibling') {
        store.createSiblingTab(tabId)
      } else if (action === 'new-folder-child') {
        store.createFolderTabAt(tabId, 'inside')
      } else if (action === 'new-folder-sibling') {
        store.createFolderTabAt(tabId, 'after')
      } else if (action === 'new-folder-above') {
        store.createFolderTabAt(tabId, 'before')
      } else if (action === 'move-top') {
        void store.moveSelectionToTop(tabId, selectedIds)
      } else if (action === 'move-bottom') {
        void store.moveSelectionToBottom(tabId, selectedIds)
      } else if (action === 'move-window') {
        void store.moveSelectionToNewWindow(tabId, selectedIds)
      } else if (action === 'move-workspace') {
        void store.moveSelectionToWorkspace(tabId, selectedIds, payload.workspaceId)
      } else if (action === 'move-new-workspace') {
        void store.createWorkspaceAndMoveSelection(tabId, selectedIds)
      } else if (action === 'toggle-pin') {
        void store.togglePinnedForSelection(tabId, selectedIds)
      } else if (action === 'toggle-mute') {
        void store.toggleMutedForSelection(tabId, selectedIds)
      } else if (action === 'hibernate-active') {
        void store.hibernateActiveTab(tabId)
      } else if (action === 'hibernate-other') {
        void store.hibernateOtherTabs(tabId)
      } else if (action === 'hibernate') {
        void store.hibernateSelection(tabId, selectedIds)
      } else if (action === 'reload') {
        void store.reloadSelection(tabId, selectedIds)
      } else if (action === 'bookmark-tab') {
        void store.bookmarkSelection(tabId, selectedIds)
      } else if (action === 'copy-url') {
        void store.copySelectionUrl(tabId, selectedIds)
      } else if (action === 'copy-title') {
        void store.copySelectionTitle(tabId, selectedIds)
      } else if (action === 'copy-markdown') {
        void store.copySelectionMarkdown(tabId, selectedIds)
      } else if (action === 'set-color') {
        void store.setColorForSelection(tabId, selectedIds, payload.colorKey)
      } else if (action === 'duplicate') {
        void store.duplicateTab(tabId)
      } else if (action === 'save-tree-bookmark') {
        void store.saveTreeAsBookmark(tabId)
      } else if (action === 'open-saved-tree') {
        void store.openSavedBookmarkTree(payload.bookmarkTreeId)
      } else if (action === 'delete-saved-tree') {
        void store.deleteSavedBookmarkTree(payload.bookmarkTreeId)
      } else if (action === 'close') {
        store.closeSelection(tabId, selectedIds)
      } else if (action === 'close-other') {
        store.closeOtherTabs(tabId, selectedIds)
      } else if (action === 'close-below') {
        store.closeTabsBelow(tabId)
      } else if (action === 'close-above') {
        store.closeTabsAbove(tabId)
      }
    },
    onStartDrag: (id, meta) => {
      const { visibleIds, treeItemsById } = getTabLookup(latestTabState)
      const selectedIds = latestSelectionState.selectedIds || []
      const draggedIds = selectedIds.includes(id)
        ? visibleIds
          .filter(tabId => selectedIds.includes(tabId))
          .filter(tabId => {
            const item = treeItemsById.get(tabId)
            return !(item && Array.isArray(item.ancestorIds) && item.ancestorIds.some(ancestorId => selectedIds.includes(ancestorId)))
          })
        : [id]

      dragStore.startDrag(draggedIds, meta)
    },
    onUpdateDropTarget: (targetId, position) => {
      dragStore.updateDropTarget(targetId, position)
    },
    onCommitDrop: (targetId, position) => {
      const dragState = dragStore.getState()
      const draggedIds = dragState.draggedIds
      if (!Array.isArray(draggedIds) || draggedIds.length === 0 || !Number.isFinite(targetId) || !position) {
        dragStore.clear()
        return
      }

      void store.moveTreeTabs(draggedIds, targetId, position).finally(() => {
        dragStore.clear()
      })
    },
    onCommitExternalDrop: () => {
      const dragState = dragStore.getState()
      const draggedIds = dragState.draggedIds
      if (!Array.isArray(draggedIds) || draggedIds.length === 0) {
        dragStore.clear()
        return
      }

      void store.moveSelectionToNewWindow(draggedIds[0], draggedIds).finally(() => {
        dragStore.clear()
      })
    },
    onCommitExternalContentDrop: ({ url, text, targetId, position }) => {
      if (!url && !text) return

      let finalUrl = null
      if (typeof url === "string" && url) {
        finalUrl = url.split("\n").map(s => s.trim()).filter(s => s && !s.startsWith("#"))[0] || null
      }
      if (!finalUrl && typeof text === "string" && text) {
        const trimmed = text.trim()
        if (/^(https?|chrome|vivaldi|file|data):/i.test(trimmed)) {
          finalUrl = trimmed
        } else {
          finalUrl = `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`
        }
      }
      if (!finalUrl) return

      if (Number.isFinite(targetId) && position) {
        store.createTabAt(finalUrl, targetId, position)
      } else {
        store.createTab(null, { url: finalUrl })
      }
    },
    onClearDrag: () => {
      dragStore.clear()
    },
    onSelectTab: (id, payload) => {
      if (payload && payload.mode === 'toggle') {
        selectionStore.toggleSelected(id)
        return
      }

      if (payload && payload.mode === 'range') {
        const anchorId = selectionStore.getState().anchorId || id
        selectionStore.selectRange(anchorId, id, payload.orderedVisibleIds || [])
        return
      }

      selectionStore.selectSingle(id)
      if (!payload || payload.activate !== false) {
        store.activateTab(id)
      }
    },
  })

  let latestTabState = null
  let latestPanelState = panelStore.getState()
  let latestSelectionState = selectionStore.getState()
  let latestDragState = dragStore.getState()
  let previousVisibleActiveTabId = null
  const getTabLookup = createTabLookupCache()
  const entryEventController = new AbortController()
  const traceContext = () => ({
    activeTabId: latestTabState && latestTabState.activeTabId,
    direction: settingsStore.get('activateAfterClose'),
    adaptive: settingsStore.get('adaptiveActivation'),
    tree: latestTabState ? latestTabState.treeTabs.map(item => ({ id: item.id, parentId: item.parentId })) : [],
  })
  const unsubscribers = [installTraceDownload(activationTrace, mount.root, traceContext)]

  function syncView() {
    if (!latestTabState) return

    renderer.render({
      ...latestTabState,
      pinnedTabs: latestTabState.pinnedTabs,
      tabs: latestTabState.tabs,
      treeTabs: latestTabState.treeTabs,
      drag: latestDragState,
      selectedIds: latestSelectionState.selectedIds,
      panelPinned: latestPanelState.pinned,
    })
    layout.apply()
  }

  unsubscribers.push(store.subscribe(state => {
    latestTabState = state
    activationTrace.record('store.snapshot', traceContext())
    const { visibleIds, treeItemsById } = getTabLookup(state)
    const activeRegularVisible = Number.isFinite(state.activeTabId) && treeItemsById.has(state.activeTabId)
    const activeTabChanged = state.activeTabId !== previousVisibleActiveTabId

    if (
      activeTabChanged
      && activeRegularVisible
      && latestSelectionState.selectedIds.length <= 1
      && latestSelectionState.selectedIds[0] !== state.activeTabId
    ) {
      selectionStore.selectSingle(state.activeTabId, { source: 'browser' })
    } else {
      selectionStore.retainValid(visibleIds)
    }

    previousVisibleActiveTabId = activeRegularVisible ? state.activeTabId : previousVisibleActiveTabId
    syncView()
  }))

  unsubscribers.push(panelStore.subscribe(state => {
    latestPanelState = state
    syncView()
  }))

  unsubscribers.push(selectionStore.subscribe((state, source) => {
    latestSelectionState = state
    // Browser events only update our display. Replaying them into Vivaldi's
    // index-based highlight API can activate a different tab during removal.
    if (source !== 'browser' && state.selectedIds && state.selectedIds.length > 0) {
      api.syncNativeSelection(state.selectedIds)
    }
    syncView()
  }))

  unsubscribers.push(dragStore.subscribe(state => {
    latestDragState = state
    syncView()
  }))

  unsubscribers.push(settingsStore.subscribe(() => {
    syncView()
    if (store && typeof store.runAutoCloseJob === 'function') {
      store.runAutoCloseJob().catch(error => console.warn('[svb] auto-close failed', error))
    }
  }))

  theme.start()
  layout.start()
  window.__svbDispose = () => {
    entryEventController.abort()
    while (unsubscribers.length) {
      const unsubscribe = unsubscribers.pop()
      if (typeof unsubscribe === 'function') {
        unsubscribe()
      }
    }
    if (typeof renderer.dispose === 'function') renderer.dispose()
    if (typeof layout.dispose === 'function') layout.dispose()
    if (typeof theme.dispose === 'function') theme.dispose()
    if (typeof store.dispose === 'function') store.dispose()
  }
  await store.init()
}

main().catch(error => {
  window.__svbInitialized = false
  if (typeof window.__svbDispose === 'function') {
    window.__svbDispose()
    window.__svbDispose = null
  }
  console.error('[svb] failed to initialize', error)
})

    }
  };
  const __cache = {};
  function __resolve(parentId, request) {
    if (!request.startsWith('.')) return request;
    const parentParts = parentId.split('/');
    parentParts.pop();
    const reqParts = request.split('/');
    for (const part of reqParts) {
      if (!part || part === '.') continue;
      if (part === '..') parentParts.pop();
      else parentParts.push(part);
    }
    const resolved = parentParts.join('/');
    return resolved.endsWith('.js') ? resolved : resolved + '.js';
  }
  function __require(id) {
    if (__cache[id]) return __cache[id].exports;
    if (!__modules[id]) throw new Error('Module not found: ' + id);
    const module = { exports: {} };
    __cache[id] = module;
    __modules[id](function(request) { return __require(__resolve(id, request)); }, module, module.exports);
    return module.exports;
  }
  __require('entry.js');
})();
