---
name: ChangeServiceConfigW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသား service ရဲ့ setting တွေ ပြောင်းတာ — စက်ဖွင့်တိုင်း
  အလိုအလျောက် စမလား၊ ဘယ် exe ကို run မလဲ၊ ဘယ် account နဲ့လဲ စသည်။
why_use: >-
  <b>sc config</b> command ရဲ့ နောက်ကွယ်က API။ Service ကို
  auto-start ကနေ manual ပြောင်းတာ၊ disable လုပ်တာမျိုးမှာ သုံးတယ်။
related: [CreateServiceW, OpenServiceW, DeleteService]
pitfalls:
  - "မပြောင်းချင်တဲ့ DWORD field တွေမှာ SERVICE_NO_CHANGE၊ string တွေမှာ NULL ထည့်ရတယ်။ String ကို အလွတ်ဖြစ်အောင် ရှင်းချင်ရင်တော့ စာလုံးမပါတဲ့ L\"\" ထည့်ရတယ် — NULL နဲ့ မတူဘူး။"
  - "Admin လိုတယ်၊ OpenServiceW မှာ SERVICE_CHANGE_CONFIG access တောင်းထားရမယ်။"
keywords: [service, change config, ChangeServiceConfigA, service setting ပြောင်း, sc config, auto start]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ChangeServiceConfigW(
  SC_HANDLE hService,
  DWORD     dwServiceType,
  DWORD     dwStartType,
  DWORD     dwErrorControl,
  LPCWSTR   lpBinaryPathName,
  LPCWSTR   lpLoadOrderGroup,
  LPDWORD   lpdwTagId,
  LPCWSTR   lpDependencies,
  LPCWSTR   lpServiceStartName,
  LPCWSTR   lpPassword,
  LPCWSTR   lpDisplayName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | OpenServiceW က ရတဲ့ handle (SERVICE_CHANGE_CONFIG ပါရမယ်) |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | Service အမျိုးအစား — မပြောင်းရင် `SERVICE_NO_CHANGE` |
| dwStartType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_AUTO_START`, `SERVICE_DEMAND_START`, `SERVICE_DISABLED` — မပြောင်းရင် `SERVICE_NO_CHANGE` |
| dwErrorControl | <span class="sal sal-in">[in]</span> | DWORD | Error ထိန်းချုပ်ပုံ — မပြောင်းရင် `SERVICE_NO_CHANGE` |
| lpBinaryPathName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Exe path အသစ် — မပြောင်းရင် `NULL` |
| lpLoadOrderGroup | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Group — မပြောင်းရင် `NULL` |
| lpdwTagId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ပုံမှန် `NULL` |
| lpDependencies | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | မှီခိုတဲ့ service တွေ — မပြောင်းရင် `NULL`၊ ရှင်းချင်ရင် `L""` |
| lpServiceStartName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Run မယ့် account — မပြောင်းရင် `NULL` |
| lpPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Account password — မပြောင်းရင် `NULL` |
| lpDisplayName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | မြင်ရတဲ့ နာမည်အသစ် — မပြောင်းရင် `NULL` |

## Values

**[dwServiceType, dwStartType, dwErrorControl, မပြောင်းချင်ရင် ပေးရတဲ့ Values →](/gwapi/api/changeserviceconfigw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hService`** — service ရဲ့ handle။ ရတဲ့နေရာ: OpenServiceW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE`။ Admin မဟုတ်ရင် `ERROR_ACCESS_DENIED` (5)၊ ဖျက်ဖို့ မှတ်သားထားတဲ့ service ဆိုရင် `ERROR_SERVICE_MARKED_FOR_DELETE` (1072)။

## Example

```c
/* MySvc ကို manual start ပြောင်းတာ */
if (!ChangeServiceConfigW(hSvc, SERVICE_NO_CHANGE,
        SERVICE_DEMAND_START, SERVICE_NO_CHANGE,
        NULL, NULL, NULL, NULL, NULL, NULL, NULL))
    printf("fail: %lu\n", GetLastError());
```


## Malicious usage

**Attacker view** — Service Binary Modification ဆိုတဲ့ နည်းလမ်းရဲ့ အဓိက API ဖြစ်တယ် (T1543.003 Windows Service၊ T1574.011 နဲ့ ဆက်စပ်)။ သဘောတရားအရ တိုက်ခိုက်သူက service အသစ် မဖန်တီးဘဲ ရှိပြီးသား တရားဝင် service တစ်ခုရဲ့ binary လမ်းကြောင်း (binPath) ကို သူ့ malware ဆီ ပြောင်းညွှန်လိုက်ရင် အဲဒီ service စတင်တိုင်း malware က SYSTEM အဆင့်နဲ့ run သွားတယ် — service နာမည်က တရားဝင်ဖြစ်နေတော့ ပိုပြီး ဖုံးကွယ်နိုင်တယ်။ Start type ကို auto ပြောင်းပြီး persistence ယူတာလည်း ပါတတ်တယ်။

**Defender view** — System 7045 က service အသစ်အတွက်ပဲ ပေါ်တာမို့ binPath ပြောင်းတာကို Sysmon Event ID 13 (Registry Value Set) မှာ `Services\<name>\ImagePath` ပြောင်းတာနဲ့ ဖမ်းပါ။ Security 4657 (Registry Value Modified) audit ဖွင့်ထားရင်လည်း မြင်ရတယ်။

Defense — service တွေရဲ့ registry permission ကို admin ပဲ ရေးနိုင်အောင် တင်းကျပ်ပါ၊ ImagePath ပြောင်းလဲမှုတိုင်းကို alert လုပ်ပါ၊ ပုံမှန် service စာရင်းကို baseline ထားပြီး နှိုင်းယှဉ်စစ်ပါ။
