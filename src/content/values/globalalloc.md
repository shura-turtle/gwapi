---
title: "GlobalAlloc တန်ဖိုးများ"
api: "GlobalAlloc"
slug_ref: "globalalloc"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## uFlags — GMEM_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `GMEM_FIXED` | `0x0000` | နေရာ မရွှေ့တဲ့ memory |
| `GMEM_MOVEABLE` | `0x0002` | ရွှေ့လို့ရတဲ့ memory (handle ပြန်ရတယ်) |
| `GMEM_NOCOMPACT` | `0x0010` | Memory မညှစ်နဲ့ |
| `GMEM_NODISCARD` | `0x0020` | မပစ်နဲ့ |
| `GMEM_ZEROINIT` | `0x0040` | 0 ဖြည့်ပေး |
| `GMEM_MODIFY` | `0x0080` | Handle ပြင်တာ (GlobalReAlloc) |
| `GMEM_DISCARDABLE` | `0x0100` | ပစ်လို့ရတယ် |
| `GMEM_NOT_BANKED` | `0x1000` | Banked မဟုတ် |
| `GMEM_SHARE / GMEM_DDESHARE` | `0x2000` | မျှသုံးခွင့် (DDE/clipboard) |
| `GMEM_NOTIFY` | `0x4000` | ပစ်ရင် အသိပေး |
| `GMEM_LOWER` | `0x1000` | GMEM_NOT_BANKED နဲ့ တူတူပဲ |
| `GHND` | `0x0042` | GMEM_MOVEABLE \| GMEM_ZEROINIT |
| `GPTR` | `0x0040` | GMEM_FIXED \| GMEM_ZEROINIT |
