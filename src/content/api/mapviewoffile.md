---
name: MapViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Mapping object ကို ကိုယ့် process ရဲ့ memory ထဲ ချိတ်ပေးတာ —
  ပြန်ရတဲ့ pointer ကို ထိရင် ဖိုင်ထဲက data ကို တိုက်ရိုက်ထိတာပဲ။
why_use: >-
  ဖိုင်ကို array လို ဖတ်/ရေးချင်တဲ့အခါ။ CreateFileMappingW ပြီးရင်
  ဒါက နောက်တစ်ဆင့် အမြဲတွဲပါတယ်။
related: [CreateFileMappingW, UnmapViewOfFile, FlushViewOfFile]
pitfalls:
  - "Offset က 64KB (allocation granularity) ရဲ့ အဆဖြစ်ရတယ် — ကြိုက်တဲ့နေရာက စလို့မရဘူး။"
  - "dwNumberOfBytesToMap = 0 ဆိုရင် offset ကနေ အဆုံးထိ အကုန် map လုပ်တယ်။"
  - "ပြန်ရတဲ့ pointer ကို free() လုပ်လို့မရဘူး — UnmapViewOfFile နဲ့ပဲ လွှတ်ရတယ်။"
keywords: [map view, mmap, pointer, shared memory]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID MapViewOfFile(
  HANDLE hFileMappingObject,
  DWORD  dwDesiredAccess,
  DWORD  dwFileOffsetHigh,
  DWORD  dwFileOffsetLow,
  SIZE_T dwNumberOfBytesToMap
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFileMappingObject | <span class="sal sal-in">[in]</span> | HANDLE | File mapping ရဲ့ handle — CreateFileMappingW ကရတာ |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | `FILE_MAP_READ` / `FILE_MAP_WRITE` / `FILE_MAP_ALL_ACCESS` |
| dwFileOffsetHigh / Low | <span class="sal sal-in">[in]</span> | DWORD | ဖိုင်ထဲက စမယ့်နေရာ (64KB အဆဖြစ်ရမယ်) |
| dwNumberOfBytesToMap | <span class="sal sal-in">[in]</span> | SIZE_T | Map လုပ်မယ့် အရွယ်အစား။ 0 = အဆုံးထိ |

## Values

**[dwDesiredAccess Values →](/gwapi/api/mapviewoffile/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFileMappingObject`** — file mapping ရဲ့ handle။ ရတဲ့နေရာ: CreateFileMappingW။ လိုတဲ့အခွင့်: FILE_MAP_READ/FILE_MAP_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် data pointer၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
BYTE *p = (BYTE *)MapViewOfFile(map, FILE_MAP_READ, 0, 0, 0);
if (p) {
    printf("first byte: %02X\n", p[0]);
    UnmapViewOfFile(p);
}
```

## Malicious usage

**Attacker view** — Section ကို memory ထဲ map လုပ်ပေးတဲ့ API ဖြစ်လို့ section-based injection ရဲ့ ဒုတိယအဆင့်မှာ သုံးတယ် — ဖန်တီးထားတဲ့ section ကို ကိုယ့် ဒါမှမဟုတ် တခြား process ရဲ့ address space ထဲ ပေါ်လာစေပြီး အထဲက payload ကို run စေတဲ့ သဘောပါ (Process Injection, T1055)။ ဖိုင်ကို တိုက်ရိုက် map လုပ်ပြီး data ဖတ်တာမျိုးလည်း ရှိပေမယ့် injection မှာတော့ executable permission နဲ့ map လုပ်တာက သတိထားရတဲ့ လက္ခဏာပါ။

**Defender view** — Sysmon Event 10 (ProcessAccess)၊ 8 (CreateRemoteThread)၊ ပြီးတော့ disk ပေါ်က ဖိုင်နဲ့ မဆက်စပ်တဲ့ executable memory region တွေပါ။

Defense — EDR memory protection ကို ဖွင့်ထားပြီး unsigned process တွေရဲ့ cross-process access ကို alert တင်ပါ။
