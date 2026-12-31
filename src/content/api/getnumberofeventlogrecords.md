---
name: GetNumberOfEventLogRecords
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Event log ထဲမှာ record ဘယ်နှခု ရှိလဲ ရေတွက်ပေးတယ်။
why_use: >-
  Log အရွယ် စစ်တာ၊ record အသစ် ဝင်လာလား စောင့်ကြည့်တာမျိုးမှာ သုံးတယ်။
related: [OpenEventLogW, ReadEventLogW, ClearEventLogW]
pitfalls:
  - "အရေအတွက်က ခေါ်တဲ့ အချိန်တုန်းကပဲ — log က ဆက်တိုက် တိုးနေနိုင်တယ်။"
keywords: [event log, record အရေအတွက်, ရေတွက်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetNumberOfEventLogRecords(
  HANDLE  hEventLog,
  PDWORD  NumberOfRecords
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | OpenEventLogW က ရတဲ့ log handle |
| NumberOfRecords | <span class="sal sal-out">[out]</span> | PDWORD | Record အရေအတွက် ထည့်ပေးမယ့် DWORD လိပ်စာ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"System");
DWORD count = 0;
if (hLog && GetNumberOfEventLogRecords(hLog, &count))
    printf("System log records: %lu\n", count);
if (hLog) CloseEventLog(hLog);
```
