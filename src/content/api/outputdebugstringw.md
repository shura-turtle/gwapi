---
name: OutputDebugStringW
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  စာသားတစ်ကြောင်းကို debugger ဆီ ပို့ပေးတာ။ Debugger ရဲ့ output
  window မှာ ပေါ်လာတယ်။ Console မရှိတဲ့ program တွေအတွက် log ထုတ်တဲ့
  အလွယ်ဆုံး နည်းပဲ။
why_use: >-
  Window program တွေ၊ service တွေမှာ printf သုံးလို့ မရဘူး။
  ဒီ API နဲ့ စာသား ပို့ထားရင် debugger (ဒါမှမဟုတ် DebugView လို tool)
  ကနေ ကြည့်လို့ရတယ်။ Debugger မရှိရင် စာသားက ပျောက်သွားရုံပဲ၊
  program ကို မထိခိုက်ဘူး။
related: [IsDebuggerPresent, DebugBreak, WaitForDebugEvent]
pitfalls:
  - "Debugger မတွဲထားရင် ဘာမှ မပေါ်ဘူး၊ error လည်း မကျဘူး။ “ဘာလို့ မမြင်ရတာလဲ” ဆိုရင် အရင် debugger တွဲထား/မထား စစ်။"
  - "စာသား အရှည်ကြီး ပို့ရင် ပြတ်တတ်တယ်။ တစ်ကြောင်းချင်း တိုတိုပို့၊ အဆုံးမှာ \\n ထည့်မှ နောက်ကြောင်း ဆင်းတယ်။"
  - "Release build ထဲ ကျန်ခဲ့ရင် အတွင်းအချက်အလက် ပေါက်ကြားနိုင်တယ်။ Reverse engineer တွေက ဒီစာသားတွေကို သဲလွန်စအဖြစ် သုံးကြတယ်။"
keywords: [debug log, OutputDebugStringA, DebugView, စာသားပို့]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID OutputDebugStringW(
  LPCWSTR lpOutputString
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpOutputString | LPCWSTR | ပို့မယ့် Unicode စာသား။ ဥပမာ `L"step 1 done\n"` |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `OUTPUT_DEBUG_STRING_EVENT` | `0x8 (8)` | Debugger က ရမယ့် event code |
| `DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | Exception code အဖြစ် သုံးတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး |
| `VOID` | ဘာမှ ပြန်မပေးဘူး လို့ ဆိုလိုတယ် |
| **DebugView** | Debugger မတွဲဘဲ ဒီစာသားတွေကို ဖမ်းကြည့်ပေးတဲ့ Sysinternals tool |

## Return value

ပြန်မပေးဘူး။ Debugger ရှိရင် သူ့ဆီ `OUTPUT_DEBUG_STRING_EVENT` အနေနဲ့ ရောက်သွားတယ်။

## Example

```c
WCHAR buf[128];
wsprintfW(buf, L"pid=%lu step=%d\n", GetCurrentProcessId(), step);
OutputDebugStringW(buf);
```
