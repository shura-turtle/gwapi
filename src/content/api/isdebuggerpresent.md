---
name: IsDebuggerPresent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ကို debugger တစ်ခု တွဲထားလား ဆိုတာ စစ်ပေးတာ။
  တွဲထားရင် TRUE၊ မတွဲရင် FALSE ပြန်တယ်။
why_use: >-
  Debug လုပ်နေတုန်းပဲ အလုပ်လုပ်စေချင်တဲ့ code (log အပို ထုတ်တာ၊
  DebugBreak ခေါ်တာ) တွေကို ခွဲခြားဖို့ သုံးတယ်။ တစ်ဖက်မှာလည်း
  program တွေက သူတို့ကို debug လုပ်နေလား စစ်တဲ့ anti-debug နည်းတစ်ခုအနေနဲ့
  သုံးကြတယ် — reverse engineer တွေ အရင်ဆုံး တွေ့ရတဲ့ စစ်ဆေးချက်ပဲ။
related: [CheckRemoteDebuggerPresent, DebugBreak, OutputDebugStringW]
pitfalls:
  - "အတွင်းပိုင်းမှာ PEB (Process Environment Block) ထဲက BeingDebugged flag ကိုပဲ ဖတ်တာ။ အဲဒီ byte ကို 0 ပြန်လုပ်လိုက်ရင် ဒီစစ်ဆေးချက် လှည့်စားလို့ ရတယ် — လုံခြုံရေး အကာအကွယ်အဖြစ် အားကိုးလို့ မရဘူး။"
  - "ကိုယ့် process အတွက်ပဲ စစ်လို့ရတယ်။ တခြား process အတွက်ဆို CheckRemoteDebuggerPresent သုံး။"
keywords: [anti-debug, debugger စစ်, BeingDebugged, PEB]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsDebuggerPresent(
  VOID
);
```

## Parameter များ

Parameter မရှိဘူး။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | Debugger ရှိနေတယ် |
| `FALSE` | `0x0` | Debugger မရှိ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **PEB** | Process Environment Block — process တိုင်းရဲ့ memory ထဲမှာ Windows က ထားပေးတဲ့ အချက်အလက် struct။ Debugger တွဲထားလား ဆိုတဲ့ flag လည်း ဒီထဲမှာ ရှိတယ် |
| **Anti-debug** | Program က သူ့ကို debug/reverse လုပ်နေလား စစ်ပြီး အပြုအမူ ပြောင်းတဲ့ နည်းတွေ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ ဒီမှာတော့ `TRUE` = debugger ရှိတယ် |
| `VOID` | ဘာမှ မပေးဘူး လို့ ဆိုလိုတယ် |

## Return value

Debugger တွဲထားရင် `TRUE` (0 မဟုတ်)၊ မတွဲရင် `FALSE` (0)။ Error ဆိုတာ မရှိသလောက်ပဲ။

## Example

```c
if (IsDebuggerPresent()) {
    OutputDebugStringW(L"debugger တွဲထားတယ်\n");
} else {
    /* ပုံမှန် run နေတာ */
}
```
