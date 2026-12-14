# Combat Ready! — Foundry VTT V14 Edition

This repository holds the V14 adaptation patch and reproducible package build for Combat Ready! 6.0.0.

## Package build
The workflow **Build Combat Ready V14** downloads the original 5.0.2 release, applies the checked-in patch, validates the module and its original assets, and writes:

`dist/CombatReady-V14-6.0.0.zip`

If the workflow did not run automatically, open **Actions → Build Combat Ready V14 → Run workflow**.

## Changes
- Preserves module ID `combatready` and existing setting namespace.
- Fixes startup debounce, missing-combat handling, and V14 audio playback.
- Updates dialogs and Foundry API access for V14.
- Removes the ColorSettings dependency; uses native color inputs.
- Retains original languages, templates, fonts, graphics, and sounds.

The V1 FormApplication compatibility layer remains in the settings windows; a separate AppV2 settings-window rewrite is not part of this build.
