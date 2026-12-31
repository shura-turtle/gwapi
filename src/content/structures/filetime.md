---
name: FILETIME
header: minwinbase.h (Windows.h)
summary: >-
  1601-01-01 UTC ကနေ 100-nanosecond အရေအတွက်နဲ့ အချိန်မှတ်တဲ့ 64-bit struct။
related: [GetSystemTimeAsFileTime, FileTimeToSystemTime, SystemTimeToFileTime, CompareFileTime, GetFileTime]
last_updated: "2026-12-31"
---

File အချိန်တွေ၊ GetSystemTimeAsFileTime စသည် API အများစုက ဒီပုံစံ သုံးတယ်။ SYSTEMTIME ပြောင်းလို့ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _FILETIME {
  DWORD dwLowDateTime;
  DWORD dwHighDateTime;
} FILETIME;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwLowDateTime` | DWORD | 64-bit တန်ဖိုးရဲ့ အောက် 32 bit |
| `dwHighDateTime` | DWORD | 64-bit တန်ဖိုးရဲ့ အပေါ် 32 bit |

## Pitfalls (သတိထားစရာ)

- နှစ်ပိုင်းကို ULARGE_INTEGER / int64 အဖြစ် ပေါင်းပြီးမှ တွက်ချက် — သီးခြား နှိုင်းယှဉ်ရင် လွဲတယ်။
- Unix epoch (1970) နဲ့ မတူဘူး — ကွာခြားချက် 11644473600 စက္ကန့်။
- အချိန်က UTC — local ပြချင်ရင် FileTimeToLocalFileTime ပြောင်း။
