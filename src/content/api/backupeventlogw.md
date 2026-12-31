---
name: BackupEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Event log တစ်ခုလုံးကို backup ဖိုင် (.evt) အဖြစ် သိမ်းတယ်။
  Log ကို မရှင်းဘူး — copy ပဲ ကူးတာ။
why_use: >-
  Log ရှင်းခင် ဒါမှမဟုတ် စက်ပြောင်းခင် မှတ်တမ်း သိမ်းထားဖို့ သုံးတယ်။
related: [ClearEventLogW, OpenEventLogW, ReadEventLogW]
pitfalls:
  - "Backup ဖိုင် ရှိပြီးသားဆို ကျတယ် — နာမည်အသစ် ပေးရတယ်။"
  - ".evt က format အဟောင်း — အသစ်က .evtx (EvtExportLog)။ .evt ကို Event Viewer အဟောင်းပုံစံနဲ့ ဖွင့်ရတယ်။"
keywords: [event log, log backup, evt]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL BackupEventLogW(
  HANDLE  hEventLog,
  LPCWSTR lpBackupFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | OpenEventLogW က ရတဲ့ log handle |
| lpBackupFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Backup သိမ်းမယ့် ဖိုင်လမ်းကြောင်း (မရှိသေးတဲ့ ဖိုင်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Security");
if (hLog) {
    BackupEventLogW(hLog, L"C:\\security-backup.evt");
    CloseEventLog(hLog);
}
```
