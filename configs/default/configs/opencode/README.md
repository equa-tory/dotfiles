# OpenCode and llama.cpp

The saved configuration targets OpenCode 2.6.7. Copy `files/opencode.json` and
`files/plugins/llama-discovery-v2/` into matching locations under
`~/.config/opencode/`, install OpenCode, and run `npm install` in the plugin
folder. Adjust the absolute plugin path in opencode.json and `baseURL` in the
plugin to match the machine. The plugin discovers models at startup and reads
context sizes from llama.cpp router arguments.

For a separate llama.cpp server, use `files/models.ini.example` as a starting
point; change the model paths and GPU and context settings for the hardware.
Point llama-server's `--models-preset` and `--models-dir` to the new locations.
Model weights, credentials and sessions are not included. Restart the server
and then OpenCode after modifying presets.

`systemd/opencode-web.service` is the old v1 service for this machine; it does
not start v2. Adapt it and set up authentication before use elsewhere.
