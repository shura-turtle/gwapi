---
name: IsBadReadPtr
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Address တစ်ခုကို ဖတ်လို့ရမရ စစ်ပေးတယ်လို့ ပြောတဲ့ အဟောင်း API။ ဒါပေမယ့် မသုံးသင့်ဘူး — Microsoft ကိုယ်တိုင်က obsolete လို့ သတ်မှတ်ထားတယ်။
why_use: >-
  မသုံးနဲ့။ အောက်မှာ ဘာလို့လဲ ရှင်းထားတယ်။ Address စစ်ချင်ရင် VirtualQuery သုံး၊ ဒါမှမဟုတ် ကိုယ့် data ကို ကိုယ်ယုံကြည်အောင် design လုပ်။
related: [VirtualQuery, VirtualProtect]
pitfalls:
  - "စစ်ပြီးမှ ဖတ်တဲ့ကြားမှာ memory က ပြောင်းသွားနိုင်တယ် (race) — စစ်တုန်းက ရတယ်၊ ဖတ်တော့ crash တဲ့ အခြေအနေ ဖြစ်နိုင်တယ်။"
  - "Guard page ကို ထိမိရင် guard က ပျောက်သွားပြီး stack ကြီးထွားတာလို mechanism တွေ ပျက်တယ်။"
  - "စစ်တဲ့အလုပ်ကိုက page fault တွေ ဖြစ်စေပြီး နှေးတယ်၊ တကယ့် bug ကို ဖုံးထားသလို ဖြစ်တယ်။"
keywords: [bad ptr, pointer စစ်, obsolete, မသုံးသင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsBadReadPtr(
  const VOID *lp,
  UINT_PTR   ucb
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lp | <span class="sal sal-in">[in]</span> | စစ်ချင်တဲ့ address |
| ucb | <span class="sal sal-in">[in]</span> | စစ်မယ့် အရွယ်အစား (bytes) |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

ဖတ်လို့ရရင် FALSE (နာမည်ပြောင်းပြန် — “bad မဟုတ်ဘူး”)၊ မရရင် TRUE။

## ဘာလို့ မသုံးသင့်လဲ

1. **Race condition** — စစ်ပြီးချိန်နဲ့ တကယ်ဖတ်ချိန်ကြားမှာ တခြား thread က memory ကို လွှတ်လိုက်နိုင်တယ်။ စစ်တာ အောင်မြင်ပေမယ့် ဖတ်တော့ crash တယ်။
2. **Guard page ပျက်တယ်** — Stack လို guard page သုံးတဲ့နေရာကို စစ်မိရင် guard က trigger ဖြစ်ပြီး ပျောက်သွားတယ်။ နောက်ပိုင်း stack ကြီးလာရင် crash တယ်။
3. **Bug ကို ဖုံးတယ်** — Pointer မှားနေတာက bug ပဲ။ စစ်ပြီး ကျော်သွားရင် bug က မပျောက်ဘူး၊ ရှာရပိုခက်သွားတယ်။
4. **နှေးတယ်** — Page တစ်ခုချင်း ထိစစ်ရလို့ page fault တွေ အများကြီး ဖြစ်တယ်။

## အစား ဘာသုံးမလဲ

- ကိုယ့် program ထဲက pointer ဆိုရင် — စစ်မနေနဲ့၊ မှန်အောင် design လုပ်၊ crash ရင် bug ပြင်။
- တကယ် စစ်ရမယ်ဆိုရင် — `VirtualQuery` နဲ့ region state/protect ကြည့်။
- တခြား process ရဲ့ memory ဆိုရင် — `ReadProcessMemory` ကိုပဲ ခေါ်၊ ကျရင် error ပြန်ရတယ်၊ crash မဖြစ်ဘူး။
