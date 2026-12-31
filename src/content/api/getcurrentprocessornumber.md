---
name: GetCurrentProcessorNumber
dll: kernel32.dll
header: processthreadsapi.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  အခု ဒီ code run နေတဲ့ thread က ဘယ် CPU core (logical processor) ပေါ်မှာ
  run နေလဲ ဆိုတဲ့ နံပါတ်ကို ယူတာ။ 0 ကနေစတယ်။
why_use: >-
  Thread တွေ CPU တစ်လုံးကနေ တစ်လုံး ရွေ့နေလား စစ်ချင်ရင်၊ per-CPU data
  ခွဲထားတဲ့ program တွေမှာ "ကိုယ် ဘယ် CPU ပေါ်ရောက်နေလဲ" သိချင်ရင် သုံးတယ်။
related: [GetCurrentProcessorNumberEx, GetSystemInfo, SetThreadAffinityMask]
pitfalls:
  - "Logical processor 64 လုံးထက်များတဲ့ စက်မှာ ဒီ API က processor group ထဲက နံပါတ်ပဲ ပြန်တယ် — group နံပါတ် မပါဘူး။ Group ပါ သိချင်ရင် GetCurrentProcessorNumberEx သုံးရတယ်။"
  - "အဖြေက ခေါ်လိုက်တဲ့ အခိုက်အတန့်အတွက်ပဲ မှန်တယ်။ နောက်တစ်ကြိမ် run ရင် thread က တခြား CPU ပေါ် ရောက်နေနိုင်တယ်။"
keywords: [cpu, processor, core, thread, cpu နံပါတ်, processor group]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentProcessorNumber(void);
```

Parameter မရှိဘူး။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (မရှိ) | <span class="sal sal-in">[in]</span> | — | ဘာမှ ပေးစရာမလိုဘူး |

## Values

| ပြန်လာတဲ့ တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| `0` | ပထမဆုံး logical processor ပေါ်မှာ run နေတယ် |
| `1`, `2`, ... | အဲဒီနံပါတ် logical processor ပေါ်မှာ run နေတယ်။ 8-core (thread 16) စက်ဆို 0–15 အတွင်း |
| Group ထဲက နံပါတ် | Logical processor 64 လုံးထက်များရင် Windows က CPU တွေကို group တွေ (တစ်အုပ်စု 64 လုံးအထိ) ခွဲတယ်။ ဒီ API က group အတွင်းက နံပါတ် (0–63) ပဲ ပြန်တယ်၊ ဘယ် group လဲ မပြောဘူး |

Group နံပါတ်ပါ လိုချင်ရင် `GetCurrentProcessorNumberEx` ကို သုံးရတယ် —
သူက `PROCESSOR_NUMBER` struct ထဲ group နဲ့ နံပါတ် နှစ်ခုလုံး ထည့်ပေးတယ်။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| **Thread** | Program ထဲက အလုပ်လုပ်နေတဲ့ လမ်းကြောင်းတစ်ခု။ Program တစ်ခုမှာ thread အများကြီး ရှိနိုင်တယ် |
| **Logical processor** | Windows မြင်တဲ့ CPU တစ်လုံး။ Hyper-Threading ပါရင် physical core တစ်လုံးက logical 2 လုံး ဖြစ်တယ် |
| **Processor group** | Logical processor 64 လုံးထက်များတဲ့ စက်မှာ Windows က 64 လုံးစီ အုပ်စုခွဲထားတာ။ နံပါတ်က group တစ်ခုချင်းစီမှာ 0 ကနေ ပြန်စတယ် |

## Return value

အခု thread run နေတဲ့ logical processor ရဲ့ နံပါတ် (0 ကနေစ)။
ကျရှုံးတယ်ဆိုတာ မရှိဘူး — `GetLastError` စစ်စရာမလိုဘူး။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD cpu = GetCurrentProcessorNumber();
    printf("အခု CPU %lu ပေါ်မှာ run နေတယ်\n", cpu);
    return 0;
}
```
