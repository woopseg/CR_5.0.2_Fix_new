# Combat Ready! 5.0.6 – Foundry V14 audio compatibility fix

- Updated sound playback to use `foundry.audio.AudioHelper.play()` on modern Foundry versions.
- Retains a guarded `globalThis.AudioHelper` fallback for older Foundry versions.
- If no supported audio API is available, logs a warning instead of throwing a `ReferenceError` and interrupting round processing.
- Retains the 5.0.4 and 5.0.5 compatibility fixes.
