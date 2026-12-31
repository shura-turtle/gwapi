---
name: GetHandleInformation
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Handle ရဲ့ flag တွေ ဖတ်ပေးတာ — inherit ရလား၊ ပိတ်ကာထားလား ဆိုတာ။
why_use: >-
  SetHandleInformation နဲ့ ပြင်ပြီးသား မှန်မမှန် စစ်ဖို့၊ ဒါမှမဟုတ် သူများပေးတဲ့ handle ရဲ့ အခြေအနေ သိဖို့။
related: [SetHandleInformation, DuplicateHandle, CloseHandle]
pitfalls:
  - "ဒါက flag ပဲ ပြောတယ် — handle က ဘာအမျိုးအစားလဲ၊ access ဘယ်လောက်ရှိလဲ မပြောဘူး။ အမျိုးအစားဆို GetFileType၊ အသေးစိတ်ဆို NtQueryObject (undocumented)။"
  - "ပိတ်ပြီးသား handle နဲ့ ခေါ်ရင် ERROR_INVALID_HANDLE (6) ကျတယ်။"
keywords: [handle flag, inherit, စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetHandleInformation(
  HANDLE  hObject,
  LPDWORD lpdwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | HANDLE | စစ်မယ့် handle |
| lpdwFlags | <span class="sal sal-out">[out]</span> | LPDWORD | အဖြေ flag တွေ ရေးပေးမယ့် နေရာ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### HANDLE_FLAG_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `HANDLE_FLAG_INHERIT` | `0x00000001` | Child process က ဒီ handle ကို အမွေဆက်ခံ ရတယ် |
| `HANDLE_FLAG_PROTECT_FROM_CLOSE` | `0x00000002` | CloseHandle ခေါ်ရင် exception တက်တယ် — ပိတ်လို့မရအောင် ကာထားတာ |

| Error | Hex | အဓိပ္ပာယ် |
|---|---|---|
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Handle မမှန်ဘူး / ပိတ်ပြီးသား |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေ ရေးပေးဖို့ |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE` + lpdwFlags မှာ flag တွေ။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD flags = 0;
if (GetHandleInformation(hFile, &flags))
    printf("inherit=%d\n", (flags & HANDLE_FLAG_INHERIT) != 0);
```
