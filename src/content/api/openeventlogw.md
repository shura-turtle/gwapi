---
name: OpenEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Event log (Application/System/Security စသည်) ကို ဖတ်ဖို့ handle ဖွင့်တယ်။
  ဒါက API အဟောင်း — အသစ်က EvtQuery (wevtapi) ပါ။
why_use: >-
  Log record တွေ ဖတ်ဖို့ (ReadEventLogW)၊ အရေအတွက် စစ်ဖို့၊ ရှင်းဖို့ (ClearEventLogW) အရင် ဒီ handle လိုတယ်။
related: [ReadEventLogW, ClearEventLogW, BackupEventLogW, EvtQuery]
pitfalls:
  - "သုံးပြီးရင် CloseEventLog နဲ့ ပိတ်ရတယ် — CloseHandle မဟုတ်ဘူး။"
  - "Security log ကို ဖွင့်ဖို့ admin + SeSecurityPrivilege လိုတယ် — မရှိရင် ERROR_ACCESS_DENIED (5)။"
  - "Log နာမည်က channel နာမည်အပြည့် မဟုတ်ဘူး — \"Application\", \"System\", \"Security\" လို အတိုပဲ။"
keywords: [event log, log ဖွင့်, Application, System, Security]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE OpenEventLogW(
  LPCWSTR lpUNCServerName,
  LPCWSTR lpSourceName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUNCServerName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Log ရှိတဲ့ computer နာမည်။ ကိုယ့် computer ဆို `NULL` |
| lpSourceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Log နာမည် — `L"Application"`, `L"System"`, `L"Security"` စသည် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် log handle ပြန်တယ်။ ကျရင် `NULL` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Application");
if (!hLog) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... ReadEventLogW(hLog, ...) ... */
CloseEventLog(hLog);
```

## Malicious usage

**Attacker view** — Attacker က ကိုယ့်ခြေရာ ဘယ်လောက် ကျန်လဲ စစ်ဖို့ log တွေ ဖတ်ကြည့်တတ်တယ် (recon) — ဥပမာ Security log ထဲက logon record တွေ။ Log ဖတ်တာကိုယ်တိုင်က ပုံမှန် admin အလုပ်လည်း ဖြစ်လို့ တစ်ခုတည်းနဲ့ မဆုံးဖြတ်နိုင်ဘူး။

**Defender view** — ပုံမှန်မဟုတ်တဲ့ process/user က Security log ကို ဖွင့်ဖတ်တာ၊ အဲဒီနောက် log ရှင်းတဲ့ event (1102/104) လာတာမျိုးပါ။

Defense — Security log ဖတ်ခွင့်ကို admin တွေဆီပဲ ကန့်သတ်ပြီး log တွေကို တခြား server ဆီ forward လုပ်ထားပါ။
