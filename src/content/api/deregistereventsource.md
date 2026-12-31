---
name: DeregisterEventSource
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  RegisterEventSourceW က ရတဲ့ source handle ကို ပိတ်တယ်။
why_use: >-
  Event ရေးပြီးရင် handle ပိတ်ဖို့ — မပိတ်ရင် handle leak ဖြစ်တယ်။
related: [RegisterEventSourceW, ReportEventW, OpenEventLogW]
pitfalls:
  - "OpenEventLogW handle အတွက် ဒါမဟုတ်ဘူး — အဲဒါ CloseEventLog။ ရောမသုံးနဲ့။"
keywords: [event log, source ပိတ်, deregister]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL DeregisterEventSource(
  HANDLE hEventLog
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | RegisterEventSourceW က ရတဲ့ handle |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
/* ... ReportEventW(hSrc, ...) ... */
DeregisterEventSource(hSrc);
```
