---
name: RegisterClassExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ပုံစံ (class) တစ်ခုကို Windows ဆီ မှတ်ပုံတင်တာ။ 'ဒီပုံစံ window လာရင် ဒီ WndProc ကို ခေါ်ပါ' လို့ ကြိုပြောထားတဲ့ သဘောပဲ။
why_use: >-
  CreateWindowExW က class နာမည်နဲ့ ဆောက်တာမို့ <b>ပုံစံကို အရင် မှတ်ပုံတင်ရတယ်</b>။ ဒီအဆင့် ကျော်လို့ မရဘူး — message loop chain ရဲ့ ပထမဆုံး အဆင့်ပဲ။
related: [CreateWindowExW, DefWindowProcW, LoadCursorW, LoadIconW]
pitfalls:
  - "`cbSize` ကို `sizeof(WNDCLASSEXW)` မထားရင် ကျတယ်။ Beginner အမှားအများဆုံးနေရာ။"
  - "Class နာမည် တူတာ နှစ်ခါ မှတ်ပုံတင်ရင် ဒုတိယအကြိမ် ကျတယ် (`ERROR_CLASS_ALREADY_EXISTS`)။"
keywords: [register class, window class, RegisterClassExA, WNDCLASSEXW, ပုံစံမှတ်ပုံတင်]
last_updated: "2026-12-30"
---

## Prototype

```c
ATOM RegisterClassExW(
  const WNDCLASSEXW *lpwcx
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpwcx | <span class="sal sal-in">[in]</span> | const WNDCLASSEXW * | ပုံစံအချက်အလက်တွေ ထည့်ထားတဲ့ struct။ အရေးကြီးဆုံးက `lpfnWndProc` (message ကိုင်မယ့် function) နဲ့ `lpszClassName` (နာမည်) |

## Values

**[WNDCLASSEXW.style (CS_*) Values →](/gwapi/api/registerclassexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ATOM` | စာသားကို ကိုယ်စားပြုတဲ့ 16-bit နံပါတ် — window class နာမည်တွေမှာ သုံးတယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

အောင်မြင်ရင် ATOM တန်ဖိုး (သုညမဟုတ်တာ)၊ ကျရင် 0။ `cbSize` မှားတာ၊ နာမည်ထပ်တာ အဖြစ်များတယ်။

## Example

```c
WNDCLASSEXW wc = {0};
wc.cbSize        = sizeof(wc);
wc.lpfnWndProc   = WndProc;
wc.hInstance     = hInstance;
wc.lpszClassName = L"MyClass";
wc.hCursor       = LoadCursorW(NULL, IDC_ARROW);
if (!RegisterClassExW(&wc)) return 1;
```
