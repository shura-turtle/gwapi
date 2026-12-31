---
name: ExitThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် thread ကိုယ်တိုင် ရပ်ပစ်တာ။ Exit code တစ်ခု ပေးခဲ့လို့ရတယ်။
  Function ကနေ return ပြန်တာနဲ့ အတူတူပဲ၊ ဒါပေမယ့် ဘယ်နေရာကမဆို ခေါ်လို့ရတယ်။
why_use: >-
  Thread function ရဲ့ အလယ်မှာ ရပ်ချင်တဲ့အခါ သုံးတယ်။
  ဒါပေမယ့် ပုံမှန်အားဖြင့် return ပြန်တာက ပိုသန့်တယ်။
related: [CreateThread, TerminateThread, GetCurrentThread]
pitfalls:
  - "ExitThread က C++ destructor တွေကို မခေါ်ဘူး။ Stack ပေါ်က object တွေ cleanup မဖြစ်ဘဲ ကျန်ခဲ့မယ်။"
  - "Main thread က ExitThread ခေါ်ရင် တခြား thread တွေ ဆက် run နေဦးမယ် — process မသေသေးဘူး။"
keywords: [exit thread, thread ရပ်]
last_updated: "2026-12-30"
---

## Prototype

```c
void ExitThread(
  DWORD dwExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwExitCode | <span class="sal sal-in">[in]</span> | DWORD | Thread exit code။ GetExitCodeThread နဲ့ ပြန်ကြည့်လို့ရတယ် |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |

## Return value

ပြန်မလာဘူး — thread က ဒီနေရာမှာ ရပ်သွားတယ်။

## Example

```c
DWORD WINAPI Worker(LPVOID p) {
    if (!p) ExitThread(1); /* argument မရှိရင် ရပ် */
    return 0;
}
```
