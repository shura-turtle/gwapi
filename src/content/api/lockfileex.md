---
name: LockFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်ရဲ့ အပိုင်းတစ်ခုကို lock ချတာ — ကိုယ် lock ထားတဲ့နေရာကို
  တခြား process က ဖတ်/ရေး လုပ်လို့မရအောင် တားတာ။
why_use: >-
  Program နှစ်ခု ဖိုင်တစ်ခုတည်းကို တစ်ပြိုင်တည်း ပြင်မိပြီး
  data ပျက်မသွားအောင်။ Database လို ဖိုင်တွေမှာ သုံးတယ်။
related: [UnlockFileEx, CreateFileW, ReadFile, WriteFile]
pitfalls:
  - "OVERLAPPED struct ကို မဖြစ်မနေ ပေးရတယ် — NULL ပေးလို့မရဘူး။ Offset က အဲဒီထဲမှာ ထည့်ရတယ်။"
  - "LOCKFILE_FAIL_IMMEDIATELY မပေးရင် lock ရတဲ့ထိ စောင့်နေမယ် — program ရပ်နေသလို ဖြစ်နိုင်တယ်။"
  - "Lock က process ပိတ်သွားရင် အလိုအလျောက် လွတ်တယ်။"
keywords: [lock, file lock, exclusive, shared]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LockFileEx(
  HANDLE       hFile,
  DWORD        dwFlags,
  DWORD        dwReserved,
  DWORD        nNumberOfBytesToLockLow,
  DWORD        nNumberOfBytesToLockHigh,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOCKFILE_EXCLUSIVE_LOCK` = တစ်ယောက်တည်း သုံးမယ်။ `LOCKFILE_FAIL_IMMEDIATELY` = မရရင် မစောင့်ဘဲ ချက်ချင်းကျ။ 0 = shared lock (အများဖတ်လို့ရ) |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | 0 ပဲပေး |
| nNumberOfBytesToLockLow / High | <span class="sal sal-in">[in]</span> | DWORD | Lock ချမယ့် byte အရေအတွက် (64-bit ကို နှစ်ပိုင်းခွဲထားတာ) |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | Lock စမယ့် offset ကို `Offset` / `OffsetHigh` ထဲ ထည့်ပေးရတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwFlags — LOCKFILE_* flag များ

| Name | Hex | Meaning |
|---|---|---|
| `LOCKFILE_FAIL_IMMEDIATELY` | `0x00000001` | မရရင် မစောင့်ဘဲ ချက်ချင်း ကျ |
| `LOCKFILE_EXCLUSIVE_LOCK` | `0x00000002` | ကိုယ်တစ်ယောက်တည်း lock (exclusive) |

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

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ Fail-immediately နဲ့ lock မရရင် `ERROR_LOCK_VIOLATION` (33)။

## Example

```c
OVERLAPPED ov = {0};
ov.Offset = 0;
BOOL ok = LockFileEx(h,
    LOCKFILE_EXCLUSIVE_LOCK | LOCKFILE_FAIL_IMMEDIATELY,
    0, 1024, 0, &ov);
if (!ok) printf("locked by other: %lu\n", GetLastError());
```
