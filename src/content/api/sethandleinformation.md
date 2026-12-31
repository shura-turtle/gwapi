---
name: SetHandleInformation
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Handle ရဲ့ flag တွေ ပြင်ပေးတာ — child process ကို အမွေပေးမလား၊ ပိတ်လို့မရအောင် ကာထားမလား ဆိုတာ။
why_use: >-
  Child process ဆောက်တဲ့အခါ handle တွေ မလိုအပ်ဘဲ ပါသွားရင် ဖိုင်ပိတ်မရ၊ pipe မပြတ်တဲ့ ပြဿနာ ဖြစ်တတ်တယ်။ မပေးချင်တဲ့ handle ကို INHERIT ဖြုတ်ထားဖို့ သုံးတယ်။
related: [GetHandleInformation, DuplicateHandle, CreateProcessW, CloseHandle]
pitfalls:
  - "dwMask မှာ ပြင်ချင်တဲ့ flag bit ပဲ ထည့်၊ dwFlags မှာ လိုချင်တဲ့ တန်ဖိုး ထည့်။ Mask မှာ မပါတဲ့ bit က မပြောင်းဘူး။"
  - "PROTECT_FROM_CLOSE ထားထားတဲ့ handle ကို CloseHandle ခေါ်မိရင် program crash (exception) ဖြစ်နိုင်တယ်။ ကိုယ့်ကိုယ်ကို ကာကွယ်ဖို့ပဲ သုံး။"
  - "Pseudo-handle (GetCurrentProcess) နဲ့ သုံးလို့မရဘူး။"
keywords: [inherit, အမွေ, handle flag, child process]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetHandleInformation(
  HANDLE hObject,
  DWORD  dwMask,
  DWORD  dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | HANDLE | ပြင်မယ့် handle |
| dwMask | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် flag တွေ ပြင်မလဲ (bit mask) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | အဲဒီ flag တွေရဲ့ တန်ဖိုးအသစ် (ဖွင့်/ပိတ်) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### HANDLE_FLAG_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `HANDLE_FLAG_INHERIT` | `0x00000001` | Child process က ဒီ handle ကို အမွေဆက်ခံ ရတယ် |
| `HANDLE_FLAG_PROTECT_FROM_CLOSE` | `0x00000002` | CloseHandle ခေါ်ရင် exception တက်တယ် — ပိတ်လို့မရအောင် ကာထားတာ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| **Inherit (အမွေ)** | Child process ဆောက်ရင် parent ရဲ့ handle တချို့ ကူးသွားတာ။ မလိုရင် ဖြုတ်ထား |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* child ကို ဒီ handle မပေးချင်ဘူး */
SetHandleInformation(hFile, HANDLE_FLAG_INHERIT, 0);
/* ပြန်ပေးချင်ရင်: dwFlags မှာ HANDLE_FLAG_INHERIT ထည့် */
```
