---
name: IsTokenRestricted
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token က restricted token (အခွင့်လျှော့ထားတဲ့ token) ဟုတ်မဟုတ် စစ်တာ။
  CreateRestrictedToken နဲ့ လုပ်ထားတဲ့ token တွေမှာ TRUE ပြန်တယ်။
why_use: >-
  Sandbox / လျှော့ထားတဲ့ အခွင့်နဲ့ run နေလား သိချင်တဲ့အခါ သုံးတယ်။
  ဥပမာ program က ကိုယ့် token ကို စစ်ပြီး အခွင့်လျှော့ထားရင်
  လုပ်ဆောင်ချက် တချို့ ပိတ်ထားတာမျိုး။
related: [CreateRestrictedToken, CheckTokenMembership, GetTokenInformation]
pitfalls:
  - "Return FALSE က 'restricted မဟုတ်ဘူး' လည်း ဖြစ်နိုင်တယ်၊ 'ကျရှုံးတယ်' လည်း ဖြစ်နိုင်တယ်။ ခွဲသိချင်ရင် ခေါ်ခင် SetLastError(0) လုပ်ပြီး ပြီးရင် GetLastError() စစ် — 0 ဆိုရင် တကယ် မဟုတ်တာ။"
  - "Token handle မှာ TOKEN_QUERY access ပါရမယ်။"
keywords: [restricted token စစ်, sandbox, IsTokenRestricted]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsTokenRestricted(
  HANDLE TokenHandle
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| TokenHandle | HANDLE | စစ်မယ့် token ရဲ့ လက်မှတ်နံပါတ် (handle)။ `TOKEN_QUERY` access လိုတယ် |

## တန်ဖိုးများ

Flag တန်ဖိုး မရှိဘူး။ သိထားရမှာက restricted token ဆိုတာ ဘာလဲ ဆိုတာပဲ။

### Restricted token ရဲ့ လက္ခဏာများ

| လက္ခဏာ | အဓိပ္ပာယ် |
|---|---|
| Restricted SID စာရင်း ပါတယ် | Access စစ်တဲ့အခါ ပုံမှန် SID စာရင်းရော restricted စာရင်းပါ နှစ်ခုလုံး ခွင့်ပြုမှ ရတယ် — ဒါကြောင့် အခွင့်ပိုနည်းတယ် |
| Group တချို့ deny-only | အဲဒီ group တွေက ခွင့်ပြုဖို့ မသုံးရတော့ဘူး |
| Privilege တချို့ ဖြုတ်ထားတယ် | ဥပမာ SeDebugPrivilege မပါတော့ဘူး |

### Token handle မှာ လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ Token ကိုယ်တိုင်မဟုတ်။ ရတဲ့နေရာ: OpenProcessToken / OpenThreadToken။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ ဒီ API မှာ return ကိုယ်တိုင်က အဖြေ — `TRUE` = restricted ဟုတ်တယ် |
| **Restricted token** | မူလ token ကနေ အခွင့်လျှော့ပြီး ပွားထားတဲ့ token။ Sandbox တွေမှာ သုံးတယ် |
| **SID** | User/group တစ်ခုချင်းစီရဲ့ မပြောင်းလဲတဲ့ နံပါတ် |

## Return value

Restricted ဖြစ်ရင် `TRUE`၊ မဟုတ်ရင် `FALSE`။ ကျရှုံးရင်လည်း `FALSE` ပဲ ပြန်လို့ သေချာခွဲချင်ရင် `SetLastError(0)` အရင်လုပ်ပြီး `GetLastError()` စစ်ရတယ်။

## Example

```c
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);

SetLastError(0);
BOOL restricted = IsTokenRestricted(hToken);
if (!restricted && GetLastError() != 0) {
    printf("fail: %lu\n", GetLastError());
} else {
    printf(restricted ? "restricted token\n" : "ပုံမှန် token\n");
}
CloseHandle(hToken);
```
