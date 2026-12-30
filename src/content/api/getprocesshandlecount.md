---
name: GetProcessHandleCount
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုမှာ အခု ဖွင့်ထားတဲ့ handle (လက်မှတ်နံပါတ်) စုစုပေါင်း
  ဘယ်နှခု ရှိလဲ ရေတွက်ပေးတာ။
why_use: >-
  Handle leak ရှာဖို့ အဓိက သုံးတယ် — program run နေရင်း handle အရေအတွက်
  တက်တက်လာပြီး မကျဘူးဆိုရင် CloseHandle လုပ်ဖို့ မေ့နေတဲ့နေရာ ရှိတယ်။
related: [OpenProcess, CloseHandle, GetProcessMemoryInfo, GetGuiResources]
pitfalls:
  - "အရေအတွက်က ခေါ်လိုက်တဲ့ အခိုက်အတန့်အတွက်ပဲ။ Leak စစ်ချင်ရင် အချိန်ခြားပြီး နှစ်ခါတိုင်းပြီး တိုက်ကြည့်ရတယ်။"
keywords: [handle count, handle leak, process, handle အရေအတွက်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetProcessHandleCount(
  HANDLE hProcess,
  PDWORD pdwHandleCount
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hProcess | HANDLE | Process ရဲ့ လက်မှတ်နံပါတ် (handle)။ `PROCESS_QUERY_INFORMATION` (`0x0400`) ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access ပါရမယ် |
| pdwHandleCount | PDWORD | အဖြေ အရေအတွက် ရေးထည့်ပေးမယ့် DWORD variable ရဲ့ လိပ်စာ (`&count`) |

## တန်ဖိုးများ

### hProcess မှာ လိုတဲ့ access rights

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် အပြည့်အစုံ မေးခွင့် |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့်။ ဒီ API အတွက် ဒါလေးနဲ့ လုံလောက်တယ် |

အရေအတွက်ထဲမှာ ဖိုင် handle၊ registry key handle၊ thread handle၊
event/mutex handle စတဲ့ အမျိုးအစား အကုန် ပါတယ်။ အမျိုးအစားခွဲပြီး မပြဘူး —
စုစုပေါင်း တစ်ခုတည်းပဲ။

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ်။ သုံးပြီးရင် CloseHandle နဲ့ ပြန်အပ်ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ။ API က အဲဒီထဲ အဖြေ ရေးထည့်ပေးတယ် |
| **Handle leak** | Handle ဖွင့်ပြီး ပြန်မပိတ်မိတာ။ ကြာလာရင် handle ထောင်ချီ စုလာပြီး program က ဖိုင်အသစ် ဖွင့်မရတော့တာ ဖြစ်တတ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ `*pdwHandleCount` ထဲမှာ အရေအတွက်။
ကျရင် `FALSE` — `GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD count = 0;
    if (!GetProcessHandleCount(GetCurrentProcess(), &count)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("handle စုစုပေါင်း = %lu\n", count);
    return 0;
}
```
