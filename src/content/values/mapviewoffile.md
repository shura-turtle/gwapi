---
title: "MapViewOfFile တန်ဖိုးများ"
api: "MapViewOfFile"
slug_ref: "mapviewoffile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — FILE_MAP_* အကုန်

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
