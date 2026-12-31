---
name: GetStartupInfoW
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process စတင်တုန်းက ပေးခဲ့တဲ့ STARTUPINFO အချက်အလက် (window ပြမပြ၊ std handle တွေ) ကို ပြန်မေးတာ။
why_use: >-
  ကိုယ့်ကို ဘယ်လိုစခဲ့လဲ သိချင်တဲ့အခါ — ဥပမာ window ဖျောက်ထားလား၊ handle တွေ redirect လုပ်ထားလား စစ်ဖို့။
related: [CreateProcessW, GetCommandLineW, GetStdHandle]
pitfalls:
  - "ခေါ်ခင် `cb` အကွက်ကို struct အရွယ်အစားနဲ့ ဖြည့်ထားရမယ်။"
  - "ပြန်ရတဲ့ handle တွေက ကိုယ့်ပိုင် မဟုတ်ဘူး — ပိတ်ဖို့ မလိုဘူး။"
keywords: [startup info, STARTUPINFO, GetStartupInfoA]
last_updated: "2026-12-31"
---

## Prototype

```c
VOID GetStartupInfoW(
  LPSTARTUPINFOW lpStartupInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpStartupInfo | <span class="sal sal-out">[out]</span> | LPSTARTUPINFOW | အဖြေထည့်ပေးမယ့် `STARTUPINFOW` ရဲ့ လိပ်စာ (`cb` ကြိုဖြည့်ထား) |

## Values

**[dwFlags, wShowWindow Values →](/gwapi/api/getstartupinfow/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPSTARTUPINFOW` | STARTUPINFOW struct ရဲ့ လိပ်စာ — process စတင်ပုံ အချက်အလက် ထည့်ပေးတယ် |

## Return value

ဘာမှ ပြန်မပေးဘူး (`VOID`) — အဖြေက struct ထဲမှာ။

## Example

```c
STARTUPINFOW si = { sizeof(si) };
GetStartupInfoW(&si);
if (si.dwFlags & STARTF_USESHOWWINDOW) printf("show: %u\n", si.wShowWindow);
```

## Malicious usage

**Attacker view** — Window ဖျောက်ပြီး (SW_HIDE) စထားတဲ့ process က သံသယဖြစ်စရာ လက္ခဏာတစ်ခု ဖြစ်နိုင်တယ် — malware က မမြင်ရအောင် ဒီလိုစတတ်တယ်။ ဒါပေမယ့် service/helper program တွေလည်း ပုံမှန် သုံးတယ်။

**Defender view** — Defense — window ဖျောက်ထားတာတစ်ခုတည်းနဲ့ မဆုံးဖြတ်ဘဲ parent process နဲ့ command line တွဲကြည့်ပါ။
