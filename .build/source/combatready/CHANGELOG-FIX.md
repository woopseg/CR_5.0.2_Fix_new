# Combat Ready! compatibility fix 5.0.3

## Fix
- Replaced the unqualified legacy `debounce(...)` call in `module/hooks.js`.
- Uses `foundry.utils.debounce` when available, with a small `setTimeout` fallback.
- This prevents `initHooks()` from throwing a `ReferenceError` before the module finishes its `ready` initialization and sets `api.isActive = true`.

## Scope
This is a minimal compatibility patch based on the supplied Combat Ready! 5.0.2 source. It does not claim full Foundry V14 compatibility; the original module manifest still declares compatibility verified through Foundry V11.
