---
name: EvtQuery
dll: wevtapi.dll
header: winevt.h
category: event-log
status: documented
min_windows: Windows Vista+
summary: >-
  Event log channel (ဒါမှမဟုတ် .evtx ဖိုင်) ထဲက event တွေကို
  XPath query နဲ့ ရှာတယ်။ ဒါက API အသစ် — အဟောင်း ReadEventLogW ထက် အားကောင်းတယ်။
why_use: >-
  Event ID အလိုက်၊ အချိန်အလိုက် စစ်ထုတ်ပြီး ဖတ်ချင်ရင် သုံးတယ်။ ရတဲ့ handle ကို EvtNext နဲ့ တစ်ခုချင်း ယူ၊ EvtRender နဲ့ စာသားပြောင်းရတယ်။
related: [EvtRender, ReadEventLogW, OpenEventLogW]
pitfalls:
  - "ရတဲ့ handle တွေကို EvtClose နဲ့ ပိတ်ရတယ် — CloseHandle မဟုတ်ဘူး။"
  - "Security channel ဖတ်ဖို့ admin လိုတတ်တယ် — မရှိရင် ERROR_ACCESS_DENIED (5)။"
  - "Query စာသား မှားရင် ERROR_EVT_INVALID_QUERY ကျတယ် — XPath ပုံစံ သေချာစစ်။"
keywords: [event log, evtquery, xpath, wevtapi, event ရှာ]
last_updated: "2026-12-31"
---

## Prototype

```c
EVT_HANDLE EvtQuery(
  EVT_HANDLE Session,
  LPCWSTR    Path,
  LPCWSTR    Query,
  DWORD      Flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Session | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | EVT_HANDLE | Remote computer session (EvtOpenSession)။ ကိုယ့် computer ဆို `NULL` |
| Path | <span class="sal sal-in">[in]</span> | LPCWSTR | Channel နာမည် (`L"Security"`) ဒါမှမဟုတ် .evtx ဖိုင်လမ်းကြောင်း |
| Query | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | XPath query။ အကုန်လိုရင် `L"*"`၊ စစ်ထုတ်ချင်ရင် `L"*[System[(EventID=4625)]]"` လိုမျိုး |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | Query flag တွေ — အောက် values ကြည့် |

## Values

**[Flags Values →](/gwapi/api/evtquery/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `EVT_HANDLE` | Windows Event Log (wevtapi) ရဲ့ handle။ သုံးပြီးရင် EvtClose နဲ့ ပိတ်ရတယ်၊ CloseHandle မဟုတ်ဘူး |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် query ရလဒ် `EVT_HANDLE` ပြန်တယ် (EvtNext နဲ့ ဆက်ယူ)။ ကျရင် `NULL` — `GetLastError()` နဲ့ စစ်။

## Example

```c
EVT_HANDLE hQuery = EvtQuery(NULL, L"Security",
    L"*[System[(EventID=4625)]]",  /* failed logons */
    EvtQueryChannelPath | EvtQueryReverseDirection);
if (!hQuery) { printf("fail: %lu\n", GetLastError()); return 1; }
EVT_HANDLE hEvent;
DWORD returned;
while (EvtNext(hQuery, 1, &hEvent, INFINITE, 0, &returned)) {
    /* ... EvtRender(hEvent, ...) ... */
    EvtClose(hEvent);
}
EvtClose(hQuery);
```

## Malicious usage

**Attacker view** — Attacker က Security log ကို query လုပ်ပြီး logon record၊ process creation စတာတွေ ဖတ်ကာ ကိုယ့်ခြေရာ စစ်တာ၊ ဒါမှမဟုတ် ပစ်မှတ်အချက်အလက် စုတာမျိုး လုပ်နိုင်တယ်။ ဒါပေမယ့် EvtQuery က admin/SIEM tool တွေလည်း ပုံမှန် သုံးတဲ့ API ပါ။

**Defender view** — ပုံမှန်မဟုတ်တဲ့ process က Security channel ကို အများကြီး query လုပ်တာ၊ အဲဒီနောက် log ရှင်းတာ (1102) လိုက်လာတာမျိုးပါ။

Defense — Security log ဖတ်ခွင့်ကို ကန့်သတ်ပြီး log forward လုပ်ထားပါ၊ 1102/104 ကို alert တင်ပါ။
