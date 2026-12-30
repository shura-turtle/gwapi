---
name: IsWow64Process
dll: kernel32.dll
header: wow64apiset.h
category: system-info
status: documented
min_windows: Windows XP SP2+
summary: >-
  Process တစ်ခုက WOW64 အောက်မှာ run နေလား စစ်တာ — ဆိုလိုတာက
  32-bit program က 64-bit Windows ပေါ်မှာ run နေတာလား ဆိုတာ။
why_use: >-
  Target process က 32-bit လား 64-bit လား သိမှ module/memory
  ကိုင်တဲ့နည်း မှန်မှာမို့ debugger, injector, tool တွေ စစ်တယ်။
related: [GetNativeSystemInfo, GetSystemInfo, OpenProcess]
pitfalls:
  - "TRUE ဆိုရင် သေချာတယ် — 32-bit process က 64-bit Windows မှာ run နေတာ။ ဒါပေမဲ့ FALSE က အဓိပ္ပာယ် နှစ်မျိုးရှိတယ် — 64-bit process လည်း ဖြစ်နိုင်တယ်၊ 32-bit Windows ပေါ်က 32-bit process လည်း ဖြစ်နိုင်တယ်။ ခွဲချင်ရင် GetNativeSystemInfo နဲ့ တွဲစစ်။"
  - "Return value (အောင်မြင်/ကျ) နဲ့ Wow64Process out တန်ဖိုးကို မရောနဲ့။ API ကျရင် out တန်ဖိုးက အဓိပ္ပာယ် မရှိဘူး။"
  - "ARM64 လို စက်တွေမှာ အသေးစိတ် ခွဲချင်ရင် IsWow64Process2 က ပိုကောင်းတယ်။"
keywords: [wow64, 32-bit စစ်, 64-bit စစ်, process bitness]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsWow64Process(
  HANDLE hProcess,
  PBOOL  Wow64Process
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hProcess | HANDLE | စစ်ချင်တဲ့ process ရဲ့ လက်မှတ်နံပါတ် (handle)။ `PROCESS_QUERY_INFORMATION` (ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION`) access လိုတယ်။ ကိုယ့်ကိုယ်ကို စစ်ရင် `GetCurrentProcess()` |
| Wow64Process | PBOOL | အဖြေ လက်ခံမယ့် `BOOL` ရဲ့ လိပ်စာ။ `TRUE` = WOW64 အောက်မှာ run နေတာ |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | မေးခွင့် |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အကန့်အသတ်နဲ့ မေးခွင့် (ရဖို့လွယ်တယ်) |
| `TRUE` | `0x1` | WOW64 (64-bit Windows ပေါ်က 32-bit process) |
| `FALSE` | `0x0` | WOW64 မဟုတ်ဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: `PROCESS_QUERY_INFORMATION`, `PROCESS_QUERY_LIMITED_INFORMATION` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အောင်မြင်ရင် `TRUE` ပြန်ပြီး အဖြေက `Wow64Process` ထဲမှာ။ ကျရင် `FALSE` + `GetLastError()` — ဥပမာ handle access မလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
BOOL wow64 = FALSE;
if (IsWow64Process(GetCurrentProcess(), &wow64))
    printf(wow64 ? "32-bit on 64-bit Windows\n"
                 : "not WOW64\n");
else
    printf("fail: %lu\n", GetLastError());
```
