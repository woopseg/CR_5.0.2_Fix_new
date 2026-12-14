# Combat Ready! V14 Edition — 6.0.0

## Foundry VTT V14 adaptation
- Preserves the original package ID (`combatready`) and existing world/client setting keys.
- Removes the unverified ColorSettings dependency; color options now use native HTML color inputs.
- Updates SocketLib dependency metadata to the V14-verified release channel.
- Uses Foundry V14 namespaced APIs for audio playback, utility cloning/merging, and DialogV2.
- Replaces legacy `CombatEncounters` constructor checks with safe access to the core combat collection.
- Handles deleted combats and combats with no active combatant without dereferencing missing turn data.
- Adds guards for missing SocketLib initialization and asynchronous combat-state updates.
- Retains original timer, animation, sound, localization, and custom extension APIs.

## Notes
- This is a community V14 adaptation of the original Combat Ready! 5.0.2 package. Original author credits and assets are retained.
- The settings windows still use Foundry's V1 FormApplication compatibility layer; it remains available in V14 but is deprecated by Foundry. A separate AppV2 settings-window migration is not included in this release.
- Runtime verification must be completed in a live Foundry V14 world.
