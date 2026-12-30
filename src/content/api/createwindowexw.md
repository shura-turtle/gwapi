---
name: CreateWindowExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window အစစ်တစ်ခု ဆောက်ပေးတာ။ Button၊ textbox၊ ကိုယ့်ရဲ့ main window — အကုန်လုံးက ဒီ API နဲ့ပဲ မွေးလာတယ်။ ဒါပေမယ့် window ပုံစံ (class) ကို အရင် မှတ်ပုံတင်ထားရတယ်။
why_use: >-
  Windows program ဆိုတာ window တွေနဲ့ တည်ဆောက်ထားတာ။ <b>RegisterClassExW</b> နဲ့ ပုံစံမှတ်ပုံတင်၊ ဒီ API နဲ့ အစစ်ဆောက်၊ ပြီးမှ message loop နဲ့ အသက်သွင်းရတယ်။
related: [RegisterClassExW, ShowWindow, DestroyWindow, DefWindowProcW]
pitfalls:
  - "ဆောက်ပြီးရုံနဲ့ window က မပေါ်သေးဘူး။ `WS_VISIBLE` မပါရင် ShowWindow ထပ်ခေါ်ရတယ်။"
  - "Class နာမည် မှားရင် ဒါမှမဟုတ် RegisterClassExW မလုပ်ရသေးရင် `NULL` ပြန်တယ်။"
keywords: [window ဆောက်, create window, CreateWindowExA, HWND, window အသစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND CreateWindowExW(
  DWORD     dwExStyle,
  LPCWSTR   lpClassName,
  LPCWSTR   lpWindowName,
  DWORD     dwStyle,
  int       X,
  int       Y,
  int       nWidth,
  int       nHeight,
  HWND      hWndParent,
  HMENU     hMenu,
  HINSTANCE hInstance,
  LPVOID    lpParam
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| dwExStyle | DWORD | အပို style။ ပုံမှန် 0။ ဥပမာ `WS_EX_TOPMOST` = အမြဲ အပေါ်ဆုံး |
| lpClassName | LPCWSTR | မှတ်ပုံတင်ထားတဲ့ class နာမည်။ ဒါမှမဟုတ် `L"BUTTON"` လို built-in class |
| lpWindowName | LPCWSTR | Window title စာသား |
| dwStyle | DWORD | ပုံစံ။ Main window ဆို `WS_OVERLAPPEDWINDOW` |
| X / Y | int | ဘယ်နေရာမှာ ပေါ်မလဲ။ `CW_USEDEFAULT` ဆို Windows က ရွေးပေးတယ် |
| nWidth / nHeight | int | အကျယ် / အမြင့် (pixel) |
| hWndParent | HWND | မိဘ window။ Main window ဆို `NULL` |
| hMenu | HMENU | Menu ဒါမှမဟုတ် child control ရဲ့ ID |
| hInstance | HINSTANCE | Program ရဲ့ instance လက်မှတ်နံပါတ် (handle) (WinMain က ရတာ) |
| lpParam | LPVOID | `WM_CREATE` နဲ့အတူ ပို့ချင်တဲ့ data။ ပုံမှန် `NULL` |

## တန်ဖိုးများ

**[dwStyle (WS_*), dwExStyle တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/createwindowexw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWndParent`** — window ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hMenu`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`hInstance`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `HMENU` | Menu ရဲ့ လက်မှတ်နံပါတ် |
| `HINSTANCE` | Program/DLL ရဲ့ လက်မှတ်နံပါတ် — HMODULE နဲ့ အတူတူပဲ |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် window handle (`HWND`)၊ ကျရင် `NULL`။ အများဆုံး အကြောင်းက class နာမည် မှားတာ ဒါမှမဟုတ် WndProc ထဲမှာ `WM_CREATE` ကို -1 ပြန်လိုက်တာ။

## Example

```c
HWND hwnd = CreateWindowExW(0, L"MyClass", L"ကျွန်တော့် Window",
    WS_OVERLAPPEDWINDOW, CW_USEDEFAULT, CW_USEDEFAULT,
    800, 600, NULL, NULL, hInstance, NULL);
if (!hwnd) return 1;
ShowWindow(hwnd, SW_SHOW);
```
