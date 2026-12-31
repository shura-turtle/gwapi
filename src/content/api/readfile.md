---
name: ReadFile
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင် (ဒါမှမဟုတ် pipe/device) ထဲက data ကို ကိုယ့် buffer ထဲ ကူးဖတ်တာ။
  ဘယ်နေရာက ဖတ်မလဲ ဆိုတာ file pointer က မှတ်ထားပေးတယ် — ဖတ်ပြီးသလောက် pointer က ရှေ့တိုးသွားတယ်။
why_use: >-
  CreateFileW နဲ့ handle ရပြီးရင် data တကယ်ယူဖို့ ဒါကိုသုံးတယ်။
  တစ်ခါတည်း အကုန်ဖတ်ချင်ရင်လည်း ရတယ်၊ အပိုင်းလိုက် ဖတ်ချင်ရင်လည်း ရတယ်။
related: [CreateFileW, WriteFile, CloseHandle, SetFilePointerEx, GetFileSizeEx]
pitfalls:
  - "ဖတ်လို့ရတဲ့ byte အရေအတွက် (lpNumberOfBytesRead) ကို အမြဲစစ်။ တောင်းသလောက် မရဘဲ ဖိုင်ဆုံးသွားရင် 0 ပြန်လာပြီး အဲဒါ error မဟုတ်ဘူး — EOF ရောက်ပြီလို့ ဆိုလိုတာ။"
  - "Handle ကို GENERIC_READ နဲ့ ဖွင့်ထားမှ ဖတ်လို့ရတယ်။ Write-only handle နဲ့ ဖတ်ရင် ERROR_ACCESS_DENIED (5) ကျတယ်။"
keywords: [read, ဖတ်, file, buffer, EOF]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadFile(
  HANDLE       hFile,
  LPVOID       lpBuffer,
  DWORD        nNumberOfBytesToRead,
  LPDWORD      lpNumberOfBytesRead,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Data လက်ခံမယ့် ကိုယ့်ဘက်က buffer |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး ဘယ်နှစ် byte ဖတ်မလဲ |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | တကယ်ဖတ်ရတဲ့ byte အရေအတွက် ပြန်ပြောတယ်။ ဒါကိုကြည့်မှ ဘယ်လောက်ရလဲ သိရတာ |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Async (overlapped) I/O အတွက်။ ပုံမှန်ဖတ်တာဆို `NULL` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access / ဆက်စပ် တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | ReadProcessMemory အတွက် လိုတဲ့ access |
| `PROCESS_VM_WRITE` | `0x0020` | WriteProcessMemory အတွက် လိုတဲ့ access |
| `PROCESS_VM_OPERATION` | `0x0008` | Memory ပြင်ဆင်ခွင့် |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | တစ်စိတ်တစ်ပိုင်းပဲ ကူးရတယ် |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O လုပ်နေတုန်း (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | ဖိုင်အဆုံး ရောက်ပြီ |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ — အလုပ်မပြီးသေးဘဲ ပြန်လာပြီး နောက်မှ အကြောင်းကြားတဲ့ ပုံစံ။ ပုံမှန်ဆို `NULL` |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ ဖိုင်ဆုံးသွားရင် `TRUE` ပဲပြန်ပြီး bytesRead က `0` ဖြစ်တယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
char buf[4096];
DWORD got = 0;
while (ReadFile(h, buf, sizeof(buf), &got, NULL) && got > 0) {
    /* buf ထဲက got byte ကို သုံး */
}
CloseHandle(h);
```

## Malicious usage

**Attacker view** — ဖိုင်ဖတ်တဲ့ API ဖြစ်လို့ တိုက်ခိုက်သူက စာရွက်စာတမ်း၊ config နဲ့ credential ပါတဲ့ ဖိုင်တွေကို ဖတ်ပြီး စုဆောင်းတဲ့ အဆင့်မှာ သုံးတယ် (Data from Local System, T1005)။ ဖတ်ပြီးသား data ကို တစ်နေရာတည်း စုပုံထားပြီးမှ အပြင်ကို ပို့ထုတ်တာမျိုးလည်း ရှိတယ် (Local Data Staging, T1074.001)။ ကိုယ့် payload ဖိုင်ကိုယ်တိုင် ပြန်ဖတ်ပြီး နောက်အဆင့်ကို ထုတ်ယူတာမျိုးလည်း လုပ်တတ်တယ်။

**Defender view** — ပုံမှန်မဟုတ်တဲ့ process က စာရွက်စာတမ်း folder အများကြီးကို ဆက်တိုက်ဖတ်နေတာ၊ Security Event 4663/4656 (SACL audit ဖွင့်ထားတဲ့ ဖိုင်တွေအတွက်)၊ ပြီးတော့ ဖတ်ပြီးမကြာခင် network ပေါ် data အများကြီး ထွက်သွားတာမျိုးပါ။

Defense — အရေးကြီးဖိုင်တွေကို ACL နဲ့ ကန့်သတ်ထားပြီး data loss prevention (DLP) နဲ့ ထွက်သွားတဲ့ traffic ကို စောင့်ကြည့်ပါ။
