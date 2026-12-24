# OpenCode and llama.cpp

Reference configuration for OpenCode 1.18.35 and a llama.cpp router. Copy
`files/opencode.json` and `files/plugin/llama-discovery.js` into the matching
locations under `~/.config/opencode/`. Install OpenCode separately.

Set `baseURL` in the plugin to the reachable llama.cpp server's address. The
plugin discovers models from `/v1/models` when OpenCode starts. To run a
separate llama.cpp server, use `files/models.ini.example` as a starting point;
change the model paths and adjust GPU and context settings for its hardware.
Point llama-server's `--models-preset` and `--models-dir` to the new locations.
Model weights, credentials, sessions and the system service are not included.
Restart the server after changing presets and restart OpenCode after that.
