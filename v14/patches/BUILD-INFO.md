# V14 source patch

Compressed unified diff against the upstream Combat Ready! 5.0.2 release package.

Patch SHA-256 after gzip/base64 decoding: `c4ca15c856a55429a9c50f18f05216875bb144717b7164bc7048750407016a3e`.

The GitHub Actions workflow downloads the original archive, applies this patch, validates the complete module including original binary assets, and commits the resulting ZIP under `dist/`.