---
name: GetWindowLongPtrW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ style၊ WndProc လိပ်စာ၊ ကိုယ်ထည့်ထားတဲ့ data စတဲ့ အတွင်းတန်ဖိုးတွေ ဖတ်တာ။
why_use: >-
  Window တစ်ခုက ဘယ် style နဲ့ ဆောက်ထားလဲ သိချင်ရင်၊ ဒါမှမဟုတ် <b>ကိုယ်သိမ်းထားတဲ့ pointer ကို ပြန်ထုတ်ချင်ရင်</b> ဒါကို သုံးရတယ်။
related: [SetWindowLongPtrW, CreateWindowExW, GetWindowThreadProcessId]
pitfalls:
  - "ကျရင် 0 ပြန်ပေမယ့် တန်ဖိုးကိုယ်တိုင်က 0 ဖြစ်နေနိုင်တယ် — မခေါ်ခင် `SetLastError(0)` လုပ်ပြီး စစ်ရတယ်။"
  - "32-bit ခေတ်က `GetWindowLongW` က pointer တန်ဖိုးတွေကို ဖြတ်ပစ်တယ်။ Ptr ပါတဲ့ ဒီဟာကိုပဲ သုံးပါ။"
keywords: [window style ဖတ်, GWLP_USERDATA, WndProc လိပ်စာ]
last_updated: "2026-12-31"
---

## Prototype

```c
LONG_PTR GetWindowLongPtrW(
  HWND hWnd,
  int  nIndex
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ဖတ်မယ့် window |
| nIndex | <span class="sal sal-in">[in]</span> | int | ဘယ်တန်ဖိုးကို ဖတ်မလဲ။ `GWL_STYLE`၊ `GWLP_USERDATA` စသဖြင့် |

## Values

**[nIndex (GWL_*/GWLP_*) Values →](/gwapi/api/getwindowlongptrw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `LONG_PTR` | Pointer နဲ့ အရွယ်တူ ကိန်း (64-bit Windows မှာ 64-bit) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

တောင်းတဲ့ တန်ဖိုး။ ကျရင် 0 ပြီး `GetLastError()` စစ်ရတယ် (အပေါ်က သတိပေးချက်ကြည့်)။

## Example

```c
LONG_PTR style = GetWindowLongPtrW(hwnd, GWL_STYLE);
if (style & WS_VISIBLE) { /* ပေါ်နေတယ် */ }
```


## Malicious usage

**Attacker view** — **Technique — Window subclassing ပြင်ဆင်မှု။** တိုက်ခိုက်သူက တခြား program ရဲ့ window မှာ `GWLP_WNDPROC` ကို ဖတ်ပြီး မူရင်း WndProc ကို သိမ်းထားကာ SetWindowLongPtrW နဲ့ ကိုယ့် function ကို အစားထိုးတတ်တယ်။ Message အကုန် ကြားဝင်မြင်ရလို့ keylogging ပုံစံ ဖြစ်သွားတယ် (ကိုယ့် process ထဲမှာပဲ အလုပ်လုပ်တာမို့ အများအားဖြင့် injection နဲ့ တွဲသုံးတယ်)။

**Defender view** — EDR မှာ မသိတဲ့ DLL က `GetWindowLongPtrW`/`SetWindowLongPtrW` ကို `GWLP_WNDPROC` နဲ့ တွဲခေါ်တာ စောင့်ကြည့်နိုင်တယ်။

Defense — Process injection ကို အရင်ကာကွယ်ပါ (EDR၊ code signing စစ်ဆေးမှု)။ Subclassing ကိုယ်တိုင်က ပုံမှန် UI နည်းပညာမို့ context နဲ့ တွဲကြည့်ရတယ်။
