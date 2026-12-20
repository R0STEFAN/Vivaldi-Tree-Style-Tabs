# Release Notes (v2.4.1)

## 🚀 What's Fixed in v2.4.1

* **Scroll Lag Fix (`tabs.onUpdated` Debounce)**: Prevent rapid `loading`/`complete` status flickers during page scrolling from triggering repeated full tab-tree syncs and FPS drops.
* **UI Observer & Layer Optimization**: Reuse native panel `ResizeObserver`, ignore unrelated `#browser` DOM mutations, coalesce `layout`/`theme` updates via `requestAnimationFrame`, and drop idle `will-change` hints.

---

## 📦 Automated Tests
* Full test suite passing with **160 automated unit and integration tests**.
