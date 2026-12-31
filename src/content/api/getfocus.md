---
name: GetFocus
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ့် thread မှာ ဘယ် window က keyboard focus ရနေလဲ မေးတာ။
why_use: >-
  Key နှိပ်တာ ဘယ် control ကို သွားနေလဲ သိချင်ရင်။ <b>ကိုယ့် thread အတွက်ပဲ</b> — တခြား program ရဲ့ focus ကို ဒါနဲ့ မမြင်ရဘူး။
related: [SetFocus, GetForegroundWindow]
pitfalls:
  - "တခြား program က ရှေ့မှာရှိနေရင် `NULL` ပြန်တတ်တယ် — error မဟုတ်ဘူး၊ ကိုယ့် thread မှာ focus မရှိတာပဲ။"
keywords: [focus စစ်, ဘယ် window focus]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetFocus(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_SETFOCUS` | `0x0007` | Focus ရရင် ရမယ့် message |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Focus ရနေတဲ့ window handle။ ကိုယ့် thread မှာ မရှိရင် `NULL`။

## Example

```c
HWND focused = GetFocus();
if (focused == GetDlgItem(hDlg, IDC_NAME)) { /* နာမည်ရိုက်နေတယ် */ }
```


## Malicious usage

**Attacker view** — **Technique — Keylogger context စစ်ဆေးခြင်း။** Keylogger တွေက key နှိပ်သမျှ ဖမ်းရင်း `GetForegroundWindow`/`GetFocus` နဲ့ ဘယ် app / ဘယ် textbox မှာ ရိုက်နေလဲ တွဲမှတ်တတ်တယ် — password အကွက်မှာ ရိုက်တာကို ခွဲထုတ်ဖို့ပါ။

**Defender view** — ဒီ API တစ်ခုတည်းက အန္တရာယ်မရှိဘူး။ Hook/GetAsyncKeyState နဲ့ တွဲခေါ်နေရင် သံသယရှိစရာပါ။

Defense — Password manager နဲ့ MFA သုံးပါ။
