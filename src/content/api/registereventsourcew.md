---
name: RegisterEventSourceW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Event ရေးဖို့ ကိုယ့် program နာမည်နဲ့ source handle ယူတယ်။
  ReportEventW က ဒီ handle ကို သုံးတယ်။
why_use: >-
  Event log ထဲ ရေးခင် အရင် source မှတ်ပုံတင်ရတယ် — ဘယ် program က ရေးတာလဲ ပြဖို့ပါ။
related: [ReportEventW, DeregisterEventSource, OpenEventLogW]
pitfalls:
  - "Source ကို registry မှာ ကြိုမှတ်ထားသင့်တယ် — HKLM\\SYSTEM\\CurrentControlSet\\Services\\EventLog\\Application\\<နာမည်> အောက်မှာ EventMessageFile နဲ့။ မမှတ်ထားရင် message စာသား မပေါ်ဘူး။"
  - "သုံးပြီးရင် DeregisterEventSource နဲ့ ပိတ်ရတယ်။"
keywords: [event log, source မှတ်ပုံတင်, event source]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE RegisterEventSourceW(
  LPCWSTR lpUNCServerName,
  LPCWSTR lpSourceName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUNCServerName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Log ရှိတဲ့ computer နာမည်။ ကိုယ့် computer ဆို `NULL` |
| lpSourceName | <span class="sal sal-in">[in]</span> | LPCWSTR | ကိုယ့် program/source နာမည်။ ဥပမာ `L"MyApp"` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် source handle ပြန်တယ်။ ကျရင် `NULL` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
if (hSrc) {
    ReportEventW(hSrc, EVENTLOG_INFORMATION_TYPE,
                 0, 1000, NULL, 0, 0, NULL, NULL);
    DeregisterEventSource(hSrc);
}
```
