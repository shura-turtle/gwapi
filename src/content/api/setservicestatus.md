---
name: SetServiceStatus
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် service ရဲ့ အခြေအနေကို SCM ကို အစီရင်ခံတာ — စဖို့
  ပြင်နေတယ်၊ run နေပြီ၊ ရပ်နေတယ် စသည်။
why_use: >-
  SCM က ဒီအစီရင်ခံချက်ကိုပဲ ကြည့်ပြီး service ကျန်းမာလား ဆုံးဖြတ်တယ်။
  အစီရင်မခံဘဲ ကြာနေရင် SCM က service ပျက်သွားပြီလို့ ထင်တယ်။
related: [RegisterServiceCtrlHandlerExW, StartServiceCtrlDispatcherW, QueryServiceStatusEx]
pitfalls:
  - "SERVICE_START_PENDING / SERVICE_STOP_PENDING အခြေအနေမှာ dwCheckPoint ကို တိုးတိုးပြီး ထပ်တလဲလဲ အစီရင်ခံရတယ်၊ dwWaitHint က နောက်တစ်ခါ အစီရင်ခံမယ့် အချိန်ခန့်မှန်း (millisecond)။ WaitHint ကျော်သွားရင် SCM က service ချိတ်နေပြီလို့ ထင်တယ်။"
  - "SERVICE_RUNNING ရောက်ရင် dwCheckPoint နဲ့ dwWaitHint ကို 0 ထားရတယ်။ ရပ်သွားရင် dwWin32ExitCode မှာ အကြောင်းပြချက် ထည့်ပေးရတယ် — ပုံမှန်ရပ်တာဆို NO_ERROR။"
keywords: [service, set status, status report, အခြေအနေ အစီရင်ခံ, service ရေး]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetServiceStatus(
  SERVICE_STATUS_HANDLE hServiceStatus,
  LPSERVICE_STATUS      lpServiceStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServiceStatus | <span class="sal sal-in">[in]</span> | SERVICE_STATUS_HANDLE | RegisterServiceCtrlHandlerExW က ရထားတဲ့ handle |
| lpServiceStatus | <span class="sal sal-in">[in]</span> | LPSERVICE_STATUS | အခြေအနေ အချက်အလက် — အောက်က field တွေ ဖြည့်ပေးရတယ် |

`SERVICE_STATUS` ရဲ့ အရေးကြီး field များ:

| Field | Meaning |
|---|---|
| dwServiceType | ပုံမှန် `SERVICE_WIN32_OWN_PROCESS` |
| dwCurrentState | `SERVICE_START_PENDING`, `SERVICE_RUNNING`, `SERVICE_STOP_PENDING`, `SERVICE_STOPPED` စသည် |
| dwControlsAccepted | ဘယ်အမိန့်တွေ လက်ခံမလဲ — ဥပမာ `SERVICE_ACCEPT_STOP` |
| dwWin32ExitCode | ရပ်ရတဲ့ အကြောင်း — ပုံမှန်ဆို `NO_ERROR`၊ ကိုယ်ပိုင် error code ဆိုရင် `ERROR_SERVICE_SPECIFIC_ERROR` ထားပြီး dwServiceSpecificExitCode မှာ ထည့်တယ် |
| dwCheckPoint | Pending အခြေအနေမှာ တိုးလာတဲ့ အမှတ် — တိုးတက်နေကြောင်း ပြတာ |
| dwWaitHint | နောက်အဆင့်အတွက် ခန့်မှန်းအချိန် (millisecond) |

## Values

**[SERVICE_STATUS.dwCurrentState, dwControlsAccepted, dwServiceType Values →](/gwapi/api/setservicestatus/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hServiceStatus`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenServiceW / OpenSCManagerW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE`။ Handle မှားနေရင် `ERROR_INVALID_HANDLE` (6)။

## Example

```c
SERVICE_STATUS st = {0};
st.dwServiceType = SERVICE_WIN32_OWN_PROCESS;
st.dwCurrentState = SERVICE_RUNNING;
st.dwControlsAccepted = SERVICE_ACCEPT_STOP;
st.dwWin32ExitCode = NO_ERROR;
SetServiceStatus(hStatus, &st);
```
