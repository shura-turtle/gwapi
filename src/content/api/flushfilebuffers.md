---
name: FlushFileBuffers
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  WriteFile နဲ့ ရေးထားတာတွေကို cache ထဲမှာ မထားဘဲ disk ပေါ်
  အခုချက်ချင်း အတင်းချရေးခိုင်းတာ။
why_use: >-
  အရေးကြီးတဲ့ data — ငွေစာရင်း၊ database — မီးပျက်သွားရင်တောင်
  မပျောက်စေချင်တဲ့အခါ။ ပုံမှန်ဖိုင်တွေအတွက်တော့ မလိုဘူး။
related: [WriteFile, CreateFileW, FlushViewOfFile]
pitfalls:
  - "နှေးတယ် — disk ကို စောင့်ရတယ်။ Loop ထဲ ခဏခဏ မခေါ်နဲ့။"
  - "Handle ကို GENERIC_WRITE နဲ့ ဖွင့်ထားမှ ရတယ်။"
  - "Pipe handle ပေါ်ခေါ်ရင် client ဖတ်ပြီးတဲ့ထိ စောင့်တယ် — အဓိပ္ပာယ် မတူဘူး။"
keywords: [flush, fsync, cache, disk, durability]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FlushFileBuffers(
  HANDLE hFile
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hFile | HANDLE | CreateFileW နဲ့ ဖွင့်ထားတဲ့ဖိုင်ရဲ့ လက်မှတ်နံပါတ် (handle) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `GENERIC_WRITE` | `0x40000000` | ရေးခွင့်နဲ့ ဖွင့်ထားတဲ့ handle ဖြစ်ရမယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateFileW (NT ဆို NtCreateFile/NtOpenFile)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WriteFile(h, data, len, &written, NULL);
FlushFileBuffers(h);   /* disk ပေါ် တကယ်ရောက်မှ ဆက်လုပ် */
```
