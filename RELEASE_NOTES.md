# Release Notes (v2.4.2)

## 🚀 What's Fixed in v2.4.2

* **Background Tab Hibernation (`This Tab` / `Selected Tabs`)**: Fixed the `Hibernate` context menu to allow hibernating background or multi-selected tabs directly without switching away from the active tab, properly disabling the option on active or already-discarded tabs.
* **Collapsed vs. Expanded Tree Hibernation**: Fixed hibernation on collapsed branches to discard the parent and all non-active descendants while keeping the branch collapsed, whereas hibernating an expanded parent discards only the parent tab.

---

## 📦 Automated Tests
* Full test suite passing with **164 automated unit and integration tests**.
