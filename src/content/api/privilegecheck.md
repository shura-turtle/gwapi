---
name: PrivilegeCheck
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲမှာ လိုအပ်တဲ့ privilege တွေ ပါပြီး ဖွင့်ထားလား စစ်တာ။
  Privilege စာရင်းတစ်ခုပေးပြီး "အကုန်ရှိလား / တစ်ခုခုရှိလား" ဆိုတာ
  ရွေးစစ်လို့ရတယ်။
why_use: >-
  Server/service က client ရဲ့ token ကို စစ်ပြီး အထူးလုပ်ဆောင်ချက်
  ခွင့်ပြုမလား ဆုံးဖြတ်တဲ့အခါ သုံးတယ်။ ဥပမာ SeShutdownPrivilege
  ရှိမှ စက်ပိတ်ခွင့်ပေးတာမျိုး။
related: [LookupPrivilegeValueW, AdjustTokenPrivileges, CheckTokenMembership]
pitfalls:
  - "ClientToken က impersonation token ဖြစ်ရမယ်, TOKEN_QUERY access လိုတယ်။ Primary token ပေးရင် ကျတတ်တယ် — DuplicateToken နဲ့ အရင် ပွားထား။"
  - "Privilege ပါပေမယ့် ပိတ်ထားရင် (disabled) မရှိဘူးလို့ သတ်မှတ်တယ်။ လိုရင် AdjustTokenPrivileges နဲ့ အရင် ဖွင့်ရတယ်။"
  - "စစ်ပြီးရင် PRIVILEGE_SET ထဲက Attributes မှာ SE_PRIVILEGE_USED_FOR_ACCESS အမှတ် ဝင်သွားတဲ့ privilege တွေက တကယ်သုံးလိုက်တာတွေ — audit အတွက် အသုံးဝင်တယ်။"
keywords: [privilege check, privilege စစ်, PRIVILEGE_SET, PrivilegeCheck]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PrivilegeCheck(
  HANDLE         ClientToken,
  PPRIVILEGE_SET RequiredPrivileges,
  LPBOOL         pfResult
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ClientToken | <span class="sal sal-in">[in]</span> | HANDLE | စစ်မယ့် client token ရဲ့ handle။ impersonation token + `TOKEN_QUERY` access လိုတယ် |
| RequiredPrivileges | <span class="sal sal-inout">[in, out]</span> | PPRIVILEGE_SET | လိုအပ်တဲ့ privilege စာရင်း struct — အောက်မှာ ပုံစံကြည့် |
| pfResult | <span class="sal sal-out">[out]</span> | LPBOOL | [out] အဖြေ ပြန်ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ — `TRUE` = လိုတာ ရှိတယ် |

## Values

**[PRIVILEGE_SET struct ပုံစံ, Control, Attributes, Token handle မှာ လိုတဲ့ access Values →](/gwapi/api/privilegecheck/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ ဒီနေရာမှာ client ရဲ့ impersonation token။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PPRIVILEGE_SET` | PRIVILEGE_SET struct ရဲ့ လိပ်စာ |
| `LPBOOL` | BOOL variable ရဲ့ လိပ်စာ။ အဖြေကို ဒီနေရာမှာ ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ Return `TRUE` = စစ်ဆေးမှု အောင်မြင် (အဖြေက pfResult ထဲမှာ) |
| **Privilege** | အထူးလုပ်ခွင့် (SeDebugPrivilege စသည်)။ Token ထဲပါပေမယ့် ပိတ်ထားရင် သုံးမရဘူး |
| **LUID** | Privilege တစ်ခုချင်းစီရဲ့ 64-bit နံပါတ်။ LookupPrivilegeValueW နဲ့ နာမည်ကနေ ပြောင်းယူရတယ် |
| **Impersonation token** | Thread က ခဏယူဝတ်တဲ့ တခြားသူရဲ့ အထောက်အထား |

## Return value

စစ်ဆေးမှု အောင်မြင်ရင် `TRUE`၊ အဖြေအမှန်က `pfResult` ထဲမှာ။ ကျရင် `FALSE` — အများဆုံးက token က impersonation မဟုတ်တာ / `TOKEN_QUERY` access မပါတာ။

## Example

```c
/* လက်ရှိ thread token မှာ SeShutdownPrivilege ဖွင့်ထားလား စစ်တာ */
HANDLE hToken;
OpenThreadToken(GetCurrentThread(), TOKEN_QUERY, TRUE, &hToken);

PRIVILEGE_SET ps;
ps.PrivilegeCount = 1;
ps.Control = PRIVILEGE_SET_ALL_NECESSARY;
LookupPrivilegeValueW(NULL, L"SeShutdownPrivilege",
                      &ps.Privilege[0].Luid);
ps.Privilege[0].Attributes = 0;

BOOL ok = FALSE;
if (!PrivilegeCheck(hToken, &ps, &ok)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf(ok ? "privilege ရှိတယ်\n" : "မရှိဘူး/ပိတ်ထားတယ်\n");
CloseHandle(hToken);
```
