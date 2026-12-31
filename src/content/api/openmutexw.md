---
name: OpenMutexW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသား နာမည်ရှိ mutex ကို နာမည်နဲ့ ဖွင့်ပြီး handle ယူတာ။
  CreateMutexW က ဖန်တီးတာ၊ ဒါက သူများဖန်တီးထားတာကို သွားဖွင့်တာ။
why_use: >-
  Process နှစ်ခု data မျှသုံးတဲ့အခါ တစ်ခုက mutex ဖန်တီး၊ နောက်တစ်ခုက
  ဒီ API နဲ့ ဖွင့်ပြီး သော့စောင့်ယူတယ်။ Program run နေလား အပြင်ကနေ
  စစ်ချင်ရင်လည်း နာမည်နဲ့ ဖွင့်ကြည့်လို့ရတယ်။
related: [CreateMutexW, ReleaseMutex, WaitForSingleObject]
pitfalls:
  - "Mutex မရှိသေးရင် NULL ပြန်ပြီး GetLastError() က ERROR_FILE_NOT_FOUND (2) ပြတယ်။ ဖန်တီးတဲ့ဘက်က အရင် run ထားဖို့ လိုတယ်။"
  - "သော့ယူချင်ရင် handle ရရုံနဲ့ မပြီးဘူး — WaitForSingleObject နဲ့ စောင့်ယူရသေးတယ်။"
keywords: [mutex, open, synchronization, named mutex, ဖွင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenMutexW(
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  LPCWSTR lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | တောင်းတဲ့ access။ ပုံမှန် `SYNCHRONIZE` (စောင့်ယူခွင့်)၊ အကုန်လိုရင် `MUTEX_ALL_ACCESS` |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Child process ကို ဒီ handle ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်မယ့် mutex ရဲ့ နာမည်။ CreateMutexW မှာ ပေးထားတဲ့ နာမည်နဲ့ အတိအကျ တူရမယ် |

## Values

**[Access rights, Create flag များ Values →](/gwapi/api/openmutexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL`။ Mutex မရှိရင် `ERROR_FILE_NOT_FOUND` (2)၊ access မရရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
HANDLE h = OpenMutexW(SYNCHRONIZE, FALSE, L"MyApp_DataLock");
if (!h) { printf("mutex မရှိသေးဘူး: %lu\n", GetLastError()); return 1; }
WaitForSingleObject(h, INFINITE);   /* သော့ရတဲ့ထိ စောင့် */
/* ... shared data ကို ကိုင်တွယ် ... */
ReleaseMutex(h);
CloseHandle(h);
```

## Malicious usage

**Attacker view** — ရှိပြီးသား mutex ကို ဖွင့်ကြည့်တဲ့ API ကို malware က "ဒီစက်မှာ ငါ run ပြီးသားလား" စစ်ဆေးတဲ့ နေရာမှာ သုံးတယ် — mutex ရှိပြီးသားဆိုရင် ထပ်မ run တော့ဘဲ ရပ်ပစ်တဲ့ infection marker စစ်ဆေးမှုပါ။ Sandbox ထဲမှာ နှစ်ခါ run မိတာမျိုး ရှောင်ဖို့လည်း သုံးနိုင်တယ် (Native API, T1106 နဲ့ ဆက်စပ်)။

**Defender view** — EDR telemetry မှာ သိထားတဲ့ malware mutex နာမည်ကို ဖွင့်ကြည့်တဲ့ process တွေ၊ run ပြီးချက်ချင်း ရပ်သွားတဲ့ process ပုံစံမျိုးပါ။

Defense — mutex indicator တွေကို စုဆောင်းထားပြီး sandbox analysis မှာ mutex နာမည်တွေ မှတ်တမ်းတင်ပါ။
