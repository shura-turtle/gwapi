---
name: LocalAlloc
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  GlobalAlloc လိုပဲ အဟောင်းခေတ်က memory ယူနည်း။ အခု HeapAlloc က အစားထိုးပြီးသား။
why_use: >-
  အဟောင်း code ဖတ်ရင် တွေ့မယ်။ အသစ်ရေးရင် သုံးစရာအကြောင်း မရှိဘူး — HeapAlloc သုံး။
related: [HeapAlloc, GlobalAlloc]
pitfalls:
  - "LMEM_MOVEABLE ဆိုရင် LocalLock လိုတယ်။ LocalFree နဲ့ ပြန်လွှတ်ရတယ်။"
keywords: [local, alloc, legacy, hlocal]
last_updated: "2026-12-30"
---

## Prototype

```c
HLOCAL LocalAlloc(
  UINT   uFlags,
  SIZE_T uBytes
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| uFlags | `LMEM_FIXED` / `LMEM_MOVEABLE` / `LMEM_ZEROINIT` |
| uBytes | အရွယ်အစား (bytes) |

## တန်ဖိုးများ

**[uFlags (LMEM_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/localalloc/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |

## Return value

HLOCAL handle၊ ကျရင် NULL + GetLastError()။

## Example

```c
HLOCAL h = LocalAlloc(LPTR, 256);   /* LPTR = fixed + zero */
LocalFree(h);
```
