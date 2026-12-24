# OpenCode and llama.cpp

The saved configuration targets OpenCode 2.6.7. Copy `files/opencode.json`, `files/AGENTS.md`, `files/tools/` and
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

`systemd/opencode-web.service` and its wrapper run OpenCode v2 using the
existing `/etc/opencode-web.env` password. Adapt paths, username and network
binding before installing them on another machine.
