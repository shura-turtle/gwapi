---
title: "What is Unicode / W vs A"
description: "Unicode numbers every character. Use W (wide) APIs, not A (ANSI)."
---

**Unicode gives every character in the world a number** (Myanmar included). Windows APIs come in W (wide/Unicode) and A (ANSI) — use W.

| Item | Meaning |
|---|---|
| CreateFileW | Unicode version — use this |
| CreateFileA | ANSI version — old, don't use |
| LPWSTR | Address of a Unicode string |
| LPSTR | Address of an ANSI string |
| UTF-16 | Unicode form Windows uses internally |

- A version corrupts Myanmar text — W only.
- gwapi has W pages only; A searches land on W.
- One W character = 2 bytes.

## Related APIs

[CreateFileW](/gwapi/en/api/createfilew/) · [FindWindowW](/gwapi/en/api/findwindoww/)
