---
title: "CreateSymbolicLinkW တန်ဖိုးများ"
api: "CreateSymbolicLinkW"
slug_ref: "createsymboliclinkw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — SYMBOLIC_LINK_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | ဖိုင်ဆီ link |
| `SYMBOLIC_LINK_FLAG_DIRECTORY` | `0x00000001` | Folder ဆီ link |
| `SYMBOLIC_LINK_FLAG_ALLOW_UNPRIVILEGED_CREATE` | `0x00000002` | Developer Mode မှာ admin မလိုဘဲ ဖန်တီးခွင့် |

## အဓိက error များ

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_PRIVILEGE_NOT_HELD` | `0x522 (1314)` | အခွင့် မရှိဘူး |
| `ERROR_ALREADY_EXISTS` | `0xB7 (183)` | Link နာမည် ရှိပြီးသား |
