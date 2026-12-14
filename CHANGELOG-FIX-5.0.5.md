# Combat Ready! 5.0.5 – Foundry V14 compatibility fix

- Treats the absence of an active Combat as a normal state.
- On combat deletion, `fillData()` now records an empty combat state and allows `toggleCheck()` to close end-turn/wrap-up dialogs without emitting `Current Combat undefined failing fillData()`.
- Retains the 5.0.4 fixes for the Foundry CombatEncounters namespace and startup sidebar event.
