---
name: UnmapViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  MapViewOfFile နဲ့ ချိတ်ထားတဲ့ memory view ကို ပြန်ဖြုတ်တာ။
  ပြီးရင် အဲဒီ pointer ကို လုံးဝ ထိလို့မရတော့ဘူး။
why_use: >-
  ဖိုင်ဖတ်/ရေးပြီးသွားလို့ memory ပြန်လွှတ်ချင်တဲ့အခါ။
  Map လုပ်တိုင်း တစ်ခါ ပြန်ဖြုတ်ရတယ်။
related: [MapViewOfFile, CreateFileMappingW, FlushViewOfFile]
pitfalls:
  - "ဖြုတ်ပြီးသား pointer ကို ထိရင် crash (access violation) ဖြစ်မယ်။"
  - "ရေးထားတာတွေ disk ရောက်ဖို့ သေချာချင်ရင် မဖြုတ်ခင် FlushViewOfFile အရင်ခေါ်။"
keywords: [unmap, munmap, view]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnmapViewOfFile(
  LPCVOID lpBaseAddress
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpBaseAddress | LPCVOID | MapViewOfFile ပြန်ပေးခဲ့တဲ့ pointer အတိအကျ |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | အောင်မြင်တယ် |
| `FALSE` | `0x0` | ကျတယ် |
| `ERROR_INVALID_ADDRESS` | `0x1E7 (487)` | Address မမှန်ဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
UnmapViewOfFile(p);
p = NULL;
```
