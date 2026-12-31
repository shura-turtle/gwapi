---
name: UnlockFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  LockFileEx နဲ့ ချထားတဲ့ lock ကို ပြန်လွှတ်တာ။
  Lock ချခဲ့တဲ့ offset နဲ့ အရွယ်အစား အတိအကျ ပြန်ပေးရတယ်။
why_use: >-
  ဖိုင်ပြင်ပြီးသွားလို့ တခြား process တွေ ပြန်သုံးခွင့် ပေးချင်တဲ့အခါ။
related: [LockFileEx, CloseHandle]
pitfalls:
  - "Offset/အရွယ်အစား lock ချခဲ့တာနဲ့ မတူရင် ကျတယ်။"
  - "Handle ပိတ်လိုက်ရင်လည်း lock လွတ်တယ် — ဒါပေမယ့် ကိုယ်တိုင် လွှတ်တာ ပိုရှင်းတယ်။"
keywords: [unlock, file lock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnlockFileEx(
  HANDLE       hFile,
  DWORD        dwReserved,
  DWORD        nNumberOfBytesToUnlockLow,
  DWORD        nNumberOfBytesToUnlockHigh,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | 0 ပဲပေး |
| nNumberOfBytesToUnlockLow / High | <span class="sal sal-in">[in]</span> | DWORD | လွှတ်မယ့် byte အရေအတွက် — lock ချခဲ့တာနဲ့ တူရမယ် |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | Lock စခဲ့တဲ့ offset ထည့်ထားတဲ့ struct |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ် flag များ

| Name | Hex | Meaning |
|---|---|---|
| `LOCKFILE_FAIL_IMMEDIATELY` | `0x00000001` | LockFileEx မှာ မရရင် ချက်ချင်း ကျ |
| `LOCKFILE_EXCLUSIVE_LOCK` | `0x00000002` | Exclusive lock |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ — အလုပ်မပြီးသေးဘဲ ပြန်လာပြီး နောက်မှ အကြောင်းကြားတဲ့ ပုံစံ။ ပုံမှန်ဆို `NULL` |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
OVERLAPPED ov = {0};
UnlockFileEx(h, 0, 1024, 0, &ov);
```
