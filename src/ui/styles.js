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
