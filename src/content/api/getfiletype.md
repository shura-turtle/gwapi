---
name: GetFileType
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Handle က ဘာအမျိုးအစားလဲ ပြောပေးတာ — disk ဖိုင်လား၊ console လား၊ pipe လား ဆိုတာ။
why_use: >-
  Stdout က console ကို သွားတာလား၊ ဖိုင်ထဲ redirect လုပ်ထားတာလား ခွဲဖို့ အသုံးများတယ်။ အရောင်စာသား ထုတ်မထုတ် ဆုံးဖြတ်တာမျိုး။
related: [CreateFileW, GetStdHandle, ReadFile, CloseHandle]
pitfalls:
  - "FILE_TYPE_UNKNOWN (0) ပြန်လာတိုင်း error မဟုတ်ဘူး — GetLastError() က NO_ERROR (0) ဆိုရင် တကယ် အမျိုးအစား မသိတာ၊ တခြားကိန်းဆိုမှ error။ ခေါ်ခင် SetLastError(0) လုပ်ထား။"
  - "FILE_TYPE_REMOTE (0x8000) က သီးသန့်အမျိုးအစား မဟုတ်ဘူး၊ တခြားတန်ဖိုးနဲ့ OR တွဲလာတဲ့ flag။ ဥပမာ 0x8001 = remote disk ဖိုင်။"
keywords: [file type, console, redirect, pipe]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetFileType(
  HANDLE hFile
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hFile | HANDLE | စစ်မယ့် handle (ဖိုင်/pipe/console) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### FILE_TYPE_* တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `FILE_TYPE_UNKNOWN` | `0x0000 (0)` | မသိဘူး (ဒါမှမဟုတ် error — GetLastError စစ်) |
| `FILE_TYPE_DISK` | `0x0001 (1)` | Disk ဖိုင် |
| `FILE_TYPE_CHAR` | `0x0002 (2)` | Character device — console, printer, serial port |
| `FILE_TYPE_PIPE` | `0x0003 (3)` | Pipe (named/anonymous) ဒါမှမဟုတ် socket လို |
| `FILE_TYPE_REMOTE` | `0x8000` | Flag — network ပေါ်က ဟာ (တခြားတန်ဖိုးနဲ့ OR တွဲ) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| **Redirect** | Output ကို console အစား ဖိုင်/pipe ထဲ လွှဲထားတာ (ဥပမာ `app.exe > out.txt`) |

## Return value

`FILE_TYPE_*` တန်ဖိုး ပြန်တယ်။ `FILE_TYPE_UNKNOWN` + `GetLastError() != 0` ဆိုမှ ကျတာ။

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
DWORD t = GetFileType(hOut);
if (t == FILE_TYPE_CHAR) printf("console - colors OK\n");
else if (t == FILE_TYPE_DISK) printf("redirected to file\n");
else if (t == FILE_TYPE_PIPE) printf("piped\n");
```
