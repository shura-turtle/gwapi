---
name: LookupPrivilegeNameW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Privilege ရဲ့ LUID နံပါတ်ကနေ နာမည် (SeDebugPrivilege စသည်) ပြန်ရှာတာ။
  Token ထဲက privilege စာရင်းကို လူဖတ်လို့ရတဲ့ နာမည်အဖြစ် ပြချင်တဲ့အခါ
  သုံးတယ်။
why_use: >-
  GetTokenInformation(TokenPrivileges) က LUID နံပါတ်တွေပဲ ပေးတယ်။
  ဘာ privilege လဲ သိချင်ရင် ဒီ API နဲ့ နာမည် ပြန်ပြောင်းရတယ်။
  ပြောင်းပြန်က LookupPrivilegeValueW (နာမည် → LUID)။
related: [LookupPrivilegeValueW, AdjustTokenPrivileges, PrivilegeCheck]
pitfalls:
  - "Buffer အရွယ် မသိရင် အရင် cchName မှာ 0 ထားပြီး ခေါ် — ERROR_INSUFFICIENT_BUFFER (122) ကျပြီး လိုတဲ့အရွယ် ပြန်ရတယ်။ အဲဒီအရွယ်နဲ့ buffer ဆောက်ပြီး ထပ်ခေါ်။"
  - "LUID တန်ဖိုးက စက်တစ်ခုနဲ့တစ်ခု မတူနိုင်ဘူး (logon session အလိုက် ပြောင်းတတ်တယ်)။ နံပါတ်ကို code ထဲ အသေမရေးနဲ့ — နာမည်ကနေပဲ အမြဲ ပြောင်းယူ။"
  - "lpSystemName ကို NULL ပေးရင် လက်ရှိစက်မှာ ရှာတယ်။"
keywords: [lookup privilege name, LUID, SeDebugPrivilege, privilege နာမည်, LookupPrivilegeName]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupPrivilegeNameW(
  LPCWSTR lpSystemName,
  PLUID   lpLuid,
  LPWSTR  lpName,
  LPDWORD cchName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘယ်စက်မှာ ရှာမလဲ။ `NULL` ဆိုရင် လက်ရှိစက် |
| lpLuid | <span class="sal sal-in">[in]</span> | PLUID | နာမည်ရှာမယ့် privilege ရဲ့ LUID struct လိပ်စာ |
| lpName | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | [out] နာမည် ရေးပေးမယ့် buffer |
| cchName | <span class="sal sal-inout">[in, out]</span> | LPDWORD | [in/out] ဝင်တဲ့အခါ buffer အရွယ် (စာလုံးအရေအတွက်၊ byte မဟုတ်)၊ ထွက်တဲ့အခါ နာမည်အရှည် (null မပါ) |

## Values

**[LUID struct, အသုံးများတဲ့ Se* privilege နာမည်များ Values →](/gwapi/api/lookupprivilegenamew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ ဖတ်ပဲဖတ်တယ် |
| `LPWSTR` | Unicode စာသား ရေးပေးမယ့် buffer ရဲ့ လိပ်စာ |
| `PLUID` | LUID struct ရဲ့ လိပ်စာ |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ။ အရွယ်အစား ပေးလိုက်/ပြန်ရ လုပ်ဖို့ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Privilege** | အထူးလုပ်ခွင့်။ Token ထဲမှာ စာရင်းပါတယ်၊ ဖွင့်ထား/ပိတ်ထား နှစ်မျိုးရှိတယ် |
| **NULL** | ဘာမှမပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ lpName မှာ နာမည် ရတယ်။ Buffer မလောက်ရင် `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122) နဲ့ cchName မှာ လိုတဲ့အရွယ် ပြန်ရတယ်။

## Example

```c
LUID luid;
LookupPrivilegeValueW(NULL, L"SeDebugPrivilege", &luid);

WCHAR name[256];
DWORD cch = 256;
if (!LookupPrivilegeNameW(NULL, &luid, name, &cch)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
wprintf(L"%s (အရှည် %lu လုံး)\n", name, cch);
```
