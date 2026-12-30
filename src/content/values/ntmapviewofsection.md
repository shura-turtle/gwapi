---
title: "NtMapViewOfSection တန်ဖိုးများ"
api: "NtMapViewOfSection"
slug_ref: "ntmapviewofsection"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## InheritDisposition — child က ဆက်ခံမလား

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ViewShare` | `0x1 (1)` | Child process က ဒီ view ကို ဆက်ခံတယ် |
| `ViewUnmap` | `0x2 (2)` | Child က မဆက်ခံဘူး |

## AllocationType — MEM_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | Commit လုပ် |
| `MEM_RESERVE` | `0x00002000` | Reserve လုပ် |
| `MEM_TOP_DOWN` | `0x00100000` | Address အမြင့်ကနေ ရှာ |
| `MEM_DIFFERENT_IMAGE_FORMAT_OK` | `0x00800000` | Image format မတူလည်း ရတယ် |

## Win32Protect — PAGE_*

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
