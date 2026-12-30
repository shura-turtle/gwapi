---
name: WriteFile
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် buffer ထဲက data ကို ဖွင့်ထားတဲ့ ဖိုင်ထဲ ရေးထည့်တာ။
  File pointer ရှိတဲ့နေရာက စရေးပြီး ရေးပြီးသလောက် pointer ရှေ့တိုးတယ်။
why_use: >-
  Log ရေးတာ၊ data သိမ်းတာ၊ output ထုတ်တာ အားလုံး ဒီကသွားတယ်။
  Handle ကို GENERIC_WRITE နဲ့ ဖွင့်ထားဖို့ လိုတယ်။
related: [CreateFileW, ReadFile, CloseHandle, FlushFileBuffers, SetFilePointerEx]
pitfalls:
  - "ရေးရတဲ့ byte အရေအတွက် (lpNumberOfBytesWritten) စစ်။ Disk ပြည့်ရင် တောင်းသလောက် မရေးရဘဲ ပြန်လာနိုင်တယ်။"
  - "WriteFile ပြန်လာရုံနဲ့ data က disk ပေါ် တကယ်ရောက်ပြီလို့ မဆိုလိုဘူး — cache ထဲမှာပဲ ရှိနေနိုင်တယ်။ သေချာချင်ရင် FlushFileBuffers ခေါ်။"
keywords: [write, ရေး, file, buffer, log]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteFile(
  HANDLE       hFile,
  LPCVOID      lpBuffer,
  DWORD        nNumberOfBytesToWrite,
  LPDWORD      lpNumberOfBytesWritten,
  LPOVERLAPPED lpOverlapped
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hFile | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ လက်မှတ်နံပါတ် (handle) — CreateFileW ကရတာ (GENERIC_WRITE နဲ့ ဖွင့်ထားရမယ်) |
| lpBuffer | LPCVOID | ရေးမယ့် data ရှိတဲ့ buffer |
| nNumberOfBytesToWrite | DWORD | ဘယ်နှစ် byte ရေးမလဲ |
| lpNumberOfBytesWritten | LPDWORD | တကယ်ရေးရတဲ့ byte အရေအတွက် ပြန်ပြောတယ် |
| lpOverlapped | LPOVERLAPPED | Async I/O အတွက်။ ပုံမှန်ဆို `NULL` |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access / ဆက်စပ် တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | ReadProcessMemory အတွက် လိုတဲ့ access |
| `PROCESS_VM_WRITE` | `0x0020` | WriteProcessMemory အတွက် လိုတဲ့ access |
| `PROCESS_VM_OPERATION` | `0x0008` | Memory ပြင်ဆင်ခွင့် |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | တစ်စိတ်တစ်ပိုင်းပဲ ကူးရတယ် |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O လုပ်နေတုန်း (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | ဖိုင်အဆုံး ရောက်ပြီ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ — အလုပ်မပြီးသေးဘဲ ပြန်လာပြီး နောက်မှ အကြောင်းကြားတဲ့ ပုံစံ။ ပုံမှန်ဆို `NULL` |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ Disk ပြည့်ရင် `ERROR_DISK_FULL` (112) လိုမျိုး ကျတတ်တယ်။

## Example

```c
const char *msg = "hello\n";
DWORD written = 0;
if (!WriteFile(h, msg, (DWORD)strlen(msg), &written, NULL)) {
    printf("fail: %lu\n", GetLastError());
}
CloseHandle(h);
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

ဖိုင်ထဲ data ရေးတဲ့ အလုပ်ကို ဒီ API က လုပ်ပေးလို့ ransomware က မူရင်းဖိုင်အပေါ် encrypt လုပ်ထားတဲ့ data ကို ထပ်ရေးပြီး မူရင်းကို ပျက်စီးစေတဲ့ နေရာမှာ သုံးတယ် (T1486)။ Dropper တွေကလည်း နောက်ထပ် payload ဖိုင်အသစ်ကို disk ပေါ် ချရေးတဲ့ အခါ သုံးတယ်၊ log နဲ့ အထောက်အထားဖိုင်တွေကို အပေါ်ကနေ ထပ်ရေးပြီး ဖုံးကွယ်တာမျိုးလည်း ရှိတယ် (Indicator Removal, T1070)။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 11 (FileCreate)၊ တိုတောင်းတဲ့ အချိန်အတွင်း ဖိုင်အများကြီး ပြောင်းလဲသွားတာ၊ entropy မြင့်တဲ့ data နဲ့ ထပ်ရေးခံရတဲ့ ဖိုင်တွေ၊ ပြီးတော့ Security Event 4663 (file access audit ဖွင့်ထားရင်) ပါ။

ကာကွယ်ရန် — EDR ရဲ့ ransomware behavior detection ကို ဖွင့်ထားပြီး အရေးကြီးဖိုင်တွေအတွက် versioned backup ထားပါ။
