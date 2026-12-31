---
name: ReportEventW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် program ရဲ့ event တစ်ခုကို event log ထဲ ရေးထည့်တယ်။
  RegisterEventSourceW က ရတဲ့ handle နဲ့ သုံးရတယ်။
why_use: >-
  Service/app က error, warning, အခြေအနေတွေကို Event Viewer မှာ မြင်ရအောင် မှတ်ထားဖို့ သုံးတယ်။
related: [RegisterEventSourceW, DeregisterEventSource, OpenEventLogW]
pitfalls:
  - "Message file (EventMessageFile registry) မရှိရင် Event Viewer မှာ \"description cannot be found\" လို့ ပေါ်တယ် — စာသားအစစ်က message DLL ထဲက လာတာ၊ lpStrings က အစားထိုးဖို့ပဲ။"
  - "dwEventID ရဲ့ အပေါ် bit တွေမှာ severity/facility ပါတယ် — ကိုယ့် ID က အောက် 16-bit ပဲ စဉ်းစား။"
keywords: [event log, event ရေး, report event, Event Viewer]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReportEventW(
  HANDLE   hEventLog,
  WORD     wType,
  WORD     wCategory,
  DWORD    dwEventID,
  PSID     lpUserSid,
  WORD     wNumStrings,
  DWORD    dwDataSize,
  LPCWSTR* lpStrings,
  LPVOID   lpRawData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | RegisterEventSourceW က ရတဲ့ handle |
| wType | <span class="sal sal-in">[in]</span> | WORD | Event အမျိုးအစား — အောက် values ကြည့် |
| wCategory | <span class="sal sal-in">[in]</span> | WORD | Category နံပါတ် (message file ထဲက)။ မရှိရင် 0 |
| dwEventID | <span class="sal sal-in">[in]</span> | DWORD | Event ID နံပါတ် |
| lpUserSid | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PSID | ဘယ် user နဲ့ ဆိုင်လဲ။ မလိုရင် `NULL` |
| wNumStrings | <span class="sal sal-in">[in]</span> | WORD | lpStrings ထဲက စာသား အရေအတွက် |
| dwDataSize | <span class="sal sal-in">[in]</span> | DWORD | lpRawData အရွယ် (byte)။ မရှိရင် 0 |
| lpStrings | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အစားထိုး စာသား pointer array (%1, %2 နေရာတွေအတွက်) |
| lpRawData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Raw binary data။ မရှိရင် `NULL` |

## Values

**[wType Values →](/gwapi/api/reporteventw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `WORD` | 16-bit အပေါင်းကိန်း (0 – 65,535) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `PSID` | Security Identifier (user/group ကို ခွဲခြားတဲ့ ID) ရဲ့ လိပ်စာ။ မလိုရင် NULL ပေး |
| `LPVOID` | ဘယ် data အမျိုးအစားကိုမဆို ညွှန်နိုင်တဲ့ pointer။ အမျိုးအစားကို API ကိုယ်တိုင် သိထားတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
const WCHAR* strings[] = { L"backup finished" };
ReportEventW(hSrc, EVENTLOG_INFORMATION_TYPE, 0, 1000,
             NULL, 1, 0, strings, NULL);
DeregisterEventSource(hSrc);
```

## Malicious usage

**Attacker view** — Attacker က အတု event တွေ အများကြီး ရေးပြီး log ကို ဆူညံအောင် လုပ်တာ (log flooding)၊ ဒါမှမဟုတ် ပုံမှန် event လိုဟန်ဆောင်ပြီး ကိုယ့်လုပ်ရပ်ကို ဖုံးတာမျိုး လုပ်နိုင်တယ်။ Event ရေးတာကိုယ်တိုင်က ပုံမှန် app အလုပ်ပါ။

**Defender view** — source နာမည် မသိတဲ့ event တွေ ရုတ်တရက် အများကြီး ဝင်လာတာ၊ log ပြည့်ပြီး အဟောင်းတွေ ပျောက်သွားတာမျိုးပါ။

Defense — log အရွယ်နဲ့ retention ကို လုံလောက်အောင် ထားပြီး တခြား server ဆီ forward လုပ်ပါ၊ source အသစ်တွေကို alert တင်ပါ။
