---
name: SendMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုဆီ message ပို့ပြီး ဟိုဘက်က ကိုင်ပြီးတဲ့အထိ စောင့်တာ။ ရလဒ်ကိုလည်း ချက်ချင်း ပြန်ရတယ်။ PostMessageW နဲ့ ဆန့်ကျင်ဘက်ပဲ။
why_use: >-
  Button ကို click လုပ်ခိုင်းတာ၊ textbox စာသား ယူတာလို <b>ရလဒ်ချက်ချင်း လိုတဲ့</b> အလုပ်တွေမှာ သုံးတယ်။
related: [PostMessageW, DispatchMessageW, SetWindowTextW]
pitfalls:
  - "တခြား thread ရဲ့ window ကို ပို့ပြီး ဟိုဘက်က ကိုယ့်ကို ပြန်စောင့်နေရင် <b>deadlock</b> ဖြစ်ပြီး နှစ်ခုလုံး ရပ်ကုန်မယ်။ မသေချာရင် PostMessageW သုံး။"
keywords: [send message, SendMessageA, sync message, message ပို့စောင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT SendMessageW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | လက်ခံမယ့် window |
| Msg | <span class="sal sal-in">[in]</span> | UINT | Message အမျိုးအစား။ ဥပမာ `WM_SETTEXT`၊ `BM_CLICK` |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | အတူပို့ချင်တဲ့ data နှစ်ခု |

## Values

**[Msg (WM_*) Values →](/gwapi/api/sendmessagew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `WPARAM` | Window message နဲ့ တွဲပါတဲ့ ပထမ အချက်အလက်ကိန်း။ အဓိပ္ပာယ်က message အမျိုးအစားပေါ် မူတည်တယ် |
| `LPARAM` | Window message နဲ့ တွဲပါတဲ့ ဒုတိယ အချက်အလက်ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်က message ပေါ် မူတည်တယ် |
| `LRESULT` | Window procedure က ပြန်ပေးတဲ့ အဖြေကိန်း |

## Return value

WndProc က ပြန်ပေးတဲ့ တန်ဖိုး။ Message ပေါ်မူတည်တယ်။

## Example

```c
/* Button ကို program ကနေ click လုပ်ခိုင်း */
SendMessageW(hButton, BM_CLICK, 0, 0);
```
