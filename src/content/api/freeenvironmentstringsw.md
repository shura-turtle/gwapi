---
name: FreeEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  GetEnvironmentStringsW နဲ့ ယူထားတဲ့ environment block ကို ပြန်လွှတ်တာ။
  ယူတဲ့ API နဲ့ လွှတ်တဲ့ API အတွဲလိုက် သုံးရတယ်။
why_use: >-
  Block က Windows က ခွဲပေးထားတဲ့ memory ဖြစ်လို့ မလွှတ်ရင် memory leak
  ဖြစ်တယ်။ စာရင်းဖတ်ပြီးတာနဲ့ လွှတ်လိုက်ရုံပဲ။
related: [GetEnvironmentStringsW, DestroyEnvironmentBlock]
pitfalls:
  - "GetEnvironmentStringsW ကရတဲ့ block ကိုပဲ လွှတ်ရတယ်။ CreateEnvironmentBlock ကရတဲ့ block ဆိုရင် DestroyEnvironmentBlock သုံး — ရောသုံးရင် crash ဖြစ်နိုင်တယ်။"
  - "လွှတ်ပြီးသား block ကို ထပ်ဖတ်တာ/ထပ်လွှတ်တာ မလုပ်ရ။"
keywords: [environment strings, free, block လွှတ်, FreeEnvironmentStrings]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FreeEnvironmentStringsW(
  LPWCH lpszEnvironmentBlock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszEnvironmentBlock | <span class="sal sal-in">[in]</span> | LPWCH | GetEnvironmentStringsW က ပြန်ပေးခဲ့တဲ့ block ရဲ့ လိပ်စာ |

## Values

Flag တန်ဖိုး မရှိဘူး။ သိထားရမှာက ဘယ် block ကို ဘယ် API နဲ့ လွှတ်ရလဲ ဆိုတာပဲ။

### Block အမျိုးအစားအလိုက် လွှတ်ရမယ့် API

| Block ရတဲ့နေရာ | လွှတ်ရမယ့် API |
|---|---|
| `GetEnvironmentStringsW` | `FreeEnvironmentStringsW` (ဒီ page) |
| `CreateEnvironmentBlock` | `DestroyEnvironmentBlock` |
| ကိုယ်တိုင် `malloc` / `new` လုပ်ထားတာ | `free` / `delete` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWCH` | Unicode စာသား (တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ ဒီနေရာမှာ environment block ရဲ့ လိပ်စာ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = လွှတ်ပြီး၊ `FALSE` = ကျရှုံး |
| **Memory leak** | ယူထားတဲ့ memory ကို ပြန်မပေးဘဲ မေ့သွားတာ |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE`။

## Example

```c
LPWCH block = GetEnvironmentStringsW();
if (block) {
    /* ... block ကို ဖတ်သုံး ... */
    FreeEnvironmentStringsW(block);
    block = NULL;
}
```
