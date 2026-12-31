---
name: AdjustTokenGroups
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲက group တွေကို ဖွင့်/ပိတ် လုပ်တာ။ Group ကို token ထဲက
  ဖြုတ်ပစ်တာမဟုတ်ဘူး — ခဏ ပိတ်ထားပြီး နောက်မှ ပြန်ဖွင့်လို့ရတယ်။
why_use: >-
  အခွင့်လျှော့ပြီး run ချင်တဲ့အခါ admin group ကို ခဏပိတ်ထားတာ,
  လိုတဲ့အချိန်မှ group ပြန်ဖွင့်တာတွေမှာ သုံးတယ်။
  Privilege တွေအတွက် အတွဲဖက်က AdjustTokenPrivileges။
related: [AdjustTokenPrivileges, CreateRestrictedToken, CheckTokenMembership]
pitfalls:
  - "SE_GROUP_MANDATORY ပါတဲ့ group ကို ပိတ်လို့ မရဘူး။ Deny-only group ကို ပြန်ဖွင့်လို့လည်း မရဘူး။"
  - "တောင်းထားသလို အကုန်မဖြစ်ရင် return TRUE ဖြစ်ပေမယ့် GetLastError() က ERROR_NOT_ALL_ASSIGNED (1300) ပြန်တယ် — ဒါကို စစ်ရမယ်။"
  - "Token handle မှာ TOKEN_ADJUST_GROUPS access ပါရမယ်။"
  - "PreviousState buffer မလောက်ရင် ERROR_INSUFFICIENT_BUFFER (122) ကျပြီး ReturnLength မှာ လိုတဲ့အရွယ် ပြန်ရတယ်။"
keywords: [adjust token groups, group ဖွင့်ပိတ်, SE_GROUP, AdjustTokenGroups]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AdjustTokenGroups(
  HANDLE        TokenHandle,
  BOOL          ResetToDefault,
  PTOKEN_GROUPS NewState,
  DWORD         BufferLength,
  PTOKEN_GROUPS PreviousState,
  PDWORD        ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပြင်မယ့် token ရဲ့ handle။ `TOKEN_ADJUST_GROUPS` access လိုတယ် |
| ResetToDefault | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် group အကုန်လုံးကို မူလအခြေအနေ (enabled by default) ပြန်ထားတယ် — NewState ကို လျစ်လျူရှုတယ် |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_GROUPS | ဖွင့်/ပိတ် လုပ်မယ့် group စာရင်း struct — အောက်မှာ ပုံစံကြည့် |
| BufferLength | <span class="sal sal-in">[in]</span> | DWORD | PreviousState buffer ရဲ့ အရွယ်အစား (byte) |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_GROUPS | [out] မပြင်ခင် အခြေအနေ ပြန်ရမယ့် buffer။ မလိုရင် `NULL` |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PDWORD | [out] PreviousState အတွက် လိုတဲ့/သုံးတဲ့ အရွယ်အစား ပြန်ရမယ့် variable လိပ်စာ |

## Values

**[TOKEN_GROUPS struct ပုံစံ, Attributes, Token handle မှာ လိုတဲ့ access Values →](/gwapi/api/adjusttokengroups/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ လိုတဲ့အခွင့် `TOKEN_ADJUST_GROUPS`။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PTOKEN_GROUPS` | TOKEN_GROUPS struct ရဲ့ လိပ်စာ |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း။ အရွယ်အစား/flag မှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင် (ဒါပေမယ့် ERROR_NOT_ALL_ASSIGNED စစ်ဖို့ လိုသေးတယ်) |
| **SID** | Group/user တစ်ခုချင်းစီရဲ့ မပြောင်းလဲတဲ့ နံပါတ် (ဥပမာ S-1-5-32-544 = Administrators) |
| **Deny-only** | Group ပါပေမယ့် ခွင့်ပြုဖို့ မသုံးရ၊ တားဖို့ပဲ သုံးရတဲ့ အခြေအနေ |
| **NULL** | ဘာမှမပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` — ဒါပေမယ့် တောင်းသလို အကုန်မဖြစ်ရင် `GetLastError()` က `ERROR_NOT_ALL_ASSIGNED` (1300) ပြန်တယ်။ ကျရင် `FALSE` — အများဆုံးက `TOKEN_ADJUST_GROUPS` access မပါတာ (`ERROR_ACCESS_DENIED` 5)။

## Example

```c
/* Administrators group ကို ခဏပိတ်ထားတာ */
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_ADJUST_GROUPS | TOKEN_QUERY, &hToken);

BYTE sidBuf[SECURITY_MAX_SID_SIZE];
DWORD sidSize = sizeof(sidBuf);
CreateWellKnownSid(WinBuiltinAdministratorsSid, NULL, sidBuf, &sidSize);

TOKEN_GROUPS tg;
tg.GroupCount = 1;
tg.Groups[0].Sid = sidBuf;
tg.Groups[0].Attributes = 0;   /* SE_GROUP_ENABLED မပါ = ပိတ် */

DWORD retLen;
if (!AdjustTokenGroups(hToken, FALSE, &tg, 0, NULL, &retLen) ||
    GetLastError() == ERROR_NOT_ALL_ASSIGNED) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(hToken);
```
