---
name: GetClassNameW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုရဲ့ class နာမည် ဖတ်တာ။ ဥပမာ Notepad ဆို `Notepad`၊ Chrome ဆို `Chrome_WidgetWin_1` စသဖြင့်။
why_use: >-
  Window က ဘယ် program / control အမျိုးအစားလဲ ခွဲချင်ရင် သုံးတယ်။ <b>FindWindowW နဲ့ ရှာဖို့ class နာမည် အရင်သိချင်ရင်</b> ဒါနဲ့ စူးစမ်းရတယ်။
related: [FindWindowW, EnumWindows, RegisterClassExW, GetWindowTextW]
pitfalls:
  - "Class နာမည်က program version ပြောင်းရင် ပြောင်းတတ်တယ်။ မာမာထန်ထန် မှီခိုထားရင် နောက်ပိုင်း ကျိုးနိုင်တယ်။"
keywords: [class name, GetClassNameA, window class ဖတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetClassNameW(
  HWND   hWnd,
  LPWSTR lpClassName,
  int    nMaxCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | စစ်မယ့် window |
| lpClassName | <span class="sal sal-out">[out]</span> | LPWSTR | နာမည် ထည့်ပေးမယ့် buffer |
| nMaxCount | <span class="sal sal-in">[in]</span> | int | Buffer အရွယ်အစား (null အပါအဝင်) |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

ကူးထည့်တဲ့ စာလုံးရေ။ ကျရင် 0။

## Example

```c
WCHAR cls[128];
if (GetClassNameW(hwnd, cls, 128) > 0)
    wprintf(L"class: %s\n", cls);
```
