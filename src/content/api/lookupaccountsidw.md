---
name: LookupAccountSidW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  SID ကနေ user / group နာမည်ကို ပြန်ရှာပေးတာ။ Token ထဲကရတဲ့ SID,
  file ပိုင်ရှင် SID တွေက နံပါတ်တွေချည်းပဲ — လူဖတ်လို့ရတဲ့ နာမည်
  လိုချင်ရင် ဒီ API နဲ့ ပြောင်းရတယ်။
why_use: >-
  "ဒီ file ကို ဘယ်သူပိုင်လဲ", "ဒီ token က ဘယ်သူရဲ့လဲ" လို့ ပြချင်တဲ့အခါ
  SID ကို နာမည်ပြောင်းဖို့ သုံးတယ်။ LookupAccountNameW ရဲ့ ပြောင်းပြန်။
related: [LookupAccountNameW, GetTokenInformation]
pitfalls:
  - "Account ဖျက်ပြီးသွားရင် SID ပဲကျန်ပြီး နာမည်မရှိတော့ဘူး — ERROR_NONE_MAPPED (1332) ကျတယ်။ ဒါ ပုံမှန်ဖြစ်တတ်တာ, handle လုပ်ထားရတယ်။"
  - "နာမည်ရော domain ရော buffer အရွယ် ကြိုမသိရလို့ two-call pattern သုံးရတယ်။"
keywords: [SID, account name, LookupAccountSid, owner]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupAccountSidW(
  LPCWSTR       lpSystemName,
  PSID          Sid,
  LPWSTR        Name,
  LPDWORD       cchName,
  LPWSTR        ReferencedDomainName,
  LPDWORD       cchReferencedDomainName,
  PSID_NAME_USE peUse
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘယ်စက်/domain မှာရှာမလဲ။ ကိုယ့်စက်ဆိုရင် `NULL` |
| Sid | <span class="sal sal-in">[in]</span> | PSID | နာမည်ရှာချင်တဲ့ SID (ဥပမာ token ထဲက `TokenUser` SID) |
| Name | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Account နာမည် ပြန်ရမယ့် buffer |
| cchName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်မှာ buffer အရွယ် (စာလုံး), ထွက်မှာ လိုတဲ့အရွယ် |
| ReferencedDomainName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Domain/computer နာမည် ပြန်ရမယ့် buffer |
| cchReferencedDomainName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Domain buffer အရွယ် (စာလုံး) |
| peUse | <span class="sal sal-out">[out]</span> | PSID_NAME_USE | `SidTypeUser` / `SidTypeGroup` စတဲ့ အမျိုးအစား ပြန်ရမယ် |

## Values

**[peUse Values →](/gwapi/api/lookupaccountsidw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးရင် `ERROR_INSUFFICIENT_BUFFER` (122), SID နဲ့ ကိုက်တဲ့ account မရှိတော့ရင် `ERROR_NONE_MAPPED` (1332)။

## Example

```c
/* sid က GetTokenInformation(TokenUser) က ရထားတယ်ဆိုပါစို့ */
DWORD cchName = 0, cchDomain = 0;
SID_NAME_USE use;
LookupAccountSidW(NULL, sid, NULL, &cchName,
                  NULL, &cchDomain, &use);  /* အရွယ်မေး */

LPWSTR name = malloc(cchName * sizeof(WCHAR));
LPWSTR domain = malloc(cchDomain * sizeof(WCHAR));
if (LookupAccountSidW(NULL, sid, name, &cchName,
                      domain, &cchDomain, &use))
    wprintf(L"%s\\%s\n", domain, name);
free(name); free(domain);
```
