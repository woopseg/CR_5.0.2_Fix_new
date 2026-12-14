# Combat Ready! 5.0.4 – Foundry V14 compatibility fix

- Replaced the deprecated global `CombatEncounters` reference with `foundry.documents.collections.CombatEncounters`.
- Silenced the harmless `collapseSidebar` startup race: sidebar events fired before Combat Ready finishes initialization are ignored; subsequent events continue to resize the UI.
- Includes the 5.0.3 fix for the missing global `debounce` function, using `foundry.utils.debounce` with a fallback.
