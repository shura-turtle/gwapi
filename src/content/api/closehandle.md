---
name: CloseHandle
dll: kernel32.dll
header: handleapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  သုံးပြီးသား handle ကို Windows ဆီ ပြန်အပ်တာ။ ဖိုင် handle၊ process handle၊ thread handle —
  handle မှန်သမျှ ဒါနဲ့ပဲ ပိတ်ရတယ်။
why_use: >-
  Handle မပိတ်ရင် resource leak ဖြစ်တယ်။ ဖိုင်ဆိုရင် တခြား program က ဖွင့်မရ/ဖျက်မရ ဖြစ်နေတတ်တယ်။
  ယူထားသမျှ handle ကို သုံးပြီးရင် ပိတ်တာ အကျင့်လုပ်ရတယ်။
related: [CreateFileW, OpenProcess, ReadFile, WriteFile]
pitfalls:
  - "ပိတ်ပြီးသား handle ကို ထပ်ပိတ်တာ (double close) အန္တရာယ်ရှိတယ် — အဲဒီနံပါတ်ကို Windows က တခြား handle အတွက် ပြန်သုံးထားရင် သူများဟာ ပိတ်မိသွားနိုင်တယ်။"
  - "INVALID_HANDLE_VALUE ကို CloseHandle မခေါ်နဲ့။ CreateFileW ကျရင် အဲဒါပြန်လာတာ၊ ပိတ်စရာ handle မရှိဘူး။"
  - "GetCurrentProcess() ကရတဲ့ pseudo-handle ကို ပိတ်စရာ မလိုဘူး။"
keywords: [close, ပိတ်, handle, leak]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CloseHandle(
  HANDLE hObject
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hObject | HANDLE | ပိတ်မယ့် လက်မှတ်နံပါတ် (handle) — ဖိုင်/process/thread/mutex/event ဘာဖြစ်ဖြစ် ရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### သတိထားရမယ့် handle တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `(HANDLE)-1` | CreateFileW ကျရင် ပြန်တာ — ပိတ်စရာ မလိုဘူး |
| `NULL` | `0x0` | OpenProcess စသည် ကျရင် ပြန်တာ |
| `GetCurrentProcess()` | `(HANDLE)-1` | Pseudo handle — CloseHandle မလုပ်ရဘူး |
| `GetCurrentThread()` | `(HANDLE)-2` | Pseudo handle — CloseHandle မလုပ်ရဘူး |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Handle မမှန်ရင် / နှစ်ခါ ပိတ်ရင် ဒီ error |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hObject`** — ဖိုင် ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateFileW (NT ဆို NtCreateFile/NtOpenFile)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ handle မှားနေရင် `FALSE` + `ERROR_INVALID_HANDLE` (6)။

## Example

```c
HANDLE h = CreateFileW(L"C:\\test.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h != INVALID_HANDLE_VALUE) {
    /* ... သုံး ... */
    CloseHandle(h);
    h = INVALID_HANDLE_VALUE;  /* ထပ်မပိတ်မိအောင် မှတ်ထား */
}
```
