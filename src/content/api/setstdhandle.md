---
name: SetStdHandle
dll: kernel32.dll
header: processenv.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Process ရဲ့ standard input/output/error handle ကို တခြား handle နဲ့ လဲတယ်။
  နောက်မှ မွေးတဲ့ child process တွေက အသစ်ကို ဆက်ခံတယ်။
why_use: >-
  ကိုယ့် output ကို ဖိုင်/pipe ထဲ လွှဲတာ၊ ဒါမှမဟုတ် child process ရဲ့ output ကို pipe နဲ့ ဖမ်းဖို့ ပြင်ဆင်တာမျိုးမှာ သုံးတယ်။
related: [GetStdHandle, CreateProcessW, GetFileType]
pitfalls:
  - "CRT ရဲ့ printf/stdout က startup တုန်းက handle ကို မှတ်ထားတာ — SetStdHandle ပြီးလည်း printf က မလိုက်တတ်ဘူး။ _dup2/freopen_s လိုတယ်။"
  - "Child က ဆက်ခံဖို့ handle က inheritable ဖြစ်ရတယ် (SECURITY_ATTRIBUTES bInheritHandle = TRUE)။"
keywords: [console, redirect, stdin, stdout, handle လဲ]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetStdHandle(
  DWORD  nStdHandle,
  HANDLE hHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nStdHandle | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် standard handle ကို လဲမလဲ (`STD_OUTPUT_HANDLE` စသည်) |
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | အစားထိုးမယ့် handle အသစ် (ဖိုင်/pipe/console) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nStdHandle တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `STD_INPUT_HANDLE` | `-10 (0xFFFFFFF6)` | Keyboard input (stdin) |
| `STD_OUTPUT_HANDLE` | `-11 (0xFFFFFFF5)` | Screen output (stdout) |
| `STD_ERROR_HANDLE` | `-12 (0xFFFFFFF4)` | Error output (stderr) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — `GetLastError()` နဲ့ စစ်။

## Example

```c
HANDLE hFile = CreateFileW(L"out.txt", GENERIC_WRITE,
    FILE_SHARE_READ, NULL, CREATE_ALWAYS,
    FILE_ATTRIBUTE_NORMAL, NULL);
SetStdHandle(STD_OUTPUT_HANDLE, hFile);  /* stdout -> file */
```
