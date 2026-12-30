---
title: "What is Unicode / W vs A"
description: "Unicode is the system that gives every character in the world a number. In the Windows API, use the W (wide/Unicode) versions, not A (ANSI)."
---

**Unicode is the system that gives every character in the world a number.** Myanmar text is included too. The Windows API comes in W (wide/Unicode) and A (ANSI) versions — using W is the right choice.

## Think of it this way

Like a dictionary where every character has its own number — A is the old dictionary that only covers English letters, and W is the new one that covers everything.

## Key points

| Item | Meaning |
|---|---|
| CreateFileW | The Unicode version — use this one |
| CreateFileA | The ANSI version — old, don't use it |
| LPWSTR | Address of a Unicode string |
| LPSTR | Address of an ANSI string |
| UTF-16 | The Unicode form Windows uses internally |

## Good to know

- If Myanmar text is involved, the A version will corrupt it — use W only.
- gwapi only has W pages; searching with an A name lands you on the W page.
- One character takes 2 bytes in W.

## Related APIs

[CreateFileW](/gwapi/en/api/createfilew/) · [FindWindowW](/gwapi/en/api/findwindoww/)
