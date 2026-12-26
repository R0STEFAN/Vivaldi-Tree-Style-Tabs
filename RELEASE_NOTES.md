# Release Notes (v2.5.1)

## 🛠️ Fixes & Improvements

* **Reopen Closed Tab Position**: Record tabs closed from the tree panel before removing them from state so **Reopen Closed Tab** restores them to their previous tree position when it is still present.
* **Reliable Tree & URL Matching**: Fall back to the next sibling if the previous sibling was closed, verify parent/sibling membership to avoid misplacement or ghost nodes, preserve `pendingUrl`, and retry matching when the restored tab URL arrives after initial creation.

---

## 📦 Automated Tests
* Full test suite passing with **183 automated unit and integration tests**.
