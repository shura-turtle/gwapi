---
title: "SetConsoleOutputCP values"
api: "SetConsoleOutputCP"
slug_ref: "setconsoleoutputcp"
---

All the values used on this page are collected here — no need to look elsewhere.

## wCodePageID code page numbers

| Name | Hex | Meaning |
|---|---|---|
| `65001` | `0xFDE9` | UTF-8 — covers all languages including Myanmar (recommended) |
| `437` | `0x01B5` | US English OEM — old console default |
| `720` | `0x02D0` | Arabic (DOS) |
| `737` | `0x02E1` | Greek (DOS) |
| `775` | `0x0307` | Baltic (DOS) |
| `850` | `0x0352` | Western European (DOS) |
| `852` | `0x0354` | Central European (DOS) |
| `855` | `0x0357` | Cyrillic (DOS) |
| `857` | `0x0359` | Turkish (DOS) |
| `858` | `0x035A` | Western European + euro (DOS) |
| `862` | `0x035E` | Hebrew (DOS) |
| `866` | `0x0362` | Cyrillic Russian (DOS) |
| `874` | `0x036A` | Thai |
| `932` | `0x03A4` | Japanese Shift-JIS |
| `936` | `0x03A8` | Simplified Chinese GBK |
| `949` | `0x03B5` | Korean |
| `950` | `0x03B6` | Traditional Chinese Big5 |
| `1250` | `0x04E2` | Central European Windows |
| `1251` | `0x04E3` | Cyrillic Windows |
| `1252` | `0x04E4` | Western European Windows |
| `1253` | `0x04E5` | Greek Windows |
| `1254` | `0x04E6` | Turkish Windows |
| `1255` | `0x04E7` | Hebrew Windows |
| `1256` | `0x04E8` | Arabic Windows |
| `1257` | `0x04E9` | Baltic Windows |
| `1258` | `0x04EA` | Vietnamese Windows |

More code pages exist than listed here — these are the most common. For Myanmar text just use `65001` (UTF-8).
