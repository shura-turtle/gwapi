---
name: CreateFileMappingW
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်ကို memory လို သုံးလို့ရအောင် mapping object ဆောက်တာ။
  ဒီ object ကို MapViewOfFile နဲ့ တွဲမှ တကယ် data ထိလို့ရတယ်။
why_use: >-
  ဖိုင်ကြီးတွေကို ReadFile နဲ့ တစ်ပိုင်းချင်း မဖတ်ဘဲ memory လို
  တိုက်ရိုက်ထိချင်တဲ့အခါ။ Process အချင်းချင်း data မျှဖို့လည်း သုံးတယ်။
related: [MapViewOfFile, UnmapViewOfFile, CreateFileW, CloseHandle]
pitfalls:
  - "hFile ကို INVALID_HANDLE_VALUE ပေးရင် ဖိုင်မရှိဘဲ RAM ထဲက shared memory ဖြစ်သွားတယ် — process မျှဖို့ အဲလိုသုံးတယ်။"
  - "နာမည်ပေးထားတဲ့ mapping က နောက်တစ်ခါ ခေါ်ရင် အသစ်မဆောက်ဘဲ ရှိပြီးသား ပြန်ရတယ် — GetLastError() က ERROR_ALREADY_EXISTS (183) ပြန်တတ်တယ်၊ ဒါက ကျတာ မဟုတ်ဘူး။"
  - "Mapping handle ပိတ်ရုံနဲ့ view မပျောက်ဘူး — UnmapViewOfFile သီးသန့် လုပ်ရတယ်။"
keywords: [file mapping, mmap, shared memory, CreateFileMappingA]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateFileMappingW(
  HANDLE                hFile,
  LPSECURITY_ATTRIBUTES lpFileMappingAttributes,
  DWORD                 flProtect,
  DWORD                 dwMaximumSizeHigh,
  DWORD                 dwMaximumSizeLow,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Map လုပ်မယ့် ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ။ Shared memory ဆိုရင် `INVALID_HANDLE_VALUE` |
| lpFileMappingAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် NULL |
| flProtect | <span class="sal sal-in">[in]</span> | DWORD | `PAGE_READONLY` / `PAGE_READWRITE` — ဖိုင်ကို ဘယ်လို access နဲ့ ဖွင့်ထားလဲနဲ့ ကိုက်ရမယ် |
| dwMaximumSizeHigh / Low | <span class="sal sal-in">[in]</span> | DWORD | Mapping အရွယ်အစား။ ဖိုင်အရွယ်အတိုင်းဆိုရင် 0 / 0 |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | နာမည်။ တခြား process က ဒီနာမည်နဲ့ ဖွင့်လို့ရတယ်။ မလိုရင် NULL |

## Values

**[flProtect (PAGE_*) Values →](/gwapi/api/createfilemappingw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် mapping handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HANDLE map = CreateFileMappingW(hFile, NULL,
    PAGE_READONLY, 0, 0, NULL);
if (!map) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Memory ထဲမှာ shared section ဖန်တီးတဲ့ API ဖြစ်လို့ section-based injection မှာ အဓိက သုံးတယ် — ကိုယ့် process မှာ section တစ်ခု လုပ်ပြီး payload ထည့်ထားတယ်၊ ပြီးရင် တခြား process ထဲမှာ အဲဒီ section ကို map လုပ်ပြီး run စေတဲ့ သဘောပါ (Process Injection, T1055)။ Disk ပေါ် ဖိုင်မချဘဲ memory ထဲမှာပဲ လုပ်လို့ရတာက ကာကွယ်သူ့အတွက် ခက်ခဲစေတယ်။

**Defender view** — Sysmon Event 10 (ProcessAccess) မှာ တခြား process ကို ထူးဆန်းတဲ့ access နဲ့ ဖွင့်တာ၊ Sysmon 8 (CreateRemoteThread) နဲ့ တွဲဖြစ်တာ၊ memory ထဲမှာ executable ဖြစ်နေတဲ့ private region တွေပါ။

Defense — EDR ရဲ့ memory scanning နဲ့ process injection detection ကို ဖွင့်ထားပါ။
