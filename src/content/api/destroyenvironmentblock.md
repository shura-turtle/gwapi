---
name: DestroyEnvironmentBlock
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  CreateEnvironmentBlock နဲ့ ဆောက်ထားတဲ့ environment block ကို ပြန်ဖျက်တာ။
  ဆောက်တဲ့ API နဲ့ ဖျက်တဲ့ API အတွဲလိုက် သုံးရတယ်။
why_use: >-
  Block က Windows က ခွဲပေးထားတဲ့ memory ဖြစ်လို့ မဖျက်ရင် memory leak
  ဖြစ်တယ်။ Process စပြီးတာနဲ့ ဖျက်လို့ရပြီ — child က သူ့ copy သူ ရသွားပြီ။
related: [CreateEnvironmentBlock, CreateProcessAsUserW]
pitfalls:
  - "CreateEnvironmentBlock ကပေးတဲ့ block ကိုပဲ ဖျက်ရတယ်။ ကိုယ်တိုင် malloc လုပ်ထားတဲ့ buffer, GetEnvironmentStringsW ကရတဲ့ block တွေကို ဒါနဲ့ မဖျက်ရ (အဲဒါအတွက် FreeEnvironmentStringsW)။"
  - "တစ်ခါဖျက်ပြီးသား block ကို ထပ်ဖျက်ရင် crash ဖြစ်နိုင်တယ်။ ဖျက်ပြီးရင် pointer ကို NULL ထားလိုက်။"
keywords: [environment block, free, userenv, block ဖျက်, DestroyEnvironmentBlock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DestroyEnvironmentBlock(
  LPVOID lpEnvironment
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnvironment | <span class="sal sal-in">[in]</span> | LPVOID | CreateEnvironmentBlock က ပြန်ပေးခဲ့တဲ့ block ရဲ့ လိပ်စာ |

## Values

ဒီ API မှာ flag တန်ဖိုး မရှိဘူး။ သိထားရမှာက ဘယ် block ကို ဘယ် API နဲ့ ဖျက်ရလဲ ဆိုတာပဲ။

### Block အမျိုးအစားအလိုက် ဖျက်ရမယ့် API

| Block ရတဲ့နေရာ | ဖျက်ရမယ့် API |
|---|---|
| `CreateEnvironmentBlock` | `DestroyEnvironmentBlock` (ဒီ page) |
| `GetEnvironmentStringsW` | `FreeEnvironmentStringsW` |
| ကိုယ်တိုင် `malloc` / `new` လုပ်ထားတာ | `free` / `delete` |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ ဒီနေရာမှာ environment block ရဲ့ လိပ်စာ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = ဖျက်ပြီး၊ `FALSE` = ကျရှုံး |
| **Memory leak** | ယူထားတဲ့ memory ကို ပြန်မပေးဘဲ မေ့သွားတာ။ ကြာလာရင် program က memory ပိုပိုစားလာတယ် |
| **Environment block** | `နာမည်=တန်ဖိုး\0` စာသားတွေ ဆက်စီပြီး double-null နဲ့ ပိတ်ထားတဲ့ memory တုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` (ဥပမာ မှားတဲ့ လိပ်စာ ပေးမိရင်)။

## Example

```c
LPVOID env = NULL;
if (CreateEnvironmentBlock(&env, hToken, FALSE)) {
    /* ... CREATE_UNICODE_ENVIRONMENT နဲ့ process စသုံး ... */
    DestroyEnvironmentBlock(env);
    env = NULL;
}
```
