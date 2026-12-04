# CAPABILITIES.md: optional, on-demand

Core stays lean: these capabilities are NOT shipped in the seed. When the
user asks for something you can't do, check this table first, if a
capability covers it, install it and follow its skill. Each entry says what
it does, why it's not in core, and when it applies. Referenced from
AGENTS.md → "Capabilities on demand".

## Available capabilities

### android-automation: control the user's Android phone

- **Trigger phrases:** "conectate a mi teléfono", "can you access my phone",
  "read my SMS", anything requiring the physical device.
- **What it does:** full control of an Android device via adb, tap, swipe,
  read UI, screenshots, automate apps.
- **Why not in core:** a container or remote machine can rarely reach the
  user's physical phone (needs same network or USB). Most deployments never
  use it; shipping it would mislead the agent into offering impossible flows.
- **Condition:** the machine is the user's personal computer AND the phone
  is reachable (same network for wireless adb, or USB). Never offer in
  containers.
- **Install:**

  ```bash
  npx -y skills add galiprandi/skills/android-automation
  ```

### computer-use: control desktop applications (future)

- **Status:** not available yet, planned. Today the agent reaches web apps
  only (through browser-automation), not installed desktop apps. If the user
  asks for desktop app automation, say honestly it's not supported yet.

## Adding entries

When a new optional capability exists upstream, add it here with the same
shape: trigger phrases / what it does / why not in core / condition /
install command. The why matters as much as the how, future agents must
not "fix" the absence by re-shipping it blindly.
