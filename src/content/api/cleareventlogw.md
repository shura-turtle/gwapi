---
name: ClearEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Event log တစ်ခုလုံးက record အကုန်ကို ရှင်းပစ်တယ်။
  ရှင်းခင် backup ဖိုင် သိမ်းထားလို့လည်း ရတယ်။
why_use: >-
  Log ပြည့်နေလို့ ရှင်းတာ၊ စမ်းသပ်ပြီးရင် သန့်ရှင်းတာမျိုးမှာ admin က သုံးတယ်။
related: [OpenEventLogW, BackupEventLogW, GetNumberOfEventLogRecords]
pitfalls:
  - "ရှင်းပြီးရင် ပြန်ယူလို့ မရဘူး — backup မသိမ်းထားရင် အကုန် ပျောက်တယ်။"
  - "Security log ရှင်းဖို့ admin + SeSecurityPrivilege လိုတယ်။ ရှင်းလိုက်ရင် event 1102 (Security) / 104 (System) အသစ် ဝင်လာတယ် — ခြေရာက ကျန်တယ်။"
keywords: [event log, log ရှင်း, "1102", "104"]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ClearEventLogW(
  HANDLE  hEventLog,
  LPCWSTR lpBackupFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | OpenEventLogW က ရတဲ့ log handle |
| lpBackupFileName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ရှင်းခင် backup သိမ်းမယ့် ဖိုင်လမ်းကြောင်း။ မသိမ်းရင် `NULL` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Application");
if (hLog) {
    ClearEventLogW(hLog, L"C:\\backup-app.evt"); /* backup first */
    CloseEventLog(hLog);
}
```

## Malicious usage

**Attacker view** — Log ရှင်းတာက attacker ရဲ့ ခြေရာဖျောက်နည်း အဓိကတစ်ခုပါ (Clear Windows Event Logs, MITRE ATT&CK T1070.001) — Security/System/Application log တွေ ရှင်းပြီး ကိုယ် ဘာလုပ်ခဲ့လဲ မသိအောင် လုပ်တယ်။ ဒါပေမယ့် ရှင်းတဲ့ လုပ်ရပ်ကိုယ်တိုင်က event 1102 (Security log cleared) နဲ့ 104 (System log cleared) အဖြစ် မှတ်ကျန်တယ်။

**Defender view** — Event ID 1102 နဲ့ 104၊ အထူးသဖြင့် ပုံမှန်မဟုတ်တဲ့ အချိန်/user နဲ့ တွဲဖြစ်နေရင်။ wevtutil cl / Clear-EventLog command တွေလည်း ဒီ API ကိုပဲ နောက်ကွယ်က သုံးတယ်။

Defense — log တွေကို တခြား server/SIEM ဆီ real-time forward လုပ်ပါ (ရှင်းလည်း copy ကျန်တယ်)၊ 1102/104 ကို alert တင်ပါ၊ log ရှင်းခွင့်ကို admin အနည်းဆုံးပဲ ပေးပါ။
