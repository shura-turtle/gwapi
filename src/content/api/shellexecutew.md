---
name: ShellExecuteW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်တစ်ခု၊ folder တစ်ခု၊ URL တစ်ခုကို Windows Shell ကို ဖွင့်ခိုင်းတာ။
  Double-click လုပ်သလိုပဲ — exe ဆို run တယ်၊ .txt ဆို သက်ဆိုင်ရာ
  program နဲ့ ဖွင့်တယ်၊ URL ဆို browser ပွင့်တယ်။
why_use: >-
  “ဒီဖိုင်ကို ဖွင့်ပေး” လို့ ပြောရုံပဲ၊ ဘယ် program နဲ့ ဖွင့်ရမလဲ
  Windows ကိုယ်တိုင် ရွေးပေးတယ်။ CreateProcessW ထက် လွယ်ပေမယ့်
  ထိန်းချုပ်ခွင့် နည်းတယ် — child handle မရဘူး၊ ပြီးတဲ့အထိ စောင့်လို့မရဘူး။
related: [ShellExecuteExW, CreateProcessW]
pitfalls:
  - "Return value က handle မဟုတ်ဘူး။ 32 ထက် ကြီးရင် အောင်မြင်၊ 32 နဲ့ အောက်ဆိုရင် error code (ဥပမာ SE_ERR_FNF = 2 ဖိုင်မတွေ့)။ ဒီ စည်းမျဉ်းဟောင်းကို မမေ့နဲ့။"
  - "ခေါ်တဲ့ thread မှာ COM ကို initialize လုပ်ထားဖို့ Microsoft က အကြံပေးတယ် (CoInitializeEx)။ မလုပ်ထားရင် တချို့ shell extension တွေ အလုပ်မလုပ်တာ ဖြစ်နိုင်တယ်။"
  - "စောင့်ချင်တာ၊ handle လိုချင်တာဆိုရင် ShellExecuteExW ကို SEE_MASK_NOCLOSEPROCESS နဲ့ သုံး။"
keywords: [shell, ဖိုင်ဖွင့်, URL ဖွင့်, ShellExecuteA, double click]
last_updated: "2026-12-30"
---

## Prototype

```c
HINSTANCE ShellExecuteW(
  HWND    hwnd,
  LPCWSTR lpOperation,
  LPCWSTR lpFile,
  LPCWSTR lpParameters,
  LPCWSTR lpDirectory,
  INT     nShowCmd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hwnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | ပိုင်ရှင် window။ မရှိရင် `NULL` |
| lpOperation | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ဘာလုပ်မလဲ — `L"open"` (ပုံမှန်)၊ `L"edit"`၊ `L"print"`၊ `L"explore"`၊ `L"runas"` (admin အဖြစ် run)။ `NULL` ဆိုရင် ပုံမှန် verb |
| lpFile | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်မယ့် ဖိုင် / folder / URL လမ်းကြောင်း |
| lpParameters | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | exe ဆိုရင် ပေးမယ့် command line argument တွေ။ မလိုရင် `NULL` |
| lpDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Working directory။ မလိုရင် `NULL` |
| nShowCmd | <span class="sal sal-in">[in]</span> | INT | Window ပြပုံ — ပုံမှန် `SW_SHOWNORMAL` (1) |

## Values

**[lpOperation, nShowCmd (SW_*), Return value Values →](/gwapi/api/shellexecutew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Shell** | Windows Explorer နဲ့ သူ့ရဲ့ ဖိုင်ဖွင့်/စီမံတဲ့ စနစ်။ Double-click လုပ်ရင် ဘာနဲ့ ဖွင့်ရမလဲ သိတာ ဒီစနစ်ပဲ |
| **Verb** | ဖိုင်တစ်ခုအပေါ် လုပ်နိုင်တဲ့ လုပ်ဆောင်ချက် နာမည် — open, edit, print စသဖြင့်။ Right-click menu ထဲက စာရင်းနဲ့ အတူတူပဲ |
| `HINSTANCE` | ပုံမှန်အားဖြင့် module handle အမျိုးအစား။ ဒီ API မှာတော့ အောင်မြင်/ကျရှုံး ပြောတဲ့ တန်ဖိုးအနေနဲ့ပဲ သုံးတယ် |
| `HWND` | Window ရဲ့ handle |
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `INT` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

32 ထက် ကြီးတဲ့ တန်ဖိုးဆိုရင် အောင်မြင်။ 32 နဲ့ အောက်ဆိုရင် error — `SE_ERR_FNF` (2) ဖိုင်မတွေ့၊ `SE_ERR_ACCESSDENIED` (5) အခွင့်မရှိ၊ `SE_ERR_NOASSOC` (31) ဖွင့်မယ့် program မရှိ။

## Example

```c
/* URL ကို browser နဲ့ ဖွင့် */
HINSTANCE r = ShellExecuteW(NULL, L"open",
    L"https://example.com", NULL, NULL, SW_SHOWNORMAL);
if ((INT_PTR)r <= 32)
    printf("ဖွင့်မရဘူး: %d\n", (int)(INT_PTR)r);

/* notepad နဲ့ ဖိုင်ဖွင့် */
ShellExecuteW(NULL, L"open", L"notepad.exe",
              L"C:\\test.txt", NULL, SW_SHOWNORMAL);
```

## Malicious usage

**Attacker view** — ဖိုင်တစ်ခု/URL တစ်ခုကို သက်ဆိုင်ရာ program နဲ့ ဖွင့်ပေးတဲ့ API ဖြစ်လို့ malware က နောက်ထပ် payload ကို run စေတဲ့ နေရာမှာ သုံးတယ်။ Windows ရဲ့ ကိုယ်ပိုင် program (LOLBin) တွေကို ကြားခံသုံးပြီး ကိုယ့် code ကို run စေတာမျိုးလည်း ရှိတယ် (System Binary Proxy Execution, T1218)၊ user ကို လှည့်စားပြီး ဖွင့်မိစေတဲ့ မှတ်တမ်းနဲ့လည်း ဆက်စပ်တယ် (User Execution, T1204)။

**Defender view** — Sysmon Event 1 (ProcessCreate) မှာ parent process ထူးဆန်းတာ၊ Office/browser ကနေ shell ဒါမှမဟုတ် script host တွေ မွေးလာတာမျိုးပါ။

Defense — AppLocker/WDAC နဲ့ run ခွင့်ရှိတဲ့ program ကို ကန့်သတ်ပြီး LOLBin အသုံးပြုမှုကို စောင့်ကြည့်ပါ။
