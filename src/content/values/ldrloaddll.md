---
title: "LdrLoadDll တန်ဖိုးများ"
api: "LdrLoadDll"
slug_ref: "ldrloaddll"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Flags — LOAD_LIBRARY_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | Flag မရှိ |
| `DONT_RESOLVE_DLL_REFERENCES` | `0x00000001` | မှီခို DLL မခေါ်နဲ့ |
| `LOAD_LIBRARY_AS_DATAFILE` | `0x00000002` | Data အနေနဲ့ map |
| `LOAD_WITH_ALTERED_SEARCH_PATH` | `0x00000008` | DLL folder က စရှာ |
| `LOAD_IGNORE_CODE_AUTHZ_LEVEL` | `0x00000010` | Code authz ကျော် |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` | `0x00000020` | Image resource |
| `LOAD_LIBRARY_AS_DATAFILE_EXCLUSIVE` | `0x00000040` | Datafile exclusive |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` | `0x00000080` | လက်မှတ်ထိုးထားတာပဲ |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | DLL folder မှာ ရှာ |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | Exe folder မှာ ရှာ |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | User dir မှာ ရှာ |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | System32 မှာပဲ ရှာ |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | Default dir တွေ ရှာ |
| `LOAD_LIBRARY_SAFE_CURRENT_DIRS` | `0x00002000` | Current dir လုံခြုံစွာ ရှာ |
