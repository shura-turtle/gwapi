---
name: PostMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုဆီ message ကို စာတိုက်ပုံးထဲ ထည့်သလို ပို့ထားခဲ့တာ။ ပို့ပြီးတာနဲ့ ချက်ချင်း ပြန်လာတယ်၊ ဟိုဘက်က ကိုင်ပြီးတဲ့အထိ မစောင့်ဘူး။
why_use: >-
  တခြား thread / window ကို အသိပေးချင်ရင် သုံးတယ်။ <b>မစောင့်ရတော့ deadlock ဖြစ်ဖို့ နည်းတယ်</b> — SendMessageW ထက် ပိုလုံခြုံတဲ့ ရွေးချယ်မှုပဲ။
related: [SendMessageW, GetMessageW, PostQuitMessage]
pitfalls:
  - "`lParam` မှာ pointer ပို့ရင် သတိထား — ဟိုဘက်က မဖတ်ခင် ကိုယ့် data ပျောက်သွားနိုင်တယ်။ Heap မှာ ထားပြီး ဟိုဘက်က လွှတ်ပေးတဲ့ ပုံစံ သုံးရတယ်။"
  - "Queue ပြည့်နေရင် ကျတတ်တယ် (`ERROR_NOT_ENOUGH_QUOTA`)။"
keywords: [post message, PostMessageA, async message, message ပို့]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PostMessageW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | လက်ခံမယ့် window။ `HWND_BROADCAST` ဆို အကုန်လုံးဆီ |
| Msg | <span class="sal sal-in">[in]</span> | UINT | Message အမျိုးအစား။ ကိုယ်ပိုင်ဆို `WM_APP` ကနေ စသုံး |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | အတူပို့ချင်တဲ့ data နှစ်ခု |

## Values

**[Msg (WM_*) Values →](/gwapi/api/postmessagew/values/)**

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
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

Queue ထဲ ထည့်နိုင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။ ဒါက 'ပို့ထားပြီ' ပဲ ဆိုလိုတယ်၊ 'ကိုင်ပြီးပြီ' မဟုတ်ဘူး။

## Example

```c
/* တခြား thread ကနေ main window ကို အသိပေး */
PostMessageW(hwnd, WM_APP + 1, 0, 0);
```
