---
name: CreateProcessWithTokenW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows Vista+
summary: >-
  လက်ထဲမှာရှိတဲ့ token ကိုသုံးပြီး အဲဒီ token ပိုင်ရှင် user အဖြစ်
  process စတာ။ CreateProcessAsUserW နဲ့ ဆင်ပေမယ့် ဒါက Secondary Logon
  service ကနေသွားပြီး profile load လုပ်ပေးတဲ့ option ပါတယ်။
why_use: >-
  Admin tool / service က တခြား user ရဲ့ token ရထားပြီးသားအခါ
  အဲဒီအဖြစ်နဲ့ program ဖွင့်ဖို့ သုံးတယ်။ Password မလိုဘူး။
related: [CreateProcessWithLogonW, CreateProcessAsUserW, DuplicateTokenEx]
pitfalls:
  - "Token က primary token ဖြစ်ရမယ်။ Impersonation token ပဲရှိရင် DuplicateTokenEx နဲ့ အရင် primary အဖြစ် ပြောင်းရတယ်။"
  - "ခေါ်တဲ့သူမှာ SeImpersonatePrivilege လိုတယ် (admin နဲ့ SYSTEM မှာ ပုံမှန်ရှိတယ်)။ မရှိရင် ERROR_PRIVILEGE_NOT_HELD (1314) ကျတယ်။"
  - "Token handle မှာ TOKEN_QUERY, TOKEN_DUPLICATE, TOKEN_ASSIGN_PRIMARY access ပါရမယ်။"
  - "lpCommandLine က ပြင်ရေးလို့ရတဲ့ buffer ဖြစ်ရမယ်။"
keywords: [create process with token, primary token, SeImpersonate, token နဲ့ process စ, CreateProcessWithToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessWithTokenW(
  HANDLE                hToken,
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
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Process စမယ့် user ရဲ့ <b>primary</b> token handle။ `TOKEN_QUERY \| TOKEN_DUPLICATE \| TOKEN_ASSIGN_PRIMARY` access လိုတယ် |
| dwLogonFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOGON_WITH_PROFILE` / `LOGON_NETCREDENTIALS_ONLY` — အောက်က table ကြည့်။ မလိုရင် 0 |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE လမ်းကြောင်း။ `NULL` ထားပြီး command line ထဲ ထည့်လို့ရတယ် |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command line စာသား။ ပြင်ရေးလို့ရတဲ့ buffer ဖြစ်ရမယ် |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_NEW_CONSOLE`, `CREATE_UNICODE_ENVIRONMENT` စသည် — အောက်က table ကြည့် |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block။ `NULL` ဆိုရင် token ပိုင်ရှင်ရဲ့ environment ရမယ် |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | စမယ့် folder။ `NULL` ဆိုရင် လက်ရှိ folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window/desktop အချက်အလက်။ `cb` ကို အရင် ဖြည့်ရတယ် |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | process/thread handle နဲ့ PID ပြန်ရမယ့် struct |

## Values

**[dwLogonFlags (LOGON_*), dwCreationFlags (CREATE_*), hToken မှာ လိုတဲ့ access Values →](/gwapi/api/createprocesswithtokenw/values/)**

## Terms

### Handle အသေးစိတ်

- **`hToken`** — token ရဲ့ handle။ ရတဲ့နေရာ: LogonUserW, OpenProcessToken ပြီးရင် DuplicateTokenEx နဲ့ primary ပြောင်းတာ။ လိုတဲ့အခွင့် အပေါ်က table မှာ ကြည့်။
- **Primary token** — process တစ်ခုရဲ့ ကိုယ်ပိုင် အထောက်အထား။ **Impersonation token** — thread က ခဏယူဝတ်ထားတဲ့ တခြားသူရဲ့ အထောက်အထား။ ဒီ API က primary ပဲ လက်ခံတယ်။
- သုံးပြီးရင် `pi.hProcess` / `pi.hThread` ကို CloseHandle လုပ်ရတယ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` / `LPWSTR` | Unicode စာသား လိပ်စာ။ C ပါရင် ဖတ်ပဲဖတ်တယ်၊ မပါရင် ပြင်ရေးလို့ရတဲ့ buffer |
| `DWORD` | 32-bit အပေါင်းကိန်း။ Flag တွေမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **SeImpersonatePrivilege** | တခြား user အဖြစ် ဟန်ဆောင်ခွင့်။ Admin/SYSTEM မှာ ပုံမှန်ပါတယ်၊ သာမန် user မှာ မရှိဘူး |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`။ အများဆုံးကျတဲ့ အကြောင်း — SeImpersonatePrivilege မရှိတာ (`ERROR_PRIVILEGE_NOT_HELD` 1314), token က primary မဟုတ်တာ / access မလုံလောက်တာ (`ERROR_ACCESS_DENIED` 5)။

## Example

```c
/* hPrimary = DuplicateTokenEx နဲ့ ပြောင်းထားတဲ့ primary token */
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";

if (!CreateProcessWithTokenW(hPrimary, LOGON_WITH_PROFILE, NULL, cmd,
                             CREATE_NEW_CONSOLE, NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Token တစ်ခုပေးပြီး အဲဒီ token ရဲ့ user အဖြစ် process ဖွင့်တာ — ခိုးထားတဲ့ / duplicate လုပ်ထားတဲ့ token နဲ့ တခြားသူ အယောင်ဆောင်ပြီး run ဖို့ သုံးကြတယ် (T1134.001 Token Impersonation/Theft)။ Credential မသိဘဲ logged-on user ရဲ့ session ထဲ ဝင်တဲ့ နည်းလမ်းပဲ။

**Defender view** — Sysmon 1 မှာ parent နဲ့ child ရဲ့ user မတူတာ၊ service မဟုတ်တဲ့ process က တခြား user အဖြစ် child မွေးတာက သံသယဖြစ်စရာ။ အရင်အဆင့် token duplication ကို EDR / ETW က မြင်နိုင်ပြီး Security log ရဲ့ logon event တွေနဲ့ တွဲစစ်ရတယ်။

Defense — user ပြောင်းသွားတဲ့ process creation (Sysmon 1) ကို monitor လုပ်ပြီး token duplication telemetry ကို EDR မှာ ဖွင့်ထားပါ။
