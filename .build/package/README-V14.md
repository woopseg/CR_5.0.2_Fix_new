# Combat Ready! — V14 Edition

A Foundry VTT V14-targeted community adaptation of Combat Ready!. The module keeps the original package identifier `combatready`, so it replaces the previous installation and continues to use the same setting namespace.

## Installation
1. Back up the existing `Data/modules/combatready` folder.
2. Disable Combat Ready! in Manage Modules.
3. Replace the existing `combatready` folder with the one from this archive. Do not install it beside the old folder.
4. Ensure **SocketLib** is installed and enabled.
5. Re-enable Combat Ready! and reload the world.

## Compatibility
- Foundry VTT: 14.x
- Required module: SocketLib (V14-compatible release)
- The former `lib - ColorSettings` dependency is no longer required.

## Settings and migration
The package ID and setting keys are preserved. Existing world/client settings should therefore remain available after replacement. Native HTML color controls replace the external ColorSettings picker; existing alpha suffixes are preserved when saving a color.

## Update behavior
This custom build intentionally omits the original upstream 5.0.2 manifest/download endpoints so Foundry cannot overwrite the V14 adaptation with the older upstream package. Install future custom builds manually.

## Credits
Based on Combat Ready! by Teshynil. Original author credits, localizations, sounds, fonts, and graphics are retained. This community adaptation is not an official upstream release.
