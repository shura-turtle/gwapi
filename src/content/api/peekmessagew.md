---
name: PeekMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  GetMessageW လိုပဲ message ယူတာပေမယ့် မလာသေးရင် မစောင့်ဘူး — ချက်ချင်း ပြန်လာတယ်။ Game တွေလို အမြဲလှုပ်ရှားနေရတဲ့ program တွေမှာ သုံးတယ်။
why_use: >-
  Game loop က message မလာလည်း frame ဆက်ဆွဲနေရတယ်။ <b>စောင့်မနေဘဲ စစ်ကြည့်ရုံ</b> ဆိုရင် ဒီ API သုံးရတယ်။
related: [GetMessageW, TranslateMessage, DispatchMessageW]
pitfalls:
  - "`PM_REMOVE` မထည့်ရင် message က queue ထဲ ကျန်နေပြီး အတူတူပဲ ထပ်ထပ်ရနေမယ်။"
keywords: [peek message, PeekMessageA, game loop, message စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PeekMessageW(
  LPMSG lpMsg,
  HWND  hWnd,
  UINT  wMsgFilterMin,
  UINT  wMsgFilterMax,
  UINT  wRemoveMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-out">[out]</span> | LPMSG | ရလာတဲ့ message ထည့်ပေးမယ့် `MSG` struct |
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | ပုံမှန် `NULL` = ကိုယ့် thread အကုန် |
| wMsgFilterMin / Max | <span class="sal sal-in">[in]</span> | UINT | ပုံမှန် 0, 0 = အကုန် |
| wRemoveMsg | <span class="sal sal-in">[in]</span> | UINT | `PM_REMOVE` = queue ထဲက ထုတ်ပစ်၊ `PM_NOREMOVE` = ကြည့်ရုံပဲ |

## Values

**[wRemoveMsg (PM_*) Values →](/gwapi/api/peekmessagew/values/)**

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
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Message ရှိရင် သုညမဟုတ်တာ၊ မရှိရင် 0။ `WM_QUIT` ရရင် `msg.message` ကို စစ်ပြီး loop ရပ်ရတယ်။

## Example

```c
MSG msg = {0};
while (msg.message != WM_QUIT) {
    if (PeekMessageW(&msg, NULL, 0, 0, PM_REMOVE)) {
        TranslateMessage(&msg);
        DispatchMessageW(&msg);
    } else {
        /* message မရှိတဲ့အချိန် game frame ဆွဲ */
    }
}
```
