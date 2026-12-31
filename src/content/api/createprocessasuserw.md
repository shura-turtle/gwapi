---
name: CreateProcessAsUserW
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  တခြား user ရဲ့ token ကိုသုံးပြီး အဲဒီ user အဖြစ် process အသစ် စတာ။
  CreateProcessW က ကိုယ့်အဖြစ်နဲ့ပဲ စတယ် — ဒါက token ပိုင်ရှင်အဖြစ်နဲ့ စတယ်။
  Service တွေက logon လုပ်ထားတဲ့ user ရဲ့ desktop ပေါ်မှာ program
  ဖွင့်ပေးချင်ရင် ဒါ သုံးရတယ်။
why_use: >-
  SYSTEM service ကနေ user session ထဲမှာ UI program ဖွင့်တာ, admin tool က
  တခြား account နဲ့ program run တာ စတာတွေမှာ သုံးတယ်။
related: [DuplicateTokenEx, LogonUserW, ImpersonateLoggedOnUser]
pitfalls:
  - "Token က primary token ဖြစ်ရမယ်။ Impersonation token ပဲရှိရင် DuplicateTokenEx နဲ့ အရင် ပြောင်းရတယ်။"
  - "ခေါ်တဲ့သူမှာ SeAssignPrimaryTokenPrivilege နဲ့ SeIncreaseQuotaPrivilege လိုတယ် (SYSTEM မှာ ပုံမှန်ရှိတယ်)။ မရှိရင် ERROR_PRIVILEGE_NOT_HELD (1314) ကျတယ်။"
  - "Session/desktop ကိစ္စ — service က session 0 မှာ run တယ်။ User မြင်ရတဲ့ desktop ပေါ်မှာ ပေါ်ချင်ရင် token ရဲ့ session ID မှန်ရမယ်, STARTUPINFO ရဲ့ lpDesktop ကို 'winsta0\\default' ထားရတတ်တယ်။ Environment block ကိုလည်း CreateEnvironmentBlock နဲ့ user အတွက် သီးခြားဆောက်ပေးသင့်တယ်။"
keywords: [create process as user, primary token, session, desktop, CreateProcessAsUser]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessAsUserW(
  HANDLE                hToken,
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
  LPSECURITY_ATTRIBUTES lpProcessAttributes,
  LPSECURITY_ATTRIBUTES lpThreadAttributes,
  BOOL                  bInheritHandles,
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
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Process စမယ့် user ရဲ့ <b>primary</b> token။ `TOKEN_QUERY`, `TOKEN_DUPLICATE`, `TOKEN_ASSIGN_PRIMARY` access လိုတယ် |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE လမ်းကြောင်း။ `NULL` ထားပြီး command line ထဲမှာ ထည့်လို့လည်းရတယ် |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command line စာသား။ ပြင်ရေးလို့ရတဲ့ buffer ဖြစ်ရမယ် (const မဟုတ်ရ) |
| lpProcessAttributes / lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| bInheritHandles | <span class="sal sal-in">[in]</span> | BOOL | handle တွေ child ကို ဆက်ပေးမလား |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_UNICODE_ENVIRONMENT`, `CREATE_NEW_CONSOLE` စသည် |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block။ User ရဲ့ environment လိုချင်ရင် `CreateEnvironmentBlock` နဲ့ ဆောက်, `NULL` ဆိုရင် ခေါ်တဲ့သူရဲ့ environment ရမယ် |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | စမယ့် folder။ `NULL` ဆိုရင် လက်ရှိ folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window/desktop အချက်အလက်။ `cb` ကို အရင် ဖြည့်ရတယ်, လိုရင် `lpDesktop` သတ်မှတ် |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | process/thread ရဲ့ handle နဲ့ PID ပြန်ရမယ့် struct |

## Values

**[dwCreationFlags (CREATE_*), STARTUPINFOW.dwFlags (STARTF_*), STARTUPINFOW.wShowWindow (SW_*) Values →](/gwapi/api/createprocessasuserw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hToken`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: `TOKEN_QUERY`, `TOKEN_DUPLICATE`, `TOKEN_ASSIGN_PRIMARY` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ အများဆုံးကျတဲ့ အကြောင်းတွေ — privilege မရှိတာ (`ERROR_PRIVILEGE_NOT_HELD` 1314), token access မလုံလောက်တာ (`ERROR_ACCESS_DENIED` 5)။ ပြန်ရတဲ့ process/thread handle တွေကို `CloseHandle` လုပ်ရတယ်။

## Example

```c
STARTUPINFOW si = { sizeof(si) };
si.lpDesktop = L"winsta0\\default";
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";

if (!CreateProcessAsUserW(hPrimaryToken, NULL, cmd, NULL, NULL, FALSE,
                          CREATE_UNICODE_ENVIRONMENT, envBlock, NULL,
                          &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — တခြား user ရဲ့ token နဲ့ process ဖွင့်ပေးတာကြောင့် token theft / impersonation chain ရဲ့ နောက်ဆုံးအဆင့် ဖြစ်တတ်တယ် — ခိုးထားတဲ့ token နဲ့ system / admin အဖြစ် process ဖွင့်ပြီး privilege escalation လုပ်တာ (T1134 Access Token Manipulation)။ Service တွေက legit သုံးပေမယ့် SeAssignPrimaryTokenPrivilege လိုတယ်။

**Defender view** — Sysmon Event 1 မှာ process ရဲ့ user က parent process ရဲ့ user နဲ့ မတူတာ၊ ပုံမှန်မဟုတ်တဲ့ parent ကနေ SYSTEM process ပေါ်လာတာက signal ပဲ။ Security log မှာ token / logon event တွေနဲ့ တွဲကြည့်ရတယ်။

Defense — Sysmon 1 မှာ user mismatch ဖြစ်တဲ့ process creation ကို alert ထားပြီး SeAssignPrimaryTokenPrivilege ရှိတဲ့ account တွေကို ကန့်သတ်ထားပါ။
