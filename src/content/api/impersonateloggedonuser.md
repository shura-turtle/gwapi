---
name: ImpersonateLoggedOnUser
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် thread ကို တခြား user အဖြစ် ဟန်ဆောင်ခိုင်းတာ (impersonation)။
  Token တစ်ခုပေးလိုက်ရင် အဲဒီ thread က နောက်ပိုင်းလုပ်သမျှ file ဖွင့်တာ,
  network သွားတာတွေကို အဲဒီ user ရဲ့ အခွင့်နဲ့ လုပ်တယ်။ Process တစ်ခုလုံး
  မပြောင်းဘူး — thread တစ်ခုတည်းပဲ။
why_use: >-
  Server က client ရဲ့ အခွင့်နဲ့ပဲ file ဖတ်ချင်တဲ့အခါ, service က logon လုပ်ထားတဲ့
  user အဖြစ် အလုပ်လုပ်ချင်တဲ့အခါ သုံးတယ်။ ပြီးရင် RevertToSelf နဲ့ ပြန်ဖြုတ်ရတယ်။
related: [RevertToSelf, LogonUserW, DuplicateTokenEx, OpenThreadToken]
pitfalls:
  - "Impersonate လုပ်ပြီးရင် RevertToSelf ခေါ်ဖို့ မမေ့နဲ့။ မဖြုတ်ရင် thread က တခြား user အဖြစ် ဆက်ရှိနေပြီး နောက်အလုပ်တွေ အခွင့်မှားနဲ့ run မယ်။"
  - "Primary token ကို တိုက်ရိုက်ပေးလို့ ရပေမဲ့ အတွင်းမှာ impersonation token အဖြစ် duplicate လုပ်တယ်။ Impersonation level နိမ့်လွန်းတဲ့ token (SecurityAnonymous/Identification) ဆိုရင် file/network access မှာ ကျမယ်။"
keywords: [impersonation, impersonate, token, RevertToSelf]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ImpersonateLoggedOnUser(
  HANDLE hToken
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hToken | HANDLE | ဟန်ဆောင်ချင်တဲ့ user ရဲ့ token။ `LogonUserW` က ရတဲ့ primary token ဖြစ်ဖြစ်, impersonation token ဖြစ်ဖြစ် ရတယ်။ `TOKEN_QUERY` နဲ့ `TOKEN_DUPLICATE` access လိုတယ် |

## တန်ဖိုးများ

**[လိုတဲ့ access / အဆင့် တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/impersonateloggedonuser/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hToken`** — token ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: `TOKEN_QUERY`, `TOKEN_DUPLICATE` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`, ကျရင် `FALSE`။ Token access မလုံလောက်ရင် `ERROR_ACCESS_DENIED` (5) ကျတတ်တယ်။

## Example

```c
HANDLE hToken;
if (LogonUserW(L"alice", L".", L"password",
               LOGON32_LOGON_INTERACTIVE, LOGON32_PROVIDER_DEFAULT,
               &hToken)) {
    if (ImpersonateLoggedOnUser(hToken)) {
        /* ဒီနေရာမှာ alice အဖြစ် အလုပ်လုပ် */
        RevertToSelf();  /* မဖြစ်မနေ ပြန်ဖြုတ် */
    }
    CloseHandle(hToken);
}
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Token Impersonation (T1134.001) ကို တိုက်ရိုက် လုပ်ပေးတဲ့ API ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ရထားတဲ့ တခြား user ရဲ့ token ကို ဒီ API နဲ့ ဝတ်ဆင်လိုက်ရင် သူ့ thread က အဲဒီ user အဖြစ် လုပ်ဆောင်နိုင်သွားတယ် — ဖိုင်ဝင်ကြည့်တာ၊ network share ဝင်တာတွေမှာ အဲဒီ user ရဲ့ အခွင့်အရေး ရသွားတယ်။ Web server / service တွေမှာ SeImpersonatePrivilege အလွဲသုံးတဲ့ privilege escalation (ဥပမာ "Potato" မိသားစု နည်းလမ်းတွေ) ရဲ့ နောက်ဆုံးအဆင့်မှာ ဒီ API ပါတတ်တယ်။

စစ်ဆေးရန် — Security 4624 / 4672 နဲ့ Sysmon 1 (ProcessCreate) မှာ service process ကနေ မမျှော်လင့်တဲ့ user အဖြစ် process ထွက်လာတာကို ကြည့်ပါ။ EDR တွေက impersonation ခေါ်မှုတွေကို API telemetry နဲ့ ဖမ်းနိုင်တယ်။

ကာကွယ်ရန် — service တွေကို အခွင့်အရေးအနည်းဆုံး အကောင့်နဲ့ run ပါ၊ SeImpersonatePrivilege ကို မလိုတဲ့ အကောင့်တွေဆီက ဖယ်ပါ၊ web app တွေကို patch အမြဲ တင်ထားပါ။
