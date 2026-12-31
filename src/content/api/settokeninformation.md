---
name: SetTokenInformation
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲက အချက်အလက်တစ်ခုကို ပြင်တာ။ ဘာပြင်မလဲဆိုတာ
  TOKEN_INFORMATION_CLASS ဆိုတဲ့ enum နဲ့ ရွေးပေးရတယ် — ဥပမာ
  session ID ပြောင်းတာ, integrity level ပြောင်းတာ။
why_use: >-
  Service က user session ထဲမှာ process ဖွင့်ဖို့ token ရဲ့ session ID
  ပြောင်းတာ, sandbox အတွက် integrity level လျှော့တာတွေမှာ သုံးတယ်။
  GetTokenInformation က ဖတ်တာ, ဒါက ရေးတာ။
related: [GetTokenInformation, DuplicateTokenEx, CreateRestrictedToken]
pitfalls:
  - "Enum တန်ဖိုးအားလုံး ပြင်လို့မရဘူး — အများစုက ဖတ်ဖို့သီးသန့် (GetTokenInformation အတွက်)။ ပြင်လို့ရတာတွေကို အောက်က table မှာ မှတ်ထားတယ်။"
  - "TokenSessionId ပြင်ဖို့ SeTcbPrivilege (SYSTEM) လိုတယ်။ သာမန် admin တောင် မရဘူး။"
  - "Token handle မှာ ပြင်မယ့်အရာပေါ် မူတည်ပြီး TOKEN_ADJUST_DEFAULT / TOKEN_ADJUST_SESSIONID စတဲ့ access လိုတယ်။"
keywords: [set token information, token ပြင်, session id, integrity level, SetTokenInformation]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetTokenInformation(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  LPVOID                  TokenInformation,
  DWORD                   TokenInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပြင်မယ့် token ရဲ့ handle |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | ဘာကို ပြင်မလဲ — အောက်က enum table ထဲက တစ်ခု |
| TokenInformation | <span class="sal sal-in">[in]</span> | LPVOID | တန်ဖိုးအသစ် ထည့်ထားတဲ့ buffer/struct ရဲ့ လိပ်စာ။ ပုံစံက class ပေါ် မူတည်တယ် |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | DWORD | အဲဒီ buffer ရဲ့ အရွယ်အစား (byte) |

## Values

**[TOKEN_INFORMATION_CLASS enum အကုန်, Token handle access, TokenType, TokenElevationType Values →](/gwapi/api/settokeninformation/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ လိုတဲ့အခွင့်က ပြင်မယ့် class ပေါ် မူတည်တယ် (အပေါ် table)။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ။ တန်ဖိုးအသစ် ထည့်ထားတဲ့ buffer ကို ညွှန်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း။ အရွယ်အစား/flag မှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **SID** | Security ID — user/group တစ်ခုချင်းစီရဲ့ မပြောင်းလဲတဲ့ နံပါတ် (ဥပမာ S-1-5-32-544 = Administrators) |
| **Integrity level** | Token ရဲ့ ယုံကြည်မှုအဆင့် (Low < Medium < High < System)။ နိမ့်တဲ့သူက မြင့်တဲ့သူကို ထိလို့မရဘူး |
| **Session ID** | Logon session နံပါတ်။ Service တွေက session 0၊ user desktop က session 1 နဲ့အထက် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` — privilege မရှိတာ (`ERROR_PRIVILEGE_NOT_HELD` 1314), access မလုံလောက်တာ (`ERROR_ACCESS_DENIED` 5), ပြင်လို့မရတဲ့ class ပေးမိတာ (`ERROR_INVALID_PARAMETER` 87) တို့ အများဆုံး။

## Example

```c
/* Token ရဲ့ session ID ကို user session (1) သို့ ပြောင်းတာ — SYSTEM လိုတယ် */
DWORD sessionId = 1;
if (!SetTokenInformation(hToken, TokenSessionId,
                         &sessionId, sizeof(sessionId))) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
```


## Malicious usage

**Attacker view** — Access Token Manipulation (T1134) မှာ token ရဲ့ အချက်အလက် ပြောင်းဖို့ သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက token ရဲ့ session ID ကို ပြောင်းပြီး တခြား session ထဲ ဝင်တာ၊ integrity level ကို မြှင့်ဖို့ ကြိုးပမ်းတာ (T1134.001 နဲ့ ဆက်စပ်)၊ ဒါမှမဟုတ် token ကို တခြား user အဖြစ် process ဖွင့်ဖို့ ပြင်ဆင်တာတွေ လုပ်တယ်။ UAC bypass နည်းလမ်းအချို့မှာလည်း token ပြင်တဲ့ အဆင့် ပါတတ်တယ် (T1548.002 Bypass User Account Control)။

**Defender view** — တိုက်ရိုက် log မရှိဘူး။ အကျိုးဆက်တွေဖြစ်တဲ့ Security 4672 (Special Logon), 4624 နဲ့ Sysmon 1 မှာ integrity level / user မကိုက်တဲ့ process တွေကို ကြည့်ပါ။ EDR API telemetry ကလည်း ဒီ ခေါ်မှုကို မှတ်နိုင်တယ်။

Defense — UAC ကို အမြင့်ဆုံး အဆင့်မှာ ထားပါ၊ admin အကောင့် ကန့်သတ်ပါ၊ SeTcbPrivilege လို အန္တရာယ်ရှိတဲ့ privilege တွေကို SYSTEM မှာပဲ ထားပါ။
