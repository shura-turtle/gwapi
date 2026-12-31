---
name: OpenServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသား service တစ်ခုကို ကိုင်တွယ်ဖို့ handle ယူတာ။ စတင်ချင်၊ ရပ်ချင်၊
  အခြေအနေကြည့်ချင်ရင် အရင်ဆုံး ဒီ handle လိုတယ်။
why_use: >-
  <b>StartServiceW</b>, <b>ControlService</b>, <b>QueryServiceStatusEx</b> စတဲ့
  service ထိန်းချုပ်တဲ့ API တွေအားလုံးက ဒီ handle ကို အရင်တောင်းတယ်။
related: [OpenSCManagerW, StartServiceW, ControlService, QueryServiceStatusEx, CloseServiceHandle]
pitfalls:
  - "နာမည်က display name မဟုတ်ဘူး၊ service name အတိအကျဖြစ်ရမယ်။ ဥပမာ Windows Update ဆိုရင် wuauserv လို့ ထည့်ရတယ်။"
  - "Start/stop လုပ်ချင်ရင် SERVICE_START / SERVICE_STOP access တောင်းရပြီး service အများစုအတွက် admin လည်း လိုတယ်။ အခြေအနေကြည့်ရုံဆို SERVICE_QUERY_STATUS ပဲတောင်း။"
keywords: [service, open service, OpenServiceA, service ဖွင့်, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE OpenServiceW(
  SC_HANDLE hSCManager,
  LPCWSTR   lpServiceName,
  DWORD     dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | OpenSCManagerW က ရထားတဲ့ handle |
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Service ရဲ့ နာမည် (display name မဟုတ်) — ဥပမာ `L"wuauserv"` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ခွင့်တောင်းလဲ — `SERVICE_START`, `SERVICE_STOP`, `SERVICE_QUERY_STATUS`, `SERVICE_CHANGE_CONFIG`, `DELETE`, `SERVICE_ALL_ACCESS` |

## Values

**[dwDesiredAccess (SERVICE_*) Values →](/gwapi/api/openservicew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSCManager`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenServiceW / OpenSCManagerW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် SC_HANDLE၊ ကျရင် `NULL`။ Service မရှိရင် `ERROR_SERVICE_DOES_NOT_EXIST` (1060)၊ access မရရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
SC_HANDLE hSvc = OpenServiceW(hScm, L"wuauserv",
                              SERVICE_QUERY_STATUS | SERVICE_START);
if (!hSvc) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... StartServiceW(hSvc, 0, NULL) ... */
CloseServiceHandle(hSvc);
```
