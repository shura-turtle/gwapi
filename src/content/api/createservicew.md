---
name: CreateServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Service အသစ်တစ်ခုကို Windows မှာ မှတ်ပုံတင်တာ။ ကိုယ့် program ကို
  စက်စဖွင့်တိုင်း အလိုအလျောက် run စေချင်ရင် ဒီနည်းနဲ့ service အဖြစ် သွင်းရတယ်။
why_use: >-
  Installer တွေက သူတို့ program ကို service အဖြစ် တပ်ဆင်တဲ့အခါ ဒါကိုသုံးတယ်။
  <b>sc create</b> command ရဲ့ နောက်ကွယ်က API လည်း ဒါပဲ။
related: [OpenSCManagerW, StartServiceW, DeleteService, ChangeServiceConfigW, StartServiceCtrlDispatcherW]
pitfalls:
  - "Admin အနေနဲ့ run ထားမှ ရတယ်။ OpenSCManagerW မှာ SC_MANAGER_CREATE_SERVICE လည်း တောင်းထားရမယ်။"
  - "lpBinaryPathName မှာ space ပါရင် path ကို quote နဲ့ အုပ်ပေးရတယ် — မအုပ်ရင် Windows က လမ်းကြောင်း မှားဖတ်ပြီး လုံခြုံရေးပြဿနာလည်း ဖြစ်နိုင်တယ်။"
  - "မှတ်ပုံတင်ရုံနဲ့ service က မစသေးဘူး။ စချင်ရင် StartServiceW သပ်သပ် ခေါ်ရတယ်။"
keywords: [service, create service, CreateServiceA, service ဖန်တီး, service တပ်ဆင်, sc create]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE CreateServiceW(
  SC_HANDLE hSCManager,
  LPCWSTR   lpServiceName,
  LPCWSTR   lpDisplayName,
  DWORD     dwDesiredAccess,
  DWORD     dwServiceType,
  DWORD     dwStartType,
  DWORD     dwErrorControl,
  LPCWSTR   lpBinaryPathName,
  LPCWSTR   lpLoadOrderGroup,
  LPDWORD   lpdwTagId,
  LPCWSTR   lpDependencies,
  LPCWSTR   lpServiceStartName,
  LPCWSTR   lpPassword
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | OpenSCManagerW က ရတဲ့ handle (SC_MANAGER_CREATE_SERVICE ပါရမယ်) |
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Service နာမည် — space မပါရ၊ နောက်ပိုင်း ဒီနာမည်နဲ့ပဲ ဖွင့်ရတယ် |
| lpDisplayName | <span class="sal sal-in">[in]</span> | LPCWSTR | Services.msc မှာ မြင်ရတဲ့ နာမည် |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ပြန်ရမယ့် handle အတွက် access — ဥပမာ `SERVICE_ALL_ACCESS` |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `SERVICE_WIN32_OWN_PROCESS` (ကိုယ်ပိုင် process နဲ့ run တာ) |
| dwStartType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_AUTO_START` = စက်ဖွင့်တိုင်း အလိုအလျောက်၊ `SERVICE_DEMAND_START` = လိုမှစတာ၊ `SERVICE_DISABLED` = ပိတ်ထား |
| dwErrorControl | <span class="sal sal-in">[in]</span> | DWORD | စမရရင် ဘာလုပ်မလဲ — ပုံမှန် `SERVICE_ERROR_NORMAL` |
| lpBinaryPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Service exe ရဲ့ path — space ပါရင် `"..."` နဲ့ အုပ်ပါ |
| lpLoadOrderGroup | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ပုံမှန် `NULL` |
| lpdwTagId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ပုံမှန် `NULL` |
| lpDependencies | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | အရင်စရမယ့် service တွေ — နာမည်တစ်ခုချင်းကို null နဲ့ခြား၊ အဆုံးမှာ null နှစ်လုံး။ မရှိရင် `NULL` |
| lpServiceStartName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘယ် account နဲ့ run မလဲ — `NULL` ဆိုရင် LocalSystem |
| lpPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | အဲဒီ account ရဲ့ password — LocalSystem ဆိုရင် `NULL` |

## Values

**[dwDesiredAccess (SERVICE_*), dwServiceType (SERVICE_*), dwStartType, dwErrorControl Values →](/gwapi/api/createservicew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSCManager`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenSCManagerW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **`dwDesiredAccess`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenServiceW / OpenSCManagerW။ လိုတဲ့အခွင့်: `SERVICE_ALL_ACCESS` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် service ရဲ့ SC_HANDLE၊ ကျရင် `NULL`။ နာမည်တူ ရှိပြီးသားဆိုရင် `ERROR_SERVICE_EXISTS` (1073)၊ admin မဟုတ်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CREATE_SERVICE);
SC_HANDLE hSvc = CreateServiceW(hScm, L"MySvc", L"My Service",
    SERVICE_ALL_ACCESS, SERVICE_WIN32_OWN_PROCESS,
    SERVICE_AUTO_START, SERVICE_ERROR_NORMAL,
    L"\"C:\\My App\\mysvc.exe\"", NULL, NULL, NULL, NULL, NULL);
if (!hSvc) { printf("fail: %lu\n", GetLastError()); return 1; }
CloseServiceHandle(hSvc);
CloseServiceHandle(hScm);
```


## Malicious usage

**Attacker view** — Windows Service Persistence (T1543.003) ရဲ့ အဓိက API ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက admin အဆင့် ရသွားရင် ဒီ API နဲ့ service အသစ် တစ်ခု ဖန်တီးပြီး သူ့ malware ကို SYSTEM အဆင့်နဲ့ စက်ဖွင့်တိုင်း auto-run အောင် လုပ်ထားနိုင်တယ် — restart လုပ်လည်း ပြန်ပေါ်လာတယ်။ Service binary ကို တရားဝင် နာမည်နဲ့ ဖုံးထားတာလည်း များတယ် (T1036)။

**Defender view** — System Event ID 7045 (Service Installed) နဲ့ Security 4697 (Service Installed) က အဓိက အချက်ပြပါ — service နာမည်၊ binary လမ်းကြောင်း၊ start type ကို စစ်ပါ။ Sysmon Event ID 12/13 (Registry) မှာ Services key အောက်မှာ အသစ်ပေါ်လာတာလည်း မြင်ရတယ်။

Defense — admin အကောင့် ကန့်သတ်ပါ၊ 7045/4697 event တွေကို SIEM မှာ alert လုပ်ပါ၊ service binary လမ်းကြောင်းမှာ space ပါပြီး quote မပါတဲ့ (unquoted service path, T1574.009) အားနည်းချက်တွေကို ပြင်ထားပါ။
