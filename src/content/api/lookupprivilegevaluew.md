---
name: LookupPrivilegeValueW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Privilege နာမည် (ဥပမာ "SeDebugPrivilege") ကို <b>LUID</b> ဆိုတဲ့ နံပါတ်အဖြစ်
  ပြောင်းပေးတာ။ လူက နာမည်နဲ့ မှတ်ရလွယ်ပေမဲ့ Windows အတွင်းမှာတော့
  privilege တစ်ခုချင်းစီကို LUID နံပါတ်နဲ့ပဲ ကိုင်တယ်။
why_use: >-
  AdjustTokenPrivileges က နာမည် လက်မခံဘူး, LUID ပဲ လက်ခံတယ်။
  ဒါကြောင့် privilege enable လုပ်တိုင်း ဒီ API ကို အရင်ခေါ်ရတယ် —
  chain ရဲ့ အလယ်အဆင့်။
related: [AdjustTokenPrivileges, OpenProcessToken]
pitfalls:
  - "LUID က စက်တစ်လုံးနဲ့ တစ်လုံး, boot တစ်ခါနဲ့ တစ်ခါ တူချင်မှ တူတယ်။ Hardcode မလုပ်နဲ့ — run တိုင်း ဒီ API နဲ့ ရှာရတယ်။"
  - "နာမည်စာလုံးပေါင်း မှားရင် ERROR_NO_SUCH_PRIVILEGE (1313) ကျတယ်။ SE_DEBUG_NAME လို macro သုံးတာ ပိုစိတ်ချရတယ်။"
keywords: [privilege, LUID, SeDebugPrivilege, LookupPrivilegeValue]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LookupPrivilegeValueW(
  LPCWSTR lpSystemName,
  LPCWSTR lpName,
  PLUID   lpLuid
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpSystemName | LPCWSTR | ဘယ်စက်မှာရှာမလဲ။ ကိုယ့်စက်ဆိုရင် `NULL` |
| lpName | LPCWSTR | Privilege နာမည်။ ဥပမာ `L"SeDebugPrivilege"` ဒါမှမဟုတ် macro `SE_DEBUG_NAME` |
| lpLuid | PLUID | LUID ပြန်ထည့်ပေးမယ့် variable ရဲ့ address |

## တန်ဖိုးများ

**[Privilege နာမည်များ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/lookupprivilegevaluew/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`, နာမည်မရှိရင် `FALSE` နဲ့ `ERROR_NO_SUCH_PRIVILEGE` (1313)။

## Example

```c
LUID luid;
if (!LookupPrivilegeValueW(NULL, SE_DEBUG_NAME, &luid)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* luid ကို TOKEN_PRIVILEGES ထဲထည့်ပြီး AdjustTokenPrivileges ခေါ် */
```
