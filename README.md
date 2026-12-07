# MC Harness Bridge

Connect a Minecraft world to an agent through a Fabric Mod and a standalone Bridge CLI. An agent can read player and world context, download a snapshot, run experiments on an analysis copy, and reply to the original player in game.

## Install v0.1.0 Preview

1. Install Java 25 and Minecraft 26.2 with Fabric Loader and Fabric API. Download the Bridge Mod JAR and follow the Mod setup guide to configure TLS and player access. [Mod release](https://github.com/mc-harness-bridge/mod/releases/tag/v0.1.0) · [Mod setup](https://github.com/mc-harness-bridge/mod#configure)
2. Install the Bridge CLI for your platform, then configure a source profile and run `bridge --profile source info`. [CLI release](https://github.com/mc-harness-bridge/cli/releases/tag/v0.1.0) · [Profile setup](https://github.com/mc-harness-bridge/cli#profiles)
3. Install the skill on the machine where the agent runs. For in-game Hermes requests, configure its native Webhook route with the matching Bridge credentials. [Hermes setup](https://github.com/mc-harness-bridge/agent-hooks)

### CLI quick install

Linux and macOS

```sh
curl -fsSL https://github.com/mc-harness-bridge/cli/releases/download/v0.1.0/install.sh | sh -s -- v0.1.0 --online
```

Windows PowerShell

```powershell
$url = 'https://github.com/mc-harness-bridge/cli/releases/download/v0.1.0/install.ps1'
$file = Join-Path $env:TEMP ('bridge-install-' + [guid]::NewGuid() + '.ps1')
try {
    Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $file -ErrorAction Stop
    $source = Get-Content -LiteralPath $file -Raw -ErrorAction Stop
    if ([string]::IsNullOrWhiteSpace($source)) { throw 'The installer download is empty.' }
    & ([scriptblock]::Create($source)) -Version v0.1.0 -Online
} finally {
    if (Test-Path -LiteralPath $file) { Remove-Item -LiteralPath $file }
}
```

Both installers verify the binary against the release's SHA-256 manifest and print its installed path.

### Skill install

Use a GitHub CLI version with `gh skill install`. Install the executable and skill as separate steps.

```sh
gh skill install mc-harness-bridge/mc-harness-bridge mc-harness-bridge@v0.1.0 --agent codex --scope user
gh skill install mc-harness-bridge/mc-harness-bridge mc-harness-bridge@v0.1.0 --dir "${HERMES_HOME:-$HOME/.hermes}/skills"
hermes skills list
```

The Hermes command runs on the host where Hermes executes terminal tools, such as inside WSL. Set `HERMES_HOME` to the desired Hermes profile home if it differs from the default.

## Verified platforms and limits

- CLI installation and execution verified on Windows amd64 and WSL Linux amd64. Windows arm64, Linux arm64 and both macOS architectures have cross-compiled builds.
- Minecraft 26.2 with Java 25. Windows integrated and dedicated servers were exercised with Fabric Loader 0.20.1. The WSL Minecart ROM run used Fabric Loader 0.19.5 and Fabric API 0.161.0+26.2.
- The analysis copy validates integrity and reconstructs captured ticker ordering for supported entities. Ticket type and expiration, weak loading and some riding cases have limited restore coverage. Capture runs synchronously and can extend a source tick.
- The game-chat Hermes integration completed the Minecart ROM run. A real protocol client received the final reply and all five carts matched independent game-side inventory records. [Issue #1](https://github.com/mc-harness-bridge/mc-harness-bridge/issues/1) · [Evidence](evidence/verdict.json)

