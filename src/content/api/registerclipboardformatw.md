---
name: RegisterClipboardFormatW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ့် program အတွက် clipboard format အသစ် နာမည်နဲ့ မှတ်ပုံတင်တာ။
why_use: >-
  စာသား/ပုံ မဟုတ်တဲ့ ကိုယ်ပိုင် data (ဥပမာ ကိုယ့် object) ကို copy/paste လုပ်ချင်ရင်။ <b>နာမည်တူရင် program တိုင်းက ID တူတူ ရတယ်။</b>
related: [SetClipboardData, GetClipboardData, IsClipboardFormatAvailable]
pitfalls:
  - "နာမည်က case မခွဲဘူး — `MyFormat` နဲ့ `myformat` က တူတူပဲ။"
  - "စံ format တွေနဲ့ မတိုက်မိအောင် program နာမည် ပါတဲ့ နာမည်မျိုး ရွေးပါ။"
keywords: [clipboard format မှတ်ပုံတင်, ကိုယ်ပိုင် format]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT RegisterClipboardFormatW(
  LPCWSTR lpszFormat
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszFormat | <span class="sal sal-in">[in]</span> | LPCWSTR | Format နာမည်။ ဥပမာ `L"MyApp.Object"` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `CF_UNICODETEXT` | `13` | Unicode စာသား (စံ format) |
| `မှတ်ပုံတင် format range` | `0xC000 – 0xFFFF` | RegisterClipboardFormatW က ပေးတဲ့ ID range |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Format ID (0xC000–0xFFFF)။ ကျရင် 0။

## Example

```c
UINT myFmt = RegisterClipboardFormatW(L"MyApp.Object");
SetClipboardData(myFmt, hMem);
```
