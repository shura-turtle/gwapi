---
name: LARGE_INTEGER
header: winnt.h (Windows.h)
summary: >-
  64-bit signed integer ကို union နဲ့ ထုပ်ထားတာ — NT API တွေမှာ အများကြီး သုံးတယ်။
related: [NtQueryPerformanceCounter, QueryPerformanceCounter, SetFilePointerEx]
last_updated: "2026-12-31"
---

အခုခေတ် C မှာ `LONGLONG`/`int64_t` နဲ့ တိုက်ရိုက်သုံးလို့ ရပေမယ့် NT prototype တွေက LARGE_INTEGER ပဲ တောင်းတယ် — ဥပမာ NtQueryPerformanceCounter၊ file offset တွေ။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef union _LARGE_INTEGER {
  struct {
    DWORD LowPart;
    LONG  HighPart;
  } DUMMYSTRUCTNAME;
  struct {
    DWORD LowPart;
    LONG  HighPart;
  } u;
  LONGLONG QuadPart;
} LARGE_INTEGER;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `QuadPart` | LONGLONG | 64-bit တန်ဖိုး အပြည့် — ဒါကိုပဲ သုံးသင့်တယ် |
| `LowPart` | DWORD | အောက် 32 bit |
| `HighPart` | LONG | အပေါ် 32 bit (signed) |

## Pitfalls (သတိထားစရာ)

- ULARGE_INTEGER က unsigned version — file size လို အနှုတ်မရှိတဲ့ တန်ဖိုးတွေအတွက်။
- LowPart/HighPart ခွဲပြင်ရင် sign extension သတိထား — QuadPart နဲ့ ပြင်တာ စိတ်ချရတယ်။
