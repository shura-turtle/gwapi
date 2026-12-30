---
name: ControlService
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Run နေတဲ့ service ကို အမိန့်ပို့တာ — အဓိကကတော့ ရပ်ခိုင်းတာ။
  ခဏရပ် (pause)၊ ပြန်ဆက် (continue) လည်း ပို့လို့ရတယ်။
why_use: >-
  <b>net stop</b> / <b>sc stop</b> ရဲ့ နောက်ကွယ်က API။ Service ကို
  program ထဲကနေ ရပ်ချင်ရင် ဒါပဲရှိတယ် — process ကို kill လုပ်တာထက်
  ဒါက သန့်ရှင်းတယ်၊ service က သူ့အလုပ်တွေ သိမ်းချိန်ရတယ်။
related: [OpenServiceW, StartServiceW, QueryServiceStatusEx, RegisterServiceCtrlHandlerExW]
pitfalls:
  - "TRUE ပြန်လာတာနဲ့ service ရပ်သွားပြီလို့ မဆိုလိုဘူး။ QueryServiceStatusEx နဲ့ SERVICE_STOPPED ဖြစ်တဲ့အထိ စောင့်စစ်ရတယ်။"
  - "Service က ရပ်တာကို လက်မခံဘူးဆိုရင် (dwControlsAccepted မှာ SERVICE_ACCEPT_STOP မပါရင်) ဒီ API ကျတယ်။ Service အများစုကို ရပ်ဖို့ admin လိုတယ်။"
keywords: [service, stop service, control, service ရပ်, net stop]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ControlService(
  SC_HANDLE         hService,
  DWORD             dwControl,
  LPSERVICE_STATUS  lpServiceStatus
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hService | SC_HANDLE | OpenServiceW က ရတဲ့ လက်မှတ်နံပါတ် (handle) (ရပ်ချင်ရင် SERVICE_STOP ပါရမယ်) |
| dwControl | DWORD | အမိန့် — `SERVICE_CONTROL_STOP`, `SERVICE_CONTROL_PAUSE`, `SERVICE_CONTROL_CONTINUE`, `SERVICE_CONTROL_INTERROGATE`။ 128–255 က ကိုယ်ပိုင် အမိန့်တွေအတွက် |
| lpServiceStatus | LPSERVICE_STATUS | Service ရဲ့ နောက်ဆုံးအခြေအနေကို ဒီထဲ ထည့်ပေးတယ် |

## တန်ဖိုးများ

**[dwControl, အဖြေ SERVICE_STATUS.dwCurrentState တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/controlservice/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hService`** — service ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenServiceW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE`။ Service မ run နေရင် `ERROR_SERVICE_NOT_ACTIVE` (1062)၊ အမိန့်ကို လက်မခံရင် `ERROR_INVALID_SERVICE_CONTROL` (1052)။

## Example

```c
SERVICE_STATUS st;
if (!ControlService(hSvc, SERVICE_CONTROL_STOP, &st)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* QueryServiceStatusEx နဲ့ SERVICE_STOPPED အထိ စောင့်စစ်ပါ */
```
