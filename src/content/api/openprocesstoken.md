---
name: OpenProcessToken
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုရဲ့ <b>access token</b> ကို ဖွင့်ယူတာ။ Token ဆိုတာ process က
  ဘယ်သူလဲ (user SID), ဘယ် group တွေထဲပါလဲ, ဘာ privilege တွေရှိလဲဆိုတဲ့
  "မှတ်ပုံတင်ကတ်" လိုဟာ။ Windows က file ဖွင့်တိုင်း, အခွင့်စစ်တိုင်း ဒီကတ်ကိုပဲ ကြည့်တယ်။
why_use: >-
  ကိုယ့် privilege ကို enable လုပ်ချင် (ဥပမာ SeDebugPrivilege), ကိုယ်က admin လား
  စစ်ချင်, token ကို duplicate လုပ်ချင်ရင် အရင်ဆုံး ဒီ API နဲ့ token handle ယူရတယ်။
  Privilege-enable chain ရဲ့ ပထမအဆင့်ပဲ။
related: [OpenThreadToken, GetTokenInformation, AdjustTokenPrivileges, DuplicateTokenEx]
pitfalls:
  - "Token handle ကို သုံးပြီးရင် CloseHandle လုပ်ရတယ်။ Process handle နဲ့ မရောနဲ့ — သီးခြား handle ပဲ။"
  - "TOKEN_ALL_ACCESS အမြဲတောင်းရင် တခြား user ရဲ့ process မှာ ERROR_ACCESS_DENIED ကျလွယ်တယ်။ လိုတဲ့ access ပဲတောင်းပါ။"
keywords: [token, access token, privilege, OpenProcessToken, token handle, TOKEN_QUERY]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL OpenProcessToken(
  HANDLE  ProcessHandle,
  DWORD   DesiredAccess,
  PHANDLE TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Token ယူချင်တဲ့ process ရဲ့ handle။ ကိုယ့် process ဆိုရင် `GetCurrentProcess()` |
| DesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Token ပေါ်မှာ ဘာလုပ်ခွင့်လိုလဲ။ `TOKEN_QUERY` = အချက်အလက်ဖတ်ရုံ၊ `TOKEN_ADJUST_PRIVILEGES` = privilege enable/disable လုပ်ဖို့၊ `TOKEN_DUPLICATE` = duplicate လုပ်ဖို့ |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | အောင်မြင်ရင် token ရဲ့ handle ပြန်ထည့်ပေးမယ့် variable ရဲ့ address |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/api/openprocesstoken/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`TokenHandle`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: TOKEN_QUERY / TOKEN_DUPLICATE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |

## Return value

အောင်မြင်ရင် nonzero (`TRUE`), ကျရင် `FALSE` နဲ့ `GetLastError()` စစ်ရတယ်။ အများဆုံးကျတာ — တခြား user / SYSTEM process ရဲ့ token ကို တောင်းပြီး access မရတာ (`ERROR_ACCESS_DENIED` 5)။ ကိုယ့် process token ဆိုရင် ပုံမှန် မကျဘူး။

## Example

```c
HANDLE hToken;
if (!OpenProcessToken(GetCurrentProcess(),
                      TOKEN_QUERY | TOKEN_ADJUST_PRIVILEGES, &hToken)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... AdjustTokenPrivileges(hToken, ...) ... */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Token Theft (T1134.001) ရဲ့ ပထမအဆင့်ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက admin/SYSTEM process တစ်ခုရဲ့ token ကို ဒီ API နဲ့ အရင်ဖွင့်ယူပြီးမှ DuplicateToken နဲ့ ကူးပြီး ဟန်ဆောင်တယ်။ Credential access (T1003) မလုပ်ခင် SeDebugPrivilege ဖွင့်ဖို့ ကိုယ့် token ကို ဖွင့်တဲ့အခါမှာလည်း သုံးတယ်။ ဒါကြောင့် ဒီ API ခေါ်မှုက token ခိုးတဲ့ chain ရဲ့ အစဖြစ်တတ်တယ်။

**Defender view** — Sysmon Event ID 10 (ProcessAccess) မှာ တခြား process (အထူးသဖြင့် LSASS, winlogon, services.exe) ကို ဖွင့်တဲ့ process တွေကို ကြည့်ပါ။ Security 4673/4674 (privileged object access) လည်း အထောက်အကူ ဖြစ်တယ်။

Defense — LSA Protection (RunAsPPL) ဖွင့်ပါ၊ admin process တွေကို ကာကွယ်ထားပါ၊ ပုံမှန် user တွေကို SeDebugPrivilege မပေးပါနဲ့။
