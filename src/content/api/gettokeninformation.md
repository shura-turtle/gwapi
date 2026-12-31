---
name: GetTokenInformation
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲက အချက်အလက်တွေကို ဖတ်တာ။ ဘယ် user လဲ (SID), ဘယ် group တွေ
  ပါလဲ, ဘာ privilege တွေရှိလဲ, elevation ရှိလား (admin အနေနဲ့ run နေလား)
  စတာတွေကို ဒီ API နဲ့ မေးရတယ်။
why_use: >-
  "ငါ admin လား", "ငါ့မှာ SeDebugPrivilege ရှိလား", "ဒီ token က ဘယ်သူရဲ့လဲ"
  ဆိုတဲ့ မေးခွန်းတွေရဲ့ အဖြေက ဒီမှာပဲ ရှိတယ်။ Token စစ်ဆေးတဲ့ program တိုင်း သုံးတယ်။
related: [OpenProcessToken, LookupAccountSidW, AdjustTokenPrivileges]
pitfalls:
  - "Buffer အရွယ်ကို ကြိုမသိရဘူး။ ပထမတစ်ခါ NULL/0 နဲ့ ခေါ်ပြီး လိုတဲ့အရွယ်မေး, ပြီးမှ allocate လုပ်ပြီး ထပ်ခေါ်တဲ့ two-call pattern သုံးရတယ်။"
  - "TokenInformationClass နဲ့ buffer struct အမျိုးအစား လွဲရင် အချက်အလက် မှားဖတ်မိတယ်။ TokenUser ဆို TOKEN_USER, TokenPrivileges ဆို TOKEN_PRIVILEGES သုံးရတယ်။"
keywords: [token information, TokenUser, TokenElevation, SID, two-call, GetTokenInformation]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetTokenInformation(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  LPVOID                  TokenInformation,
  DWORD                   TokenInformationLength,
  PDWORD                  ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | `TOKEN_QUERY` access နဲ့ ဖွင့်ထားတဲ့ token ရဲ့ handle |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | ဘာမေးချင်လဲ။ `TokenUser` = user SID, `TokenGroups` = group စာရင်း, `TokenPrivileges` = privilege စာရင်း, `TokenElevation` = admin အနေနဲ့ run နေလား |
| TokenInformation | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အဖြေထည့်ပေးမယ့် buffer။ ပထမအခေါက်မှာ `NULL` ထားလို့ရတယ် |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte) |
| ReturnLength | <span class="sal sal-out">[out]</span> | PDWORD | တကယ်လိုတဲ့ / ရေးလိုက်တဲ့ byte အရေအတွက် ပြန်ရမယ့် variable |

## Values

**[TokenInformationClass Values →](/gwapi/api/gettokeninformation/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`TokenHandle`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: `TOKEN_QUERY` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးလွန်းရင် `FALSE` နဲ့ `ERROR_INSUFFICIENT_BUFFER` (122) ကျပြီး `ReturnLength` မှာ လိုတဲ့အရွယ် ပါလာတယ်။ ဒါကြောင့် two-call pattern: ပထမ `NULL, 0` နဲ့ခေါ်ပြီး အရွယ်ယူ, `malloc` လုပ်, ဒုတိယအခေါက် အစစ်ခေါ်။

## Example

```c
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);

DWORD len = 0;
GetTokenInformation(hToken, TokenUser, NULL, 0, &len);  /* အရွယ်မေး */
TOKEN_USER *user = malloc(len);
if (GetTokenInformation(hToken, TokenUser, user, len, &len)) {
    /* user->User.Sid က ကိုယ့် SID */
}
free(user);
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Token Reconnaissance အတွက် သုံးတယ် — တိုက်ခိုက်သူက token တစ်ခုမှာ ဘယ် user၊ ဘယ် privilege၊ integrity level ဘယ်လောက် ရှိလဲ ဒီ API နဲ့ အရင်စစ်ပြီးမှ ဘယ် token ကို ခိုးမလဲ၊ escalation ရနိုင်မလား ဆုံးဖြတ်တယ် (T1134 Access Token Manipulation၊ T1033 System Owner/User Discovery နဲ့ ဆက်စပ်တယ်)။ Malware တွေက ကိုယ် admin ဖြစ်မဖြစ်၊ sandbox ထဲမှာလား စစ်ဖို့လည်း သုံးကြတယ် (T1497 Virtualization/Sandbox Evasion နဲ့ တွဲမြင်ရတတ်တယ်)။

**Defender view** — ဒီ API တစ်ခုတည်းအတွက် log မရှိဘူး၊ ပုံမှန် program တွေလည်း အများကြီး သုံးတယ်။ တခြား process တွေရဲ့ token တွေကို ဆက်တိုက် စစ်နေတဲ့ process မျိုးကိုတော့ EDR API telemetry နဲ့ Sysmon 10 (ProcessAccess) တွဲကြည့်မှ မြင်ရတယ်။

Defense — ဒီ API ကို ပိတ်ဖို့ မလိုဘူး၊ အရေးကြီးတာက token တွေကိုယ်တိုင် မခိုးနိုင်အောင် admin အကောင့် ကန့်သတ်တာ၊ LSA Protection ဖွင့်တာပါ။
