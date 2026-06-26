# Phase 5: Verification & Testing Checklist

Use this checklist before handover. Mark each item only after you capture evidence (DevTools screenshot, console snippet, or short video clip).

## Test Matrix

| Target Area | Test Execution Steps | Expected Passing Criteria | Status |
|---|---|---|---|
| State Separation | 1) Open `/state-demo`.<br/>2) Search and add at least 2 products.<br/>3) In browser DevTools, inspect `localStorage.getItem("cart-storage")`.<br/>4) Open TanStack Query Devtools (or inspect network/query state) and confirm search results are query-managed. | Cart items persist in `localStorage` (`cart-storage`). Search result list remains in TanStack Query cache and is not copied into Zustand cart state. | [ ] |
| Atomic Rerenders | 1) Open React DevTools Profiler.<br/>2) Record while changing quantity of one cart item.<br/>3) Inspect components using only `useCartCount()`. | Components subscribing only to `useCartCount()` re-render only when count changes, not on unrelated item field updates. | [ ] |
| Search Throttling | 1) Open Network tab and clear logs.<br/>2) Type continuously in the search input (without pausing).<br/>3) Stop typing and observe request timing. | Search request is fired once after ~300ms pause (debounced), not per keystroke burst. | [ ] |
| Rollback Verification | 1) Temporarily block `/api/cart` in DevTools Network Request Blocking **or** force backend failure.<br/>2) Click **Add to Cart** on a product.<br/>3) Watch UI behavior. | Item appears immediately (optimistic update), then rolls back/disappears when request fails; no stale incorrect cart state remains. | [ ] |
| Hydration Validity | 1) Add cart items and reload page.<br/>2) Watch UI and browser console during hydration. | No hydration mismatch errors. Placeholder (e.g., `Cart: --`) appears briefly, then hydrated cart count/content appears correctly. | [ ] |

## Quick Evidence Template

Use this lightweight record per checklist row:

- **Date/Time:**
- **Tester:**
- **Environment:** (Browser + OS)
- **Evidence:** (screenshot/video/link)
- **Notes:**

## Optional PowerShell API sanity checks

```powershell
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/products/search?q=mo"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/cart"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/cart" -Method Post -ContentType "application/json" -Body '{"productId":1,"quantity":1}'
```
