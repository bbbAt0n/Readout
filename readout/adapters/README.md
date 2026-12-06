# Installation and agent adapters

All clients use the same design guidance, examples and review criteria. Installation and invocation differ by client; automatic selection depends on the client. See [installation and invocation guidance](verification.md).

Choose [Codex](codex.md), [Claude Code](claude.md), [Antigravity](antigravity.md), or [Grok Build](grok-build.md) for the destination and invocation. Use [manual instructions](manual.md) where native activation is unavailable. Do not invent discovery filenames or edit unrelated configuration.

## Shared copy recipe

Extract the clean release ZIP first. Copy its `readout` folder with SKILL.md directly in the destination folder of that name. The release excludes evaluation applications, historical fixtures and maintenance tests. Do not copy the development repository wholesale.

PowerShell: substitute your actual source and the destination from the chosen adapter:

```powershell
$skillSource = (Resolve-Path 'C:\path\to\extracted\readout').Path
$skillDestination = 'C:\path\to\chosen\skills\readout'
if (Test-Path -LiteralPath $skillDestination) { throw 'Destination exists; review the update deliberately.' }
New-Item -ItemType Directory -Path (Split-Path -Parent $skillDestination) -Force | Out-Null
Copy-Item -LiteralPath $skillSource -Destination $skillDestination -Recurse
```

POSIX equivalent:

```sh
skill_source='/path/to/extracted/readout'
skill_destination='/path/to/chosen/skills/readout'
if [ -e "$skill_destination" ]; then
  echo 'Destination exists; review the update deliberately.' >&2
  exit 1
fi
mkdir -p "$(dirname "$skill_destination")"
cp -R "$skill_source" "$skill_destination"
```

Avoid overlapping copies. Test activation/resource loading in a fresh client session and record evidence. Updating means deliberately replacing/reviewing that one copy; no global configuration change is required by this repository. Uninstall by removing only the explicitly installed directory after verifying its path.

## Choose installation scope

Prefer the adapter's project destination for one product or coursework; the repository installer accepts `--scope project --project "/path/to/project"`. A personal/global destination exposes the skill across projects and is optional. The installer still defaults to personal scope when `--scope` is omitted, so specify project scope deliberately. The description limits use to a requested or already adopted identity; installation alone must not trigger a redesign. Automatic model invocation remains enabled. Discovery depends on the host and model; retest the narrowed description in both a matching task and an unrelated original-design task. Explicitly invoke the named skill if missed and verify resource reads.

For a future host with no documented skill loader, use the manual adapter with the same core and relative resources. Do not invent native configuration. Existing user choices and requests for another identity take precedence.
