---
name: StartServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  ရပ်နေတဲ့ service တစ်ခုကို စတင်ခိုင်းတာ။ SCM က service program ကို
  လွှတ်ပေးလိုက်ပြီး ကိုယ့် program က စောင့်မနေဘဲ ဆက်သွားတယ်။
why_use: >-
  <b>net start</b> / <b>sc start</b> command တွေရဲ့ နောက်ကွယ်က API။
  Service ကို program ထဲကနေ စချင်ရင် ဒါသုံးတယ်။
related: [OpenServiceW, ControlService, QueryServiceStatusEx]
pitfalls:
  - "ဒီ API က asynchronous — TRUE ပြန်လာတာနဲ့ service run နေပြီလို့ မဆိုလိုဘူး။ QueryServiceStatusEx နဲ့ SERVICE_RUNNING ဖြစ်တဲ့အထိ စောင့်စစ်ရတယ်။"
  - "Service အများစုကို စဖို့ admin လိုတယ်။ OpenServiceW မှာ SERVICE_START access တောင်းထားရမယ်။"
keywords: [service, start service, StartServiceA, service စတင်, net start]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StartServiceW(
  SC_HANDLE hService,
  DWORD     dwNumServiceArgs,
  LPCWSTR  *lpServiceArgVectors
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | OpenServiceW / CreateServiceW က ရတဲ့ handle (SERVICE_START ပါရမယ်) |
| dwNumServiceArgs | <span class="sal sal-in">[in]</span> | DWORD | ServiceMain ကို ပေးမယ့် argument အရေအတွက် |
| lpServiceArgVectors | <span class="sal sal-in">[in]</span> | LPCWSTR* | အဲဒီ argument တွေရဲ့ array — မပေးရင် `NULL` နဲ့ အရေအတွက် 0 |

## Values

**[Service စဖို့ လိုတဲ့ access, dwStartType Values →](/gwapi/api/startservicew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hService`** — service ရဲ့ handle။ ရတဲ့နေရာ: CreateServiceW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE` (စခိုင်းလိုက်ပြီ ဆိုတဲ့အဓိပ္ပာယ်ပဲ၊ run နေပြီလို့ မဟုတ်)၊ ကျရင် `FALSE`။ Run နေပြီးသားဆိုရင် `ERROR_SERVICE_ALREADY_RUNNING` (1056)၊ disabled ဖြစ်နေရင် `ERROR_SERVICE_DISABLED` (1058)။

## Example

```c
if (!StartServiceW(hSvc, 0, NULL)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ပြီးပြီလို့ မထင်နဲ့ — QueryServiceStatusEx နဲ့
   SERVICE_RUNNING ဖြစ်တဲ့အထိ စောင့်စစ်ပါ */
```


## Malicious usage

**Attacker view** — Service Persistence (T1543.003) နဲ့ Lateral Movement မှာ သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ဖန်တီးထားတဲ့ (ဒါမှမဟုတ် binary ပြောင်းထားတဲ့) service ကို ဒီ API နဲ့ ချက်ချင်း စတင်လိုက်ရင် malware က SYSTEM အဆင့်နဲ့ ချက်ချင်း run သွားတယ် — restart စောင့်စရာ မလိုဘူး။ Remote စက်က service ကို စတင်တာက lateral movement ရဲ့ ပုံမှန် နည်းလမ်းတစ်ခုပါ (PsExec ပုံစံ၊ T1021.002)။

**Defender view** — System 7045 (Service Installed) ပြီးနောက် 7036 (Service entered running state) ဆက်ပေါ်တာ၊ Security 4624 Type 3 (network logon) နဲ့ တွဲပေါ်တာကို ကြည့်ပါ။ Sysmon 1 မှာ services.exe က parent ဖြစ်ပြီး မသိတဲ့ binary run နေတာလည်း သံသယပါ။

Defense — service စတင်မှုတွေကို စောင့်ကြည့်ပါ၊ admin အကောင့် ကန့်သတ်ပါ၊ မလိုတဲ့ remote service စီမံခွင့်ကို firewall နဲ့ ပိတ်ထားပါ။
