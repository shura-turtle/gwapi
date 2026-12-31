---
name: GetClipboardData
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Clipboard ထဲက data ကို format အလိုက် ဖတ်ယူတာ — Paste လုပ်တဲ့ အဆင့်ကိုယ်တိုင်ပဲ။
why_use: >-
  Copy လုပ်ထားတဲ့ စာသား/ပုံကို ကိုယ့် program ထဲ ယူဖို့။ <b>ရတဲ့ handle က Windows ပိုင်တာ — ဖတ်ပဲ ဖတ်ပြီး မဖျက်ရဘူး။</b>
related: [OpenClipboard, SetClipboardData, IsClipboardFormatAvailable]
pitfalls:
  - "Handle ကို GlobalLock နဲ့ ဖွင့်ဖတ်ပြီး GlobalUnlock ပြန်လုပ်ရတယ်။ CloseClipboard မလုပ်ခင် ကူးယူထားပါ — ပိတ်ပြီးရင် data ပျောက်နိုင်တယ်။"
  - "အဲဒီ format မရှိရင် `NULL` ပြန်တယ် — IsClipboardFormatAvailable နဲ့ အရင် စစ်တာ ပိုကောင်းတယ်။"
keywords: [clipboard ဖတ်, paste လုပ်]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE GetClipboardData(
  UINT uFormat
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uFormat | <span class="sal sal-in">[in]</span> | UINT | လိုချင်တဲ့ format။ `CF_UNICODETEXT` စသဖြင့် |

## Values

**[uFormat (CF_*) Values →](/gwapi/api/getclipboarddata/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | 32-bit အပေါင်းကိန်း |
| `HANDLE` | Windows object တစ်ခုရဲ့ handle (ဖိုင်၊ event စသဖြင့်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Data handle။ အဲဒီ format မရှိရင်/ကျရင် `NULL`။

## Example

```c
OpenClipboard(hwnd);
HANDLE h = GetClipboardData(CF_UNICODETEXT);
if (h) {
    const WCHAR* text = (const WCHAR*)GlobalLock(h);
    /* text ကို ကူးယူ/သုံး */
    GlobalUnlock(h);
}
CloseClipboard();
```


## Malicious usage

**Attacker view** — **Technique — Clipboard theft (MITRE ATT&CK T1115).** Malware က timer နဲ့ `GetClipboardData(CF_UNICODETEXT)` ကို ခဏခဏ ခေါ်ပြီး copy လုပ်သမျှ စာသား (password၊ seed phrase) ကို ခိုးယူတတ်တယ်။

**Defender view** — မသိတဲ့ process က clipboard ကို အဆက်မပြတ် ဖတ်နေတာ EDR မှာ မြင်နိုင်တယ်။

Defense — Password manager ရဲ့ auto-clear ကို ဖွင့်ထားပါ၊ seed phrase ကို clipboard ထဲ လုံးဝ မထည့်ပါနဲ့။
