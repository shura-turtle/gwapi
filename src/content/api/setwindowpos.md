---
name: SetWindowPos
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ နေရာ၊ အရွယ်အစားနဲ့ အပေါ်အောက် အစဉ် (z-order) ကို တစ်ခါတည်း ပြောင်းတာ။ အမြဲအပေါ်ဆုံးမှာ ထားချင်ရင်လည်း ဒါပဲ သုံးရတယ်။
why_use: >-
  MoveWindow က နေရာနဲ့ အရွယ်ပဲ ရတယ်။ <b>Topmost လုပ်တာ၊ ပြ/ဖျောက်တာ၊ focus မယူဘဲ ရွှေ့တာ</b> တွေပါ လိုရင် ဒီ API ကို သုံးရတယ်။
related: [MoveWindow, ShowWindow, SetForegroundWindow, CreateWindowExW]
pitfalls:
  - "`uFlags` မှာ `SWP_NOMOVE` / `SWP_NOSIZE` မပါရင် X/Y/cx/cy ကို တကယ် သုံးသွားမယ် — မပြောင်းချင်တဲ့ တန်ဖိုးကို flag နဲ့ ပိတ်ထား။"
  - "Topmost ကနေ ပြန်ချချင်ရင် hWndInsertAfter နေရာမှာ `HWND_NOTOPMOST` ပေးရတယ်၊ `HWND_TOP` ပေးရုံနဲ့ topmost မပြုတ်ဘူး။"
keywords: [window ရွှေ့, topmost, z-order, SWP_NOSIZE, အမြဲအပေါ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetWindowPos(
  HWND hWnd,
  HWND hWndInsertAfter,
  int  X,
  int  Y,
  int  cx,
  int  cy,
  UINT uFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ပြောင်းမယ့် window |
| hWndInsertAfter | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | ဘယ် window ရဲ့ နောက်မှာ ထားမလဲ။ ဒါမှမဟုတ် `HWND_TOP` / `HWND_TOPMOST` စသဖြင့် |
| X / Y | <span class="sal sal-in">[in]</span> | int | နေရာအသစ် (မိဘ window / screen ကို အခြေခံ) |
| cx / cy | <span class="sal sal-in">[in]</span> | int | အကျယ် / အမြင့် အသစ် (pixel) |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | ဘာတွေ ပြောင်းမယ်/မပြောင်းဘူး ဆိုတဲ့ flag များ။ `SWP_NOMOVE`၊ `SWP_NOSIZE` စသဖြင့် `|` နဲ့တွဲ |

## Values

**[uFlags (SWP_*), hWndInsertAfter Values →](/gwapi/api/setwindowpos/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hWndInsertAfter`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0 ပြီး `GetLastError()` စစ်ရတယ်။

## Example

```c
/* အမြဲအပေါ်ဆုံးထား၊ နေရာနဲ့အရွယ် မပြောင်း */
SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0,
             SWP_NOMOVE | SWP_NOSIZE);
```


## Malicious usage

**Attacker view** — **Technique — UI overlay / clickjacking ပုံစံ။** Malware က ကိုယ့် window ကို `HWND_TOPMOST` နဲ့ အမြဲအပေါ်ဆုံးထားပြီး bank/login window အပေါ်မှာ အတု form အုပ်ပြတတ်တယ်။ User က အစစ်ထင်ပြီး password ရိုက်မိတယ်။

**Defender view** — မသိတဲ့ process တစ်ခုရဲ့ window က topmost ဖြစ်ပြီး တခြား app ရဲ့ login နေရာကို အုပ်နေရင် သံသယရှိစရာပါ။ EDR မှာ `SetWindowPos` ကို `HWND_TOPMOST` နဲ့ ခေါ်တာကို စောင့်ကြည့်နိုင်တယ်။

Defense — Password manager က domain မတူရင် auto-fill မလုပ်တာကို အားကိုးပါ၊ သံသယရှိရင် Alt+Tab နဲ့ window အစစ်ကို စစ်ပါ။
