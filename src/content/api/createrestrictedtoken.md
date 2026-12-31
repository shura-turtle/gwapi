---
name: CreateRestrictedToken
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသား token ကနေ အခွင့်အရေး လျှော့ထားတဲ့ token အသစ် ပွားတာ။
  Group ပိတ်တာ, privilege ဖြုတ်တာ, restricting SID ထည့်တာတွေ
  လုပ်လို့ရတယ်။ Sandbox ဆောက်တဲ့ အခြေခံ API။
why_use: >-
  မယုံကြည်ရတဲ့ code (browser tab, document parser) ကို အခွင့်နည်းနည်းနဲ့
  run စေချင်တဲ့အခါ သုံးတယ်။ Chrome sandbox, UAC ရဲ့ limited token
  စတာတွေ ဒီအယူအဆနဲ့ လုပ်ထားတာ။
related: [IsTokenRestricted, DuplicateTokenEx, AdjustTokenGroups]
pitfalls:
  - "အခွင့် လျှော့လို့ပဲ ရတယ်၊ တိုးလို့မရဘူး။ မူလ token မှာ မရှိတဲ့ group/privilege ထည့်လို့ မရဘူး။"
  - "မူလ token က primary ဆိုရင် ရလာတာလည်း primary၊ impersonation ဆိုရင် impersonation ပဲ ရတယ်။"
  - "မူလ token handle မှာ TOKEN_DUPLICATE access ပါရမယ်။"
  - "WRITE_RESTRICTED သုံးရင် restricting SID ကို write access အတွက်ပဲ စစ်တယ် — ဖတ်တာက ပုံမှန်အတိုင်း ရနေသေးတယ် ဆိုတာ သတိထား။"
keywords: [restricted token, sandbox, အခွင့်လျှော့, LUA, CreateRestrictedToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateRestrictedToken(
  HANDLE               ExistingTokenHandle,
  DWORD                Flags,
  DWORD                DisableSidCount,
  PSID_AND_ATTRIBUTES  SidsToDisable,
  DWORD                DeletePrivilegeCount,
  PLUID_AND_ATTRIBUTES PrivilegesToDelete,
  DWORD                RestrictedSidCount,
  PSID_AND_ATTRIBUTES  SidsToRestrict,
  PHANDLE              NewTokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExistingTokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | မူလ token ရဲ့ handle။ `TOKEN_DUPLICATE` access လိုတယ် |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | `DISABLE_MAX_PRIVILEGE` စတဲ့ flag တွေ — အောက်က table ကြည့် |
| DisableSidCount | <span class="sal sal-in">[in]</span> | DWORD | ပိတ်မယ့် group SID အရေအတွက် |
| SidsToDisable | <span class="sal sal-in">[in]</span> | PSID_AND_ATTRIBUTES | ပိတ်မယ့် group SID စာရင်း (array)။ မရှိရင် `NULL` + count 0 |
| DeletePrivilegeCount | <span class="sal sal-in">[in]</span> | DWORD | ဖြုတ်မယ့် privilege အရေအတွက် |
| PrivilegesToDelete | <span class="sal sal-in">[in]</span> | PLUID_AND_ATTRIBUTES | ဖြုတ်မယ့် privilege (LUID) စာရင်း။ မရှိရင် `NULL` + count 0 |
| RestrictedSidCount | <span class="sal sal-in">[in]</span> | DWORD | Restricting SID အရေအတွက် |
| SidsToRestrict | <span class="sal sal-in">[in]</span> | PSID_AND_ATTRIBUTES | Restricting SID စာရင်း — access ရဖို့ ဒီ SID တွေပါ ခွင့်ပြုခံရမှ ရမယ် |
| NewTokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | [out] token အသစ်ရဲ့ handle ပြန်ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ |

## Values

**[Flags, SID_AND_ATTRIBUTES.Attributes, မူလ token မှာ လိုတဲ့ access Values →](/gwapi/api/createrestrictedtoken/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PHANDLE` | Handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (`&hNew`) |
| `PSID_AND_ATTRIBUTES` | SID + attribute အတွဲတွေ စီထားတဲ့ array ရဲ့ လိပ်စာ |
| `PLUID_AND_ATTRIBUTES` | Privilege LUID + attribute အတွဲတွေ စီထားတဲ့ array ရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း။ Flag/အရေအတွက်မှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Restricting SID** | Access စစ်တဲ့အခါ ထပ်စစ်တဲ့ SID စာရင်း။ ပုံမှန်စာရင်းရော ဒီစာရင်းပါ နှစ်ခုလုံး ခွင့်ပြုမှ ရလို့ အခွင့်နည်းသွားတယ် |
| **Privilege** | အထူးလုပ်ခွင့် (ဥပမာ SeDebugPrivilege = တခြား process debug လုပ်ခွင့်) |
| **LUID** | Privilege တစ်ခုချင်းစီရဲ့ 64-bit နံပါတ်။ LookupPrivilegeValueW နဲ့ နာမည်ကနေ ပြောင်းယူရတယ် |
| **NULL** | ဘာမှမပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ NewTokenHandle မှာ token အသစ် ရတယ်။ ကျရင် `FALSE` — အများဆုံးက `TOKEN_DUPLICATE` access မပါတာ (`ERROR_ACCESS_DENIED` 5)။

## Example

```c
HANDLE hToken, hRestricted;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_DUPLICATE | TOKEN_QUERY, &hToken);

/* Privilege အကုန်ဖြုတ် + admin group deny-only (UAC limited ပုံစံ) */
if (!CreateRestrictedToken(hToken,
                           DISABLE_MAX_PRIVILEGE | LUA_TOKEN,
                           0, NULL, 0, NULL, 0, NULL,
                           &hRestricted)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf("restricted: %d\n", IsTokenRestricted(hRestricted));
CloseHandle(hRestricted);
CloseHandle(hToken);
```
