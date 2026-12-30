---
title: "LocalAlloc တန်ဖိုးများ"
api: "LocalAlloc"
slug_ref: "localalloc"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uFlags — LMEM_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `LMEM_FIXED` | `0x0000` | နေရာ မရွှေ့တဲ့ memory |
| `LMEM_MOVEABLE` | `0x0002` | ရွှေ့လို့ရတဲ့ memory |
| `LMEM_NOCOMPACT` | `0x0010` | Memory မညှစ်နဲ့ |
| `LMEM_NODISCARD` | `0x0020` | မပစ်နဲ့ |
| `LMEM_ZEROINIT` | `0x0040` | 0 ဖြည့်ပေး |
| `LMEM_MODIFY` | `0x0080` | Handle ပြင်တာ |
| `LMEM_DISCARDABLE` | `0x0F00` | ပစ်လို့ရတယ် |
| `LMEM_VALID_FLAGS` | `0x0F72` | သုံးလို့ရတဲ့ flag အကုန် mask |
| `LMEM_INVALID_HANDLE` | `0x8000` | Handle မမှန်ဘူး (အဖြေ) |
| `LHND` | `0x0042` | LMEM_MOVEABLE \| LMEM_ZEROINIT |
| `LPTR` | `0x0040` | LMEM_FIXED \| LMEM_ZEROINIT |
| `NONZEROLHND` | `0x0002` | LMEM_MOVEABLE ပဲ |
| `NONZEROLPTR` | `0x0000` | LMEM_FIXED ပဲ |
