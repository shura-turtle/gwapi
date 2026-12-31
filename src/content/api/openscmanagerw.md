---
name: OpenSCManagerW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Service Control Manager (SCM) နဲ့ ဆက်သွယ်ဖို့ handle ယူတာ။ SCM ဆိုတာ Windows service တွေကို
  စတင်၊ ရပ်၊ မှတ်ပုံတင်ပေးတဲ့ Windows ရဲ့ အစိတ်အပိုင်း။ Service တစ်ခုခုလုပ်ချင်ရင်
  ဒီကနေပဲ စရတယ်။
why_use: >-
  Service ဖွင့်ဖို့၊ အသစ်ဖန်တီးဖို့၊ စာရင်းကြည့်ဖို့ အားလုံးရဲ့ ပထမအဆင့်။
  ဘာလုပ်ခွင့်လိုလဲဆိုတာကိုလည်း <b>access rights</b> အနေနဲ့ တစ်ခါတည်း တောင်းရတယ်။
related: [OpenServiceW, CreateServiceW, EnumServicesStatusExW, CloseServiceHandle]
pitfalls:
  - "Service အသစ်ဖန်တီးချင်ရင် SC_MANAGER_CREATE_SERVICE တောင်းရပြီး admin အနေနဲ့ run ထားဖို့လည်း လိုတယ်။ စာရင်းကြည့်ရုံဆို SC_MANAGER_ENUMERATE_SERVICE လောက်ပဲ တောင်းတာ ပိုကောင်းတယ်။"
  - "ရတဲ့ handle က SC_HANDLE အမျိုးအစား — CloseHandle နဲ့ မပိတ်ရဘူး၊ CloseServiceHandle နဲ့ပဲ ပိတ်ရတယ်။"
keywords: [service, scm, service control manager, OpenSCManagerA, service စီမံ, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE OpenSCManagerW(
  LPCWSTR lpMachineName,
  LPCWSTR lpDatabaseName,
  DWORD   dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMachineName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘယ် computer က SCM လဲ။ ကိုယ့်စက်ဆိုရင် `NULL` |
| lpDatabaseName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ပုံမှန် `NULL` (active database ကိုပဲ သုံးတာ) |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ခွင့်တောင်းလဲ — `SC_MANAGER_CONNECT`, `SC_MANAGER_CREATE_SERVICE`, `SC_MANAGER_ENUMERATE_SERVICE`, `SC_MANAGER_ALL_ACCESS` |

## Values

**[dwDesiredAccess Values →](/gwapi/api/openscmanagerw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ handle။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် SC_HANDLE၊ ကျရင် `NULL`။ အများဆုံးကျတဲ့အကြောင်း — access မလုံလောက်တာ (`ERROR_ACCESS_DENIED` 5)။ လိုတဲ့ access ပဲတောင်းပြီး admin လိုရင် admin အနေနဲ့ run ပါ။

## Example

```c
SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CONNECT);
if (!hScm) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... OpenServiceW(hScm, ...) ... */
CloseServiceHandle(hScm);
```


## Malicious usage

**Attacker view** — Service Persistence (T1543.003) chain ရဲ့ ပထမအဆင့်ဖြစ်တယ် — Service Control Manager ကို အရင်ဖွင့်ပြီးမှ service ဖန်တီး/ပြောင်းလို့ ရတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ဒီ API နဲ့ SCM ကို ဖွင့်နိုင်သွားရင် service အသစ် ထည့်တာ၊ ရှိပြီးသား service ရဲ့ binary လမ်းကြောင်း ပြောင်းတာ (T1543.003 / T1574.011 Service Registry Permissions Weakness နဲ့ ဆက်စပ်) တွေ ဆက်လုပ်နိုင်တယ်။ တခြား စက်က SCM ကို remote ဖွင့်ပြီး lateral movement (T1021.002 SMB/Windows Admin Shares နဲ့ တွဲ) လုပ်တာလည်း ရှိတယ်။

**Defender view** — နောက်ဆက်တွဲ 7045 / 4697 (Service Installed) event တွေနဲ့ Security 4624 (remote logon, Type 3) ကို ကြည့်ပါ။ Sysmon 12/13 မှာ Services registry ပြောင်းလဲမှုလည်း ပေါ်တယ်။

Defense — SCM ကို admin ပဲ ဖွင့်နိုင်အောင် ထားပါ၊ firewall မှာ SMB/RPC ကို လိုတဲ့နေရာပဲ ဖွင့်ပါ၊ service ဖန်တီးမှုတိုင်းကို alert လုပ်ပါ။
