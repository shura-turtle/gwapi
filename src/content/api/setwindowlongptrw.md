---
name: SetWindowLongPtrW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ style ပြောင်းတာ၊ WndProc အစားထိုးတာ (subclassing)၊ ကိုယ့် data သိမ်းတာ။
why_use: >-
  ဆောက်ပြီးသား window ရဲ့ ပုံစံကို ပြောင်းချင်ရင်၊ ဒါမှမဟုတ် <b>control တစ်ခုရဲ့ အပြုအမူကို ကြားဝင်ပြင်ချင်ရင် (subclass)</b> ဒါပဲ လမ်းရှိတယ်။
related: [GetWindowLongPtrW, CreateWindowExW, DefWindowProcW]
pitfalls:
  - "Style ပြောင်းပြီးရင် `SetWindowPos` ကို `SWP_FRAMECHANGED` နဲ့ ခေါ်မှ အကျိုးသက်ရောက်တတ်တယ်။"
  - "Subclass လုပ်ရင် မူရင်း WndProc ကို သိမ်းထားပြီး message တွေကို ဆက်ပို့ပေးရတယ်၊ မဟုတ်ရင် window ပျက်သွားမယ်။ တခြား thread/process ရဲ့ window ကို subclass လုပ်လို့ မရဘူး။"
keywords: [subclass, style ပြောင်း, GWLP_USERDATA သိမ်း]
last_updated: "2026-12-31"
---

## Prototype

```c
LONG_PTR SetWindowLongPtrW(
  HWND     hWnd,
  int      nIndex,
  LONG_PTR dwNewLong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | ပြောင်းမယ့် window |
| nIndex | <span class="sal sal-in">[in]</span> | int | ဘယ်တန်ဖိုးကို ပြောင်းမလဲ။ `GWL_STYLE`၊ `GWLP_WNDPROC`၊ `GWLP_USERDATA` စသဖြင့် |
| dwNewLong | <span class="sal sal-in">[in]</span> | LONG_PTR | တန်ဖိုးအသစ် |

## Values

**[nIndex (GWL_*/GWLP_*) Values →](/gwapi/api/setwindowlongptrw/values/)**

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

အရင်တန်ဖိုးဟောင်းကို ပြန်ပေးတယ်။ ကျရင် 0 ပြီး `GetLastError()` စစ်ရတယ်။

## Example

```c
/* ကိုယ့် data pointer ကို window ထဲ သိမ်း */
SetWindowLongPtrW(hwnd, GWLP_USERDATA, (LONG_PTR)myData);
```


## Malicious usage

**Attacker view** — **Technique — Subclassing နဲ့ message ခိုးနားထောင်ခြင်း။** Inject လုပ်ထားတဲ့ DLL က `GWLP_WNDPROC` ကို ကိုယ့် function နဲ့ အစားထိုးလိုက်ရင် အဲဒီ window ကို လာတဲ့ keyboard/message အကုန် မြင်ရတယ်။ Banking trojan တွေက browser window ကို ဒီနည်းနဲ့ စောင့်ကြည့်ခဲ့ကြတယ်။

**Defender view** — မသိတဲ့ module တစ်ခုက WndProc ကို လဲလိုက်တာ EDR API telemetry မှာ မြင်နိုင်တယ်။

Defense — Injection ကို ကာကွယ်တာက အဓိကပါ။ ကိုယ့် app ထဲမှာ subclassing သုံးတာကတော့ ပုံမှန်ပဲ။
