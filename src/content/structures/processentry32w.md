---
name: PROCESSENTRY32W
header: tlhelp32.h
summary: >-
  Toolhelp snapshot ထဲက process တစ်ခု အချက်အလက် — Process32FirstW/NextW က ဖြည့်ပေးတယ်။
related: [CreateToolhelp32Snapshot, Process32FirstW, Process32NextW]
last_updated: "2026-12-31"
---

CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS) နဲ့ process စာရင်း လျှောက်ကြည့်တဲ့အခါ သုံးတယ်။ မခေါ်ခင် `dwSize` ထားရမယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagPROCESSENTRY32W {
  DWORD     dwSize;
  DWORD     cntUsage;
  DWORD     th32ProcessID;
  ULONG_PTR th32DefaultHeapID;
  DWORD     th32ModuleID;
  DWORD     cntThreads;
  DWORD     th32ParentProcessID;
  LONG      pcPriClassBase;
  DWORD     dwFlags;
  WCHAR     szExeFile[MAX_PATH];
} PROCESSENTRY32W;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | ခေါ်သူက sizeof ထားရမယ် |
| `th32ProcessID` | DWORD | PID |
| `th32ParentProcessID` | DWORD | မိဘ process ရဲ့ PID |
| `cntThreads` | DWORD | Thread အရေအတွက် |
| `pcPriClassBase` | LONG | Base priority |
| `szExeFile` | WCHAR[MAX_PATH] | Exe file နာမည် (path အပြည့် မဟုတ်ဘူး) |

## Pitfalls (သတိထားစရာ)

- szExeFile က နာမည်ပဲ — path အပြည့်လိုရင် OpenProcess + QueryFullProcessImageNameW သုံး။
- Snapshot က ခေါ်တဲ့အချိန် ပုံရိပ်ပဲ — process တွေ အဲဒီနောက် ပြောင်းနိုင်တယ်။
