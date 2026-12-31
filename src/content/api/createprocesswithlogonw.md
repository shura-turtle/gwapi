---
name: CreateProcessWithLogonW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  user နာမည်နဲ့ password ပေးပြီး အဲဒီ user အဖြစ် process စတာ။
  Windows ရဲ့ "Run as different user" နောက်ကွယ်မှာ သုံးတဲ့ API။
  Token ကြိုယူစရာ မလိုဘူး — password ရှိရင် ရပြီ။
why_use: >-
  Admin account နဲ့ tool တစ်ခု run ချင်တာ, တခြား user အဖြစ် program
  စမ်းချင်တာတွေမှာ သုံးတယ်။ Token မရှိဘဲ password ပဲ ရှိတဲ့အခြေအနေအတွက်။
related: [CreateProcessWithTokenW, CreateProcessAsUserW, LogonUserW]
pitfalls:
  - "Secondary Logon service (seclogon) run နေမှ အလုပ်လုပ်တယ်။ Service ပိတ်ထားရင် ကျတယ်။"
  - "lpCommandLine က ပြင်ရေးလို့ရတဲ့ buffer ဖြစ်ရမယ် (const စာသား တိုက်ရိုက်မပေးရ)။"
  - "Password ကို code ထဲမှာ အသေရေးမထားနဲ့။ သုံးပြီးရင် SecureZeroMemory နဲ့ ရှင်းပစ်။"
  - "LOGON_NETCREDENTIALS_ONLY သုံးရင် process က ကိုယ့်အဖြစ်နဲ့ run တယ် — network ပေါ်က file/share ဝင်တဲ့အခါမှ ပေးထားတဲ့ account သုံးတယ်။ runas /netonly နဲ့ အတူတူပဲ။"
keywords: [run as, logon, password, တခြား user အဖြစ် run, CreateProcessWithLogon]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessWithLogonW(
  LPCWSTR               lpUsername,
  LPCWSTR               lpDomain,
  LPCWSTR               lpPassword,
  DWORD                 dwLogonFlags,
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
  DWORD                 dwCreationFlags,
  LPVOID                lpEnvironment,
  LPCWSTR               lpCurrentDirectory,
  LPSTARTUPINFOW        lpStartupInfo,
  LPPROCESS_INFORMATION lpProcessInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUsername | <span class="sal sal-in">[in]</span> | LPCWSTR | ဘယ် user အဖြစ် run မလဲ — user နာမည်။ UPN ပုံစံ `user@domain` လည်း ရတယ် (အဲဒါဆို lpDomain `NULL` ထား) |
| lpDomain | <span class="sal sal-in">[in]</span> | LPCWSTR | Domain နာမည်။ Local account ဆိုရင် `.` (အစက်) ဒါမှမဟုတ် စက်နာမည် |
| lpPassword | <span class="sal sal-in">[in]</span> | LPCWSTR | အဲဒီ user ရဲ့ password (စာသားအတိုင်း) |
| dwLogonFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOGON_WITH_PROFILE` / `LOGON_NETCREDENTIALS_ONLY` — အောက်က table ကြည့်။ မလိုရင် 0 |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE လမ်းကြောင်း။ `NULL` ထားပြီး command line ထဲ ထည့်လို့ရတယ် |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command line စာသား။ ပြင်ရေးလို့ရတဲ့ buffer ဖြစ်ရမယ် |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_NEW_CONSOLE`, `CREATE_UNICODE_ENVIRONMENT` စသည် — အောက်က table ကြည့် |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block။ `NULL` ဆိုရင် အဲဒီ user ရဲ့ environment ကို Windows က ဆောက်ပေးတယ် |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | စမယ့် folder။ `NULL` ဆိုရင် လက်ရှိ folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window အချက်အလက်။ `cb` ကို အရင် ဖြည့်ရတယ် |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | process/thread handle နဲ့ PID ပြန်ရမယ့် struct |

## Values

**[dwLogonFlags (LOGON_*), dwCreationFlags (CREATE_*) Values →](/gwapi/api/createprocesswithlogonw/values/)**

## Terms

### Handle အသေးစိတ်

- **ပြန်ရတဲ့ handle တွေ** — `pi.hProcess` နဲ့ `pi.hThread` က handleတွေ။ သုံးပြီးရင် `CloseHandle` နှစ်ခုလုံး ပိတ်ရတယ်။ မပိတ်ရင် child ပြီးသွားတောင် process object က ကျန်နေတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — process လက်မှတ်ကို token နေရာမှာ ပေးရင် error ကျတယ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် |
| `LPWSTR` | ပြင်ရေးလို့ရတဲ့ Unicode စာသား buffer ရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း။ Flag တွေမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Secondary Logon service** | တခြား user အဖြစ် process စပေးတဲ့ Windows service (seclogon)။ ဒီ API က သူ့ကို လှမ်းခေါ်တာ — ဒါကြောင့် ခေါ်တဲ့သူမှာ အထူး privilege မလိုဘူး၊ service က impersonate လုပ်ပေးတယ် |
| **Profile** | User တစ်ယောက်ရဲ့ registry (HKCU) နဲ့ folder တွေ။ Load မလုပ်ရင် program က HKCU ဖတ်မရဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`။ အများဆုံးကျတဲ့ အကြောင်း — password မှားတာ (`ERROR_LOGON_FAILURE` 1326), user မရှိတာ, seclogon service ပိတ်ထားတာ။

## Example

```c
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\cmd.exe";

if (!CreateProcessWithLogonW(L"admin", L".", L"password",
                             LOGON_WITH_PROFILE, NULL, cmd,
                             CREATE_NEW_CONSOLE, NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Username/password ပေးပြီး တခြား user အဖြစ် process ဖွင့်တာ — ခိုးထားတဲ့ credential နဲ့ lateral movement / privilege escalation လုပ်ရာမှာ သုံးကြတယ် (T1078 Valid Accounts နဲ့ ဆက်စပ်)။ Runas လို legit tool တွေလည်း ဒီ API ကို သုံးတယ်။

**Defender view** — Security Event 4624 (logon) မှာ LogonType 2 / secondary logon ပေါ်လာတာ၊ Sysmon 1 မှာ parent-child user မတူတာက signal ပဲ။ အချိန်တိုအတွင်း logon ကျရှုံးမှုတွေ (4625) များပြီးမှ အောင်မြင်တာမျိုးက credential guessing လက္ခဏာပဲ။

Defense — secondary logon (4624) နဲ့ user-mismatch process creation ကို alert ထားပြီး admin credential တွေကို tier ခွဲသုံးပါ။
