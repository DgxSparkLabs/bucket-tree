# Key

A key binding in the workspace, and the overlay that shows the keys that work now.

Its definition is in [PRD](../../PRD.md#911--keyboard). Its screens are in the [UI mocks](../../ui-mocks/keyboard/README.md). Back to the [action list](../README.md).

This folder holds 4 actions on the key.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Rebind a key | The user gives an action a new key chord. | yes | no | [key-rebind.md](key-rebind.md) |
| Reset all key bindings | The user returns every key to its default. | yes | no | [key-reset-bindings.md](key-reset-bindings.md) |
| Resolve a key conflict | The user decides what happens when a new chord is already in use, or the browser keeps it. | yes | no | [key-resolve-conflict.md](key-resolve-conflict.md) |
| Show the keys that work here | The user lists the keys for the focused panel. | yes | no | [key-show-overlay.md](key-show-overlay.md) |
