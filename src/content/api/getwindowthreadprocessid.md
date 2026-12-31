---
name: GetWindowThreadProcessId
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုကို ဘယ် process / thread က ပိုင်လဲ သိအောင် လုပ်တာ။ HWND ကနေ PID ပြောင်းတဲ့ တံတားပဲ။
why_use: >-
  Window တွေ့ပြီ၊ အခု အဲဒီ program ရဲ့ process ကို ကိုင်ချင်ရင် PID လိုတယ်။ <b>FindWindowW → ဒီ API → OpenProcess</b> ဆိုတဲ့ chain က အသုံးအများဆုံးပဲ။
related: [FindWindowW, GetForegroundWindow, EnumWindows]
pitfalls:
  - "PID မလိုရင် `lpdwProcessId` ကို `NULL` ထားလို့ရတယ်။ Thread ID ပဲ return မှာ ရမယ်။"
keywords: [window pid, process id, thread id, HWND ကနေ PID]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetWindowThreadProcessId(
  HWND    hWnd,
  LPDWORD lpdwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | စစ်မယ့် window |
| lpdwProcessId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | PID ထည့်ပေးမယ့် နေရာ။ မလိုရင် `NULL` |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

Window ပိုင် thread ရဲ့ ID။ ကျရင် 0။

## Example

```c
DWORD pid = 0;
GetWindowThreadProcessId(hwnd, &pid);
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, pid);
```
