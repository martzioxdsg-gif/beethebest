# Crop through release

Identify orientation, source dimensions, focal point, required output size and exclusive trim endpoint. Verify the crop stays within source bounds after applying rotation. Re-encode for frame-accurate cuts. Give output a fresh name. Input paths in the [cut job](../examples/cut.json) resolve from the working directory. FFmpeg is required for rendering.

```sh
node scripts/media-cut.mjs plan examples/cut.json
node scripts/media-cut.mjs render cut.json
```

Skail checks visible action across cuts, audio tails, sync and dialogue on a small speaker. Use the target platform's current loudness and safe-area specification. Compare neutral patches and brand colors across shots. Decode the master in the target player, inspect its first and last frame, captions and final audio level. Hand over timecodes, master, captions and accessible version.

For applications, Stezhok builds the main path, Port verifies contracts, Klyuch verifies data constraints, Egida reviews authorization and Prizma tests the release build. Stapel rehearses rollback in staging. Relei records the real destination, owner and support contact. Record checksums, rights, startup steps, rollback criteria and remaining observations before authorized release.
