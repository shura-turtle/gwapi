---
name: VirtualProtect
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ထဲက memory page တွေရဲ့ protection ကို ပြောင်းတာ — ဥပမာ read-only ကို writable လုပ်တာ၊ writable ကို executable လုပ်တာ။
why_use: >-
  Code patch လုပ်ချင်ရင် (hook, crack)၊ ဒါမှမဟုတ် data ရေးပြီးသား page ကို execute လုပ်ချင်ရင် အရင် protection ပြောင်းရတယ်။
related: [VirtualAlloc, VirtualProtectEx, VirtualQuery]
pitfalls:
  - "Protection ပြောင်းတာ page တစ်ခုလုံး သက်ရောက်တယ် — ကိုယ်ပြောင်းချင်တဲ့ byte ပဲ မဟုတ်ဘူး။"
  - "RWX (read+write+execute) page တွေက antivirus detection အလွယ်ဆုံးမို့ လိုတဲ့အချိန်ပဲ ဖွင့်၊ ပြီးရင် ပြန်ပိတ်။"
keywords: [memory, protect, rwx, page protection, patch]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualProtect(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flNewProtect,
  PDWORD lpflOldProtect
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| lpAddress | ပြောင်းမယ့် နေရာရဲ့ address |
| dwSize | အရွယ်အစား (bytes)။ ထိတဲ့ page အကုန် ပြောင်းတယ် |
| flNewProtect | အသစ် protection — `PAGE_READWRITE`, `PAGE_EXECUTE_READ`, `PAGE_EXECUTE_READWRITE` စသည် |
| lpflOldProtect | အရင် protection ကို ဒီထဲ ပြန်ထည့်ပေးတယ်။ နောက်မှ ပြန်ထားချင်ရင် သိမ်းထား။ NULL ပေးလို့မရဘူး |

## တန်ဖိုးများ

**[flNewProtect (PAGE_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/virtualprotect/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

TRUE / FALSE + GetLastError()။

## Example

```c
DWORD old;
VirtualProtect(addr, 16, PAGE_EXECUTE_READWRITE, &old);
/* ... patch လုပ် ... */
VirtualProtect(addr, 16, old, &old);   /* မူလအတိုင်း ပြန်ထား */
FlushInstructionCache(GetCurrentProcess(), addr, 16);
```
