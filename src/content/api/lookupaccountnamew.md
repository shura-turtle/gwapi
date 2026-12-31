---
name: LookupAccountNameW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  User / group နာမည် (ဥပမာ "Administrator", "DOMAIN\\alice") ကို
  <b>SID</b> အဖြစ် ပြောင်းပေးတာ။ SID ဆိုတာ Windows က account တစ်ခုချင်းစီကို
  ပေးထားတဲ့ မပြောင်းလဲတဲ့ ID နံပါတ် (S-1-5-21-... ပုံစံ)။ နာမည်ပြောင်းလို့ရပေမဲ့
  SID က မပြောင်းဘူး။
why_use: >-
  File permission (ACL) ထဲထည့်ဖို့, token ထဲက SID နဲ့ တိုက်စစ်ဖို့
  နာမည်ကနေ SID လိုတဲ့အခါ သုံးတယ်။ ပြောင်းပြန်က LookupAccountSidW။
related: [LookupAccountSidW, GetTokenInformation]
pitfalls:
  - "SID အရွယ်ရော domain နာမည် အရွယ်ရော ကြိုမသိရဘူး — two-call pattern သုံးရတယ်။ ပထမအခေါက် အရွယ် 0 နဲ့ခေါ်, ERROR_INSUFFICIENT_BUFFER ကျရင် လိုတဲ့အရွယ်တွေ ပြန်ရတယ်။"
  - "နာမည်ရှာမတွေ့ရင် ERROR_NONE_MAPPED (1332) ကျတယ်။ Domain account ဆိုရင် domain controller ကို ဆက်သွယ်ရလို့ နှေးတတ်တယ်။"
keywords: [SID, account name, LookupAccountName, user, group]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupAccountNameW(
  LPCWSTR       lpSystemName,
  LPCWSTR       lpAccountName,
  PSID          Sid,
  LPDWORD       cbSid,
  LPWSTR        ReferencedDomainName,
  LPDWORD       cchReferencedDomainName,
  PSID_NAME_USE peUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘယ်စက်/domain မှာရှာမလဲ။ ကိုယ့်စက်ဆိုရင် `NULL` |
| lpAccountName | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှာချင်တဲ့ နာမည်။ ဥပမာ `L"Administrator"` ဒါမှမဟုတ် `L"MYDOMAIN\\alice"` |
| Sid | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSID | SID ထည့်ပေးမယ့် buffer။ ပထမအခေါက်မှာ `NULL` |
| cbSid | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်မှာ buffer အရွယ်, ထွက်မှာ လိုတဲ့အရွယ် |
| ReferencedDomainName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Account ပိုင်တဲ့ domain/computer နာမည် ပြန်ရမယ့် buffer |
| cchReferencedDomainName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Domain buffer အရွယ် (စာလုံးအရေအတွက်) |
| peUse | <span class="sal sal-out">[out]</span> | PSID_NAME_USE | Account အမျိုးအစား ပြန်ရမယ် — `SidTypeUser`, `SidTypeGroup`, `SidTypeWellKnownGroup` စသည် |

## Values

**[peUse Values →](/gwapi/api/lookupaccountnamew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးရင် `ERROR_INSUFFICIENT_BUFFER` (122) နဲ့ လိုတဲ့အရွယ်တွေ ပြန်ရတယ်။ နာမည်မရှိရင် `ERROR_NONE_MAPPED` (1332)။

## Example

```c
DWORD cbSid = 0, cchDomain = 0;
SID_NAME_USE use;
LookupAccountNameW(NULL, L"Administrator", NULL, &cbSid,
                   NULL, &cchDomain, &use);  /* အရွယ်မေး */

PSID sid = malloc(cbSid);
LPWSTR domain = malloc(cchDomain * sizeof(WCHAR));
if (LookupAccountNameW(NULL, L"Administrator", sid, &cbSid,
                       domain, &cchDomain, &use)) {
    /* sid သုံးလို့ရပြီ, domain က စက်/domain နာမည် */
}
free(sid); free(domain);
```
