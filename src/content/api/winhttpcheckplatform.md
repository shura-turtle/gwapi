---
name: WinHttpCheckPlatform
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  ဒီ Windows မှာ WinHTTP သုံးလို့ရလား စစ်တာ — အဟောင်း OS စစ်ဆေးမှုပဲ။
why_use: >-
  ခေတ်သစ် Windows အားလုံးမှာ ရနေပြီမို့ လက်တွေ့မှာ သိပ်မလိုတော့ဘူး။
related: [WinHttpOpen]
pitfalls:
  - "TRUE ပြန်တိုင်း network ရတယ်လို့ မဆိုလိုဘူး — platform support ပဲ စစ်တာ။"
keywords: [winhttp, platform စစ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCheckPlatform(void);
```

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

Support လုပ်ရင် `TRUE`၊ မလုပ်ရင် `FALSE`။

## Example

```c
if (!WinHttpCheckPlatform()) { /* no WinHTTP */ }
```
