---
name: QueryServiceStatusEx
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Service တစ်ခုရဲ့ လက်ရှိအခြေအနေကို မေးတာ — run နေလား၊ ရပ်နေလား၊
  စဖို့ စောင့်နေလား ဆိုတာအပြင် run နေရင် သူ့ process ရဲ့ PID ကိုပါ ရတယ်။
why_use: >-
  StartServiceW / ControlService က asynchronous ဖြစ်လို့ ပြီးမပြီး
  သိချင်ရင် ဒါနဲ့ ထပ်တလဲလဲ စစ်ရတယ်။ <b>SC_STATUS_PROCESS_INFO</b>
  သုံးရင် PID ပါ တစ်ခါတည်း ရတယ်။
related: [OpenServiceW, StartServiceW, ControlService, EnumServicesStatusExW]
pitfalls:
  - "Buffer သေးလွန်းရင် FALSE ပြန်ပြီး pcbBytesNeeded မှာ လိုတဲ့အရွယ် ထည့်ပေးတယ်။ SERVICE_STATUS_PROCESS တစ်ခု အရွယ်ဆို ပုံမှန် လုံလောက်တယ်။"
  - "dwProcessId က service မ run နေရင် 0 ဖြစ်တယ်။ PID ကို သုံးမယ်ဆိုရင် အခြေအနေ SERVICE_RUNNING ဟုတ်မဟုတ် အရင်စစ်။"
keywords: [service, status, pid, query status, service အခြေအနေ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryServiceStatusEx(
  SC_HANDLE      hService,
  SC_STATUS_TYPE InfoLevel,
  LPBYTE         lpBuffer,
  DWORD          cbBufSize,
  LPDWORD        pcbBytesNeeded
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hService | SC_HANDLE | OpenServiceW က ရတဲ့ လက်မှတ်နံပါတ် (handle) (SERVICE_QUERY_STATUS ပါရမယ်) |
| InfoLevel | SC_STATUS_TYPE | ပုံမှန် `SC_STATUS_PROCESS_INFO` — PID ပါ ပါတဲ့ အချက်အလက် |
| lpBuffer | LPBYTE | ရလဒ်ထည့်မယ့် buffer — ပုံမှန် `SERVICE_STATUS_PROCESS` တစ်ခု |
| cbBufSize | DWORD | Buffer အရွယ် (byte) |
| pcbBytesNeeded | LPDWORD | Buffer မလုံလောက်ရင် လိုတဲ့အရွယ်ကို ဒီထဲ ထည့်ပေးတယ် |

## တန်ဖိုးများ

**[dwCurrentState (SERVICE_*), dwControlsAccepted, dwServiceType (SERVICE_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/queryservicestatusex/values/)**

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
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ အရေးကြီးတဲ့ field တွေ — `dwCurrentState` (`SERVICE_RUNNING`, `SERVICE_STOPPED`, `SERVICE_START_PENDING` စသည်) နဲ့ `dwProcessId` (PID)။ ကျရင် `FALSE`၊ buffer သေးရင် `ERROR_INSUFFICIENT_BUFFER` (122)။

## Example

```c
SERVICE_STATUS_PROCESS ssp;
DWORD need;
if (!QueryServiceStatusEx(hSvc, SC_STATUS_PROCESS_INFO,
        (LPBYTE)&ssp, sizeof(ssp), &need)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf("state=%lu pid=%lu\n", ssp.dwCurrentState, ssp.dwProcessId);
```
