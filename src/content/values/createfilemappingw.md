---
title: "CreateFileMappingW တန်ဖိုးများ"
api: "CreateFileMappingW"
slug_ref: "createfilemappingw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## flProtect — PAGE_* နဲ့ SEC_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | ဘာမှ လုပ်ခွင့်မရ |
| `PAGE_READONLY` | `0x02` | ဖတ်ပဲရတယ် |
| `PAGE_READWRITE` | `0x04` | ဖတ် + ရေး |
| `PAGE_WRITECOPY` | `0x08` | ဖတ်၊ ရေးရင် copy ခွဲထွက် |
| `PAGE_EXECUTE` | `0x10` | Run ပဲရတယ် |
| `PAGE_EXECUTE_READ` | `0x20` | Run + ဖတ် |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Run + ဖတ် + ရေး (RWX) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Run + ဖတ်၊ ရေးရင် copy ခွဲထွက် |
| `PAGE_GUARD` | `0x100` | Modifier — ထိရင် တစ်ကြိမ် exception |
| `PAGE_NOCACHE` | `0x200` | Modifier — cache မသုံး |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — ရေးတာစုပြီး တစ်ခါတည်းရေး |
| `SEC_COMMIT` | `0x08000000` | Commit လုပ်ထား (ပုံမှန်) |
| `SEC_IMAGE` | `0x01000000` | Exe/DLL image အဖြစ် map လုပ် |
| `SEC_PROTECTED_IMAGE` | `0x02000000` | Protected image အဖြစ် map |
| `SEC_RESERVE` | `0x04000000` | Reserve ပဲလုပ်ထား |
| `SEC_NOCACHE` | `0x10000000` | Cache မသုံး (PAGE_NOCACHE နဲ့ တွဲ) |
| `SEC_WRITECOMBINE` | `0x40000000` | Write-combine (PAGE_WRITECOMBINE နဲ့ တွဲ) |
| `SEC_LARGE_PAGES` | `0x80000000` | Large page သုံး |
| `SEC_IMAGE_NO_EXECUTE` | `0x11000000` | Image အဖြစ် map ဒါပေမယ့် execute မရ |

## ဆက်စပ် access — SECTION_* / FILE_MAP_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_MAP_COPY` | `0x00000001` | Copy-on-write နဲ့ map |
| `FILE_MAP_WRITE` | `0x00000002` | ဖတ်+ရေး map |
| `FILE_MAP_READ` | `0x00000004` | ဖတ်ပဲ map |
| `FILE_MAP_ALL_ACCESS` | `0x000F001F` | လုပ်ခွင့် အကုန် |
| `FILE_MAP_EXECUTE` | `0x00000020` | Execute ခွင့်နဲ့ map |
| `FILE_MAP_LARGE_PAGES` | `0x20000000` | Large page နဲ့ map |
| `FILE_MAP_TARGETS_INVALID` | `0x40000000` | CFG target အဖြစ် မသတ်မှတ်နဲ့ |
| `SECTION_QUERY` | `0x0001` | Section အချက်အလက် မေးခွင့် |
| `SECTION_MAP_WRITE` | `0x0002` | ရေးဖို့ map ခွင့် |
| `SECTION_MAP_READ` | `0x0004` | ဖတ်ဖို့ map ခွင့် |
| `SECTION_MAP_EXECUTE` | `0x0008` | Execute ဖို့ map ခွင့် |
| `SECTION_EXTEND_SIZE` | `0x0010` | Section အရွယ် တိုးခွင့် |
| `SECTION_MAP_EXECUTE_EXPLICIT` | `0x0020` | Execute map ကို အတိအကျ တောင်း |
| `SECTION_ALL_ACCESS` | `0x000F001F` | လုပ်ခွင့် အကုန် |
