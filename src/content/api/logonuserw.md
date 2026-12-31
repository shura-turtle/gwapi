---
name: LogonUserW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Username + password နဲ့ Windows ကို logon လုပ်ပြီး အဲဒီ user ရဲ့
  <b>primary token</b> ကို ယူတာ။ Password မှန်မမှန် စစ်တာလည်း ဒါပဲ,
  တခြား user အဖြစ် process စဖို့ / impersonate လုပ်ဖို့ token ယူတာလည်း ဒါပဲ။
why_use: >-
  Service က သတ်မှတ်ထားတဲ့ account နဲ့ အလုပ်လုပ်ချင်တာ, program က
  password မှန်မမှန် စစ်ချင်တာ, တခြား user အဖြစ် program run ချင်တာတွေမှာ သုံးတယ်။
related: [ImpersonateLoggedOnUser, CreateProcessAsUserW, DuplicateTokenEx]
pitfalls:
  - "Logon type ရွေးမှားရင် token ရပေမဲ့ လိုသလို သုံးမရဘူး။ ဥပမာ LOGON32_LOGON_NETWORK token က impersonate လုပ်လို့ရပေမဲ့ အဲဒီ user အဖြစ် network resource တွေ ထပ်သွားလို့ မရဘူး (credential မပါလို့)။"
  - "Local account ဆိုရင် domain ကို '.' ဒါမှမဟုတ် စက်နာမည် ထားရတယ်။ Domain account ဆိုရင် domain နာမည် အမှန်ထည့်ရတယ်။"
  - "Password ကို memory ထဲမှာ ကြာကြာမထားနဲ့ — သုံးပြီးရင် SecureZeroMemory နဲ့ ဖျက်သင့်တယ်။"
keywords: [logon, LogonUser, password, primary token, LOGON32]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LogonUserW(
  LPCWSTR lpszUsername,
  LPCWSTR lpszDomain,
  LPCWSTR lpszPassword,
  DWORD   dwLogonType,
  DWORD   dwLogonProvider,
  PHANDLE phToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszUsername | <span class="sal sal-in">[in]</span> | LPCWSTR | User နာမည်။ UPN ပုံစံ (`alice@example.com`) ဆိုရင် domain ကို `NULL` ထားရတယ် |
| lpszDomain | <span class="sal sal-in">[in]</span> | LPCWSTR | Domain နာမည်။ Local account ဆိုရင် `L"."` |
| lpszPassword | <span class="sal sal-in">[in]</span> | LPCWSTR | Password စာသား |
| dwLogonType | <span class="sal sal-in">[in]</span> | DWORD | Logon အမျိုးအစား — အောက်မှာကြည့် |
| dwLogonProvider | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `LOGON32_PROVIDER_DEFAULT` |
| phToken | <span class="sal sal-out">[out]</span> | PHANDLE | Primary token ရဲ့ handle ပြန်ရမယ့် variable |

Logon type အဓိကတွေ:

| Type | အဓိပ္ပာယ် |
|---|---|
| `LOGON32_LOGON_INTERACTIVE` | လူကိုယ်တိုင် ထိုင်သုံးသလို logon။ Desktop ပေါ်မှာ program စဖို့ သင့်တော်တယ်, ဒါပေမဲ့ credential cache လုပ်လို့ နှေးတယ် |
| `LOGON32_LOGON_NETWORK` | Network ကနေ ဝင်လာသလို။ မြန်တယ်, password စစ်ဖို့ အကောင်းဆုံး။ ဒါပေမဲ့ token မှာ credential မပါလို့ တခြား network resource ဆက်သွားလို့မရ |
| `LOGON32_LOGON_BATCH` | Scheduled task လို နောက်ကွယ်မှာ run ဖို့။ Interactive desktop မလို |
| `LOGON32_LOGON_SERVICE` | Service account အဖြစ် run ဖို့ |

## Values

**[dwLogonType, dwLogonProvider Values →](/gwapi/api/logonuserw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`phToken`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: TOKEN_QUERY / TOKEN_DUPLICATE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ token handle ရတယ် (သုံးပြီးရင် `CloseHandle`)။ Password မှားရင် `ERROR_LOGON_FAILURE` (1326), account lock ဖြစ်နေရင် `ERROR_ACCOUNT_LOCKED_OUT` (1909) ကျတယ်။

## Example

```c
HANDLE hToken;
if (!LogonUserW(L"alice", L".", L"password",
                LOGON32_LOGON_INTERACTIVE,
                LOGON32_PROVIDER_DEFAULT, &hToken)) {
    printf("logon fail: %lu\n", GetLastError());
    return 1;
}
/* hToken က primary token — ImpersonateLoggedOnUser
   ဒါမှမဟုတ် CreateProcessAsUserW နဲ့ ဆက်သုံးလို့ရတယ် */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Credential Access / Valid Accounts (T1078) နဲ့ ဆက်စပ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ခိုးယူထားတဲ့ username/password ကို ဒီ API နဲ့ စမ်းသပ်ပြီး token ရယူကာ အဲဒီ user အဖြစ် ဟန်ဆောင်လုပ်ဆောင်တယ်။ Password spraying / brute force (T1110) လုပ်တဲ့ tool တွေကလည်း credential မှန်မမှန် စစ်ဖို့ ဒီ API ကို သုံးကြတယ်။

**Defender view** — Security Event ID 4624 (Logon အောင်မြင်) နဲ့ 4625 (Logon ကျရှုံး) ကို ကြည့်ပါ — အချိန်တိုအတွင်း 4625 အများကြီး ဆက်ပေါ်ရင် brute force ဖြစ်နိုင်တယ်။ Logon Type 2/8/9 နဲ့ ပုံမှန်မဟုတ်တဲ့ အချိန်မှာ ဝင်တာတွေလည်း သံသယပါ။ 4672 (Special Logon) တွဲပေါ်ရင် admin အကောင့် ဖြစ်နေတယ်။

Defense — password ကို ခက်ခက်ခဲခဲ ထားပြီး MFA ဖွင့်ပါ၊ account lockout policy သတ်မှတ်ပါ၊ 4625 အများကြီး ပေါ်ရင် alert လုပ်ပါ။
