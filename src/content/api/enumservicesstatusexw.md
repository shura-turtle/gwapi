---
name: EnumServicesStatusExW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  စက်ထဲက service တွေရဲ့ စာရင်းကို တစ်ခါတည်း ယူတာ — နာမည်၊
  အခြေအနေ၊ run နေရင် PID ပါ ပါတယ်။
why_use: >-
  Services.msc နဲ့ Task Manager ရဲ့ Services tab က ဒါနဲ့ စာရင်းပြတာ။
  Service တွေ စစ်ဆေးတဲ့ tool ရေးရင် ဒါက အဓိက။
related: [OpenSCManagerW, OpenServiceW, QueryServiceStatusEx]
pitfalls:
  - "Buffer အရွယ် ကြိုမသိရဘူး — ပထမတစ်ခါ buffer မပေးဘဲ ခေါ်ပြီး pcbBytesNeeded က လိုတဲ့အရွယ်ယူ၊ ပြီးမှ အဲဒီအရွယ်နဲ့ ထပ်ခေါ်ရတဲ့ ပုံစံ။"
  - "lpResumeHandle ကို ပထမအခေါ်မှာ 0 ထားရတယ်။ စာရင်းမကုန်သေးရင် ERROR_MORE_DATA (234) ပြန်လာပြီး ဒီ handle နဲ့ ဆက်ခေါ်ရတယ်။"
keywords: [service, list services, EnumServicesStatusExA, service စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumServicesStatusExW(
  SC_HANDLE  hSCManager,
  SC_ENUM_TYPE InfoLevel,
  DWORD      dwServiceType,
  DWORD      dwServiceState,
  LPBYTE     lpServices,
  DWORD      cbBufSize,
  LPDWORD    pcbBytesNeeded,
  LPDWORD    lpServicesReturned,
  LPDWORD    lpResumeHandle,
  LPCWSTR    pszGroupName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | OpenSCManagerW က ရတဲ့ handle (SC_MANAGER_ENUMERATE_SERVICE ပါရမယ်) |
| InfoLevel | <span class="sal sal-in">[in]</span> | SC_ENUM_TYPE | ပုံမှန် `SC_ENUM_PROCESS_INFO` — PID ပါ ပါတဲ့ အချက်အလက် |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_WIN32` = ပုံမှန် service တွေ၊ `SERVICE_DRIVER` = driver တွေ |
| dwServiceState | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_STATE_ALL` = အကုန်၊ `SERVICE_ACTIVE` = run နေတာပဲ၊ `SERVICE_INACTIVE` = ရပ်နေတာပဲ |
| lpServices | <span class="sal sal-out">[out]</span> | LPBYTE | ရလဒ်ထည့်မယ့် buffer — `ENUM_SERVICE_STATUS_PROCESSW` array အဖြစ် ဖတ်ရတယ် |
| cbBufSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte) |
| pcbBytesNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | Buffer မလုံလောက်ရင် လိုတဲ့အရွယ်ကို ဒီထဲ ထည့်ပေးတယ် |
| lpServicesReturned | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ပြန်ရတဲ့ service အရေအတွက် |
| lpResumeHandle | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ဆက်ခေါ်ဖို့ အမှတ် — ပထမအခေါ်မှာ 0 ထားရတယ် |
| pszGroupName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ပုံမှန် `NULL` (group မခွဲဘူး) |

## Values

**[dwCurrentState (SERVICE_*), dwControlsAccepted, dwServiceType (SERVICE_*) Values →](/gwapi/api/enumservicesstatusexw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSCManager`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenSCManagerW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer မလုံလောက်ရင် `FALSE` နဲ့ `ERROR_MORE_DATA` (234) ပြန်လာပြီး pcbBytesNeeded မှာ လိုတဲ့အရွယ် ပါလာတယ်။

## Example

```c
DWORD need = 0, count = 0, resume = 0;
EnumServicesStatusExW(hScm, SC_ENUM_PROCESS_INFO, SERVICE_WIN32,
    SERVICE_STATE_ALL, NULL, 0, &need, &count, &resume, NULL);
LPBYTE buf = malloc(need);
resume = 0;
if (EnumServicesStatusExW(hScm, SC_ENUM_PROCESS_INFO, SERVICE_WIN32,
        SERVICE_STATE_ALL, buf, need, &need, &count, &resume, NULL)) {
    ENUM_SERVICE_STATUS_PROCESSW *list =
        (ENUM_SERVICE_STATUS_PROCESSW *)buf;
    for (DWORD i = 0; i < count; i++)
        printf("%ls state=%lu\n", list[i].lpServiceName,
               list[i].ServiceStatusProcess.dwCurrentState);
}
free(buf);
```
