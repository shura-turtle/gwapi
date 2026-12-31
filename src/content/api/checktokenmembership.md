---
name: CheckTokenMembership
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲမှာ group SID တစ်ခု ပါပြီး ဖွင့်ထားလား စစ်တာ။
  "ဒီ user က Administrators group ဝင်လား" ဆိုတဲ့ မေးခွန်းအတွက်
  အလွယ်ဆုံး API။
why_use: >-
  Admin လား မဟုတ်လား စစ်တာ, သတ်မှတ် group ဝင်မှပဲ feature ဖွင့်ပေးတာ
  စတာတွေမှာ သုံးတယ်။ IsUserAnAdmin ထက် ပိုတိကျတယ် — ကိုယ်လိုတဲ့
  group ကို ကိုယ်တိုင် ရွေးစစ်လို့ရတယ်။
related: [GetTokenInformation, CreateWellKnownSid, IsTokenRestricted]
pitfalls:
  - "UAC လျှော့ထားတဲ့ admin token မှာ Administrators SID က deny-only ဖြစ်နေလို့ ဒီ API က FALSE ပြန်တယ်။ ဒါ bug မဟုတ်ဘူး — elevation မလုပ်ရသေးရင် admin အခွင့် တကယ်မရှိသေးလို့။"
  - "TokenHandle ကို NULL ပေးရင် လက်ရှိ thread ရဲ့ impersonation token (မရှိရင် process token) ကို စစ်တယ်။"
  - "Group ပါပေမယ့် ပိတ်ထားရင် (disabled) FALSE ပြန်တယ်။ ပါမပါ သီးသန့်သိချင်ရင် GetTokenInformation(TokenGroups) နဲ့ ကိုယ်တိုင် စစ်ရတယ်။"
keywords: [check token membership, admin စစ်, group member, CheckTokenMembership]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CheckTokenMembership(
  HANDLE TokenHandle,
  PSID   SidToCheck,
  PBOOL  IsMember
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | စစ်မယ့် token ရဲ့ handle။ impersonation token ဖြစ်ရမယ်၊ `TOKEN_QUERY` access လိုတယ်။ `NULL` ဆိုရင် လက်ရှိ thread/process token |
| SidToCheck | <span class="sal sal-in">[in]</span> | PSID | စစ်ချင်တဲ့ group ရဲ့ SID လိပ်စာ။ CreateWellKnownSid နဲ့ ဆောက်လို့ရတယ် |
| IsMember | <span class="sal sal-out">[out]</span> | PBOOL | [out] အဖြေ ပြန်ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ — `TRUE` = group ဝင်ပြီး ဖွင့်ထားတယ် |

## Values

**[အသုံးများတဲ့ Well-known SID များ, Token handle မှာ လိုတဲ့ access Values →](/gwapi/api/checktokenmembership/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ `NULL` ပေးရင် လက်ရှိ thread ရဲ့ token ကို သုံးတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PSID` | SID ရဲ့ လိပ်စာ။ SID ဆိုတာ user/group တစ်ခုချင်းစီရဲ့ မပြောင်းလဲတဲ့ နံပါတ် |
| `PBOOL` | BOOL variable ရဲ့ လိပ်စာ။ API က အဖြေကို ဒီနေရာမှာ ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ Return value အနေနဲ့ `TRUE` = စစ်ဆေးမှု အောင်မြင် (အဖြေက IsMember ထဲမှာ) |
| **Deny-only SID** | Token ထဲပါပေမယ့် ခွင့်ပြုဖို့ မသုံးရ၊ တားဖို့ပဲ သုံးရတဲ့ group။ UAC လျှော့ထားတဲ့ admin token မှာ Administrators က ဒီပုံစံ ဖြစ်နေတယ် |
| **NULL** | ဘာမှမပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

စစ်ဆေးမှု အောင်မြင်ရင် `TRUE`၊ အဖြေအမှန်က `IsMember` ထဲမှာ။ ကျရင် `FALSE` — အများဆုံးက token handle မှားတာ / `TOKEN_QUERY` access မပါတာ။

## Example

```c
BYTE sidBuf[SECURITY_MAX_SID_SIZE];
DWORD sidSize = sizeof(sidBuf);
CreateWellKnownSid(WinBuiltinAdministratorsSid, NULL, sidBuf, &sidSize);

BOOL isAdmin = FALSE;
if (!CheckTokenMembership(NULL, sidBuf, &isAdmin)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf(isAdmin ? "admin ဟုတ်တယ်\n" : "admin မဟုတ်ဘူး\n");
```
