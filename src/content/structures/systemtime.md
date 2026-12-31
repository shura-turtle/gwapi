---
name: SYSTEMTIME
header: minwinbase.h (Windows.h)
summary: >-
  နှစ်/လ/ရက်/နာရီ ခွဲပြထားတဲ့ date-time struct — လူဖတ်လို့ လွယ်တယ်။
related: [GetLocalTime, GetSystemTimeAsFileTime, SystemTimeToFileTime, FileTimeToSystemTime]
last_updated: "2026-12-31"
---

FILETIME က တွက်ချက်ဖို့၊ SYSTEMTIME က ပြဖို့/ပြင်ဖို့။ GetSystemTime က UTC၊ GetLocalTime က local time ပေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SYSTEMTIME {
  WORD wYear;
  WORD wMonth;        // 1-12
  WORD wDayOfWeek;    // 0=Sunday
  WORD wDay;          // 1-31
  WORD wHour;         // 0-23
  WORD wMinute;
  WORD wSecond;
  WORD wMilliseconds;
} SYSTEMTIME;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `wYear / wMonth / wDay` | WORD | နှစ်၊ လ (1–12)၊ ရက် (1–31) |
| `wDayOfWeek` | WORD | 0=Sunday … 6=Saturday |
| `wHour / wMinute / wSecond` | WORD | နာရီ (0–23)၊ မိနစ်၊ စက္ကန့် |
| `wMilliseconds` | WORD | 0–999 |

## Pitfalls (သတိထားစရာ)

- Timezone မပါဘူး — UTC လား local လား ကိုယ်တိုင် မှတ်ထားရမယ်။
- SystemTimeToFileTime နဲ့ ပြောင်းရင် wDayOfWeek ကို လျစ်လျူရှုတယ်။
