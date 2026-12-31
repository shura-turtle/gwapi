---
name: CreateEventW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Event ဆိုတာ အလံတစ်ခုလိုပဲ — thread တစ်ခုက "ဖြစ်ပြီ" လို့ အလံထောင်လိုက်
  (SetEvent)၊ စောင့်နေတဲ့ thread တွေက အဲဒါကို မြင်ပြီး ဆက်လုပ်တယ်။
  ဒီ API က အဲဒီ event object ကို ဖန်တီးတာ။
why_use: >-
  Worker thread က အလုပ်ပြီးကြောင်း အချက်ပြဖို့၊ main thread က worker ကို
  "စလို့ရပြီ" / "ရပ်တော့" လို့ ပြောဖို့ သုံးတယ်။ နာမည်ပေးရင် process
  အချင်းချင်းလည်း အချက်ပြလို့ရတယ်။
related: [SetEvent, ResetEvent, WaitForSingleObject, CreateMutexW]
pitfalls:
  - "Manual-reset နဲ့ auto-reset မှားရွေးရင် bug ရှာရခက်တယ်။ Manual ဆိုရင် ResetEvent မလုပ်မချင်း စောင့်သူအကုန် လွတ်တယ်၊ auto ဆိုရင် တစ်ယောက်လွတ်ပြီးတာနဲ့ အလံက သူ့ဘာသာ ပြန်ကျတယ်။"
  - "နာမည်တူ event ရှိပြီးသားဆိုရင် handle ပြန်ရပေမယ့် GetLastError() က ERROR_ALREADY_EXISTS (183) ပြတယ်။"
keywords: [event, signal, synchronization, manual reset, auto reset, အချက်ပြ]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateEventW(
  LPSECURITY_ATTRIBUTES lpEventAttributes,
  BOOL                  bManualReset,
  BOOL                  bInitialState,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEventAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security / inheritance သတ်မှတ်ချက်။ ပုံမှန် `NULL` |
| bManualReset | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = manual-reset (ResetEvent လုပ်မှ အလံကျတယ်၊ စောင့်သူအကုန် လွတ်တယ်)။ `FALSE` = auto-reset (တစ်ယောက်လွတ်ပြီးတာနဲ့ အလံက သူ့ဘာသာ ကျတယ်) |
| bInitialState | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် စစချင်း signaled (အလံထောင်ထား)၊ `FALSE` ဆိုရင် non-signaled |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Event နာမည်။ Process အချင်းချင်း သုံးချင်ရင် နာမည်ပေး၊ မဟုတ်ရင် `NULL` |

## Values

**[Access rights, Create flag များ Values →](/gwapi/api/createeventw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL` (GetLastError() စစ်)။ နာမည်တူ event ရှိပြီးသားဆိုရင် handle ပြန်ရပြီး GetLastError() က `ERROR_ALREADY_EXISTS` (183) ပြတယ်။

## Example

```c
HANDLE hDone = CreateEventW(NULL, TRUE, FALSE, NULL);  /* manual-reset */
if (!hDone) { printf("fail: %lu\n", GetLastError()); return 1; }
/* worker thread က အလုပ်ပြီးရင် SetEvent(hDone) လုပ်မယ် */
WaitForSingleObject(hDone, INFINITE);
printf("worker ပြီးပြီ\n");
CloseHandle(hDone);
```
