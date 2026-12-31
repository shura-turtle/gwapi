---
name: CreateMutexW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Mutex ဆိုတာ သော့တစ်လုံးလိုပဲ — thread တစ်ခု (ဒါမှမဟုတ် process တစ်ခု) က
  ကိုင်ထားရင် ကျန်တဲ့သူတွေ စောင့်ရတယ်။ ဒီ API က အဲဒီ mutex object ကို
  အသစ်ဖန်တီးတာ။ နာမည်ပေးထားရင် တခြား process တွေနဲ့ပါ သော့ကို မျှသုံးလို့ရတယ်။
why_use: >-
  Program ကို နှစ်ခု တစ်ပြိုင်တည်း မ run စေချင်တဲ့အခါ (single-instance app)
  အသုံးအများဆုံးပဲ။ နာမည်တူ mutex ရှိပြီးသားဆိုရင် ကိုယ့်အရင် တစ်ယောက်
  run နေပြီလို့ သိနိုင်တယ်။ Shared file / shared data ကို process အချင်းချင်း
  မတိုက်မိအောင် ကာကွယ်ဖို့လည်း သုံးတယ်။
related: [OpenMutexW, ReleaseMutex, WaitForSingleObject, CreateEventW]
pitfalls:
  - "နာမည်တူ mutex ရှိပြီးသားဆိုရင် handle ပြန်ရပေမယ့် GetLastError() က ERROR_ALREADY_EXISTS (183) ပြတယ်။ Handle ရတိုင်း အသစ်ဖန်တီးလိုက်တာ မဟုတ်ဘူး။"
  - "bInitialOwner = TRUE ဆိုရင် ဖန်တီးတဲ့ thread က သော့ကို တန်းပိုင်သွားတယ်။ ReleaseMutex နဲ့ ပြန်လွှတ်ဖို့ မမေ့နဲ့။"
  - "Mutex ကိုင်ထားတဲ့ thread က မလွှတ်ဘဲ သေသွားရင် စောင့်နေတဲ့သူက WAIT_ABANDONED ရတယ်။ Data က ပျက်နေနိုင်လို့ သတိထားစစ်ရတယ်။"
keywords: [mutex, synchronization, single instance, lock, သော့, ERROR_ALREADY_EXISTS]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateMutexW(
  LPSECURITY_ATTRIBUTES lpMutexAttributes,
  BOOL                  bInitialOwner,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMutexAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security နဲ့ handle ကို child process ဆက်ပေးတာ သတ်မှတ်ချက်။ ပုံမှန် `NULL` |
| bInitialOwner | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် ဖန်တီးတဲ့ thread က mutex ကို တန်းပိုင်တယ်။ `FALSE` ဆိုရင် ဘယ်သူမှ မပိုင်သေးဘူး |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Mutex နာမည်။ Process အချင်းချင်း မျှသုံးချင်ရင် နာမည်ပေးရတယ်၊ ကိုယ့် process ထဲပဲဆိုရင် `NULL`။ `Global\` ရှေ့ဆက်ရင် session အားလုံးက မြင်ရတယ် |

## Values

**[Access rights, Create flag များ Values →](/gwapi/api/createmutexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL` (GetLastError() စစ်)။ အထူးသတိထားရမှာက နာမည်တူ mutex ရှိပြီးသားဆိုရင်လည်း handle ပြန်ရတယ်၊ ဒါပေမယ့် GetLastError() က `ERROR_ALREADY_EXISTS` (183) ပြတယ်။ ဒါကြောင့် handle ရပြီးရင် GetLastError() ကိုပါ ချက်ချင်း စစ်ရတယ်။

## Example

```c
HANDLE h = CreateMutexW(NULL, FALSE, L"MyApp_SingleInstance");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }
if (GetLastError() == ERROR_ALREADY_EXISTS) {
    printf("program က run နေပြီးသား\n");
    return 0;
}
/* ... အဓိက အလုပ် ... */
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Mutex ကို malware တွေက infection marker အဖြစ် သုံးတယ် — နာမည်တစ်ခုတည်းနဲ့ mutex ဖန်တီးထားပြီး စက်တစ်လုံးမှာ တစ်ခါပဲ run မိအောင် စစ်ဆေးတဲ့ သဘောပါ၊ ဒါမှ ကိုယ့်ကိုယ်ကို နှစ်ခါ ကူးစက်မိတာ ရှောင်နိုင်တယ်။ Mutex နာမည်က malware မိသားစုကို ခွဲခြားသိနိုင်တဲ့ လက္ခဏာ (indicator) လည်း ဖြစ်တတ်တယ် (Native API, T1106 နဲ့ ဆက်စပ်)။

**Defender view** — သိထားတဲ့ malware mutex နာမည်တွေ ပေါ်လာတာ၊ unsigned process က ထူးဆန်းတဲ့ နာမည်နဲ့ mutex ဖန်တီးနေတာမျိုးပါ။ Sysmon မှာ တိုက်ရိုက် event မရှိလို့ EDR telemetry နဲ့ ကြည့်ရပါတယ်။

Defense — threat intelligence က mutex indicator တွေကို EDR detection rule ထဲ ထည့်ထားပါ။
