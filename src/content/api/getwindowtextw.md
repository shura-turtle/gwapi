---
name: GetWindowTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ title စာသား ဖတ်တာ။ Button / textbox တွေရဲ့ စာသားလည်း ဒါနဲ့ပဲ ယူလို့ရတယ်။
why_use: >-
  User ရိုက်ထည့်တဲ့ စာသား ယူချင်ရင်၊ window title စစ်ချင်ရင် သုံးတယ်။ <b>SetWindowTextW ရဲ့ အတွဲဖက်</b> ပဲ။
related: [SetWindowTextW, GetClassNameW, FindWindowW]
pitfalls:
  - "Buffer သေးရင် စာသား ပြတ်သွားတယ်။ `nMaxCount` မှာ buffer အရွယ်အစား အတိအကျ ပေးရတယ် (အဆုံးသတ် null အပါအဝင်)။"
  - "တခြား program ရဲ့ textbox စာသားကို ဒါနဲ့ ဖတ်လို့ မရတတ်ဘူး — title ပဲ ရတယ်။"
keywords: [get window text, GetWindowTextA, title ဖတ်, စာသားယူ]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetWindowTextW(
  HWND   hWnd,
  LPWSTR lpString,
  int    nMaxCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | စာသားယူမယ့် window / control |
| lpString | <span class="sal sal-out">[out]</span> | LPWSTR | စာသား ထည့်ပေးမယ့် buffer |
| nMaxCount | <span class="sal sal-in">[in]</span> | int | Buffer ထဲ ထည့်နိုင်တဲ့ အများဆုံး စာလုံးရေ (null အပါအဝင်) |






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

ကူးထည့်လိုက်တဲ့ စာလုံးရေ (null မပါ)။ စာသားမရှိရင် ဒါမှမဟုတ် ကျရင် 0။

## Example

```c
WCHAR buf[256];
int n = GetWindowTextW(hwnd, buf, 256);
if (n > 0) wprintf(L"title: %s\n", buf);
```
