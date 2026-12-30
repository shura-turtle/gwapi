---
name: LdrUnloadDll
dll: ntdll.dll
header: phnt / winternl.h မပါ (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  DLL ကို unload လုပ်တဲ့ အတွင်းပိုင်း API။ <code>FreeLibrary</code> က
  နောက်ကွယ်မှာ ဒါကိုပဲ ခေါ်တာ။ Reference count ကို တစ်ခု လျှော့ပေးပြီး
  သုညဖြစ်သွားရင် <code>DllMain</code> ကို <code>DLL_PROCESS_DETACH</code> နဲ့
  ခေါ်ကာ DLL ကို memory ကနေ ဖြုတ်ချတယ်။
why_use: >-
  <code>LdrLoadDll</code> နဲ့ အတွဲလိုက် တွေ့ရတတ်တယ်။ Analysis မှာ ဒီနာမည်မြင်ရင်
  program က DLL တစ်ခုကို လွှတ်ပေးနေတာလို့ သိနိုင်တယ်။ ကိုယ့် program အသစ်အတွက်တော့
  <code>FreeLibrary</code> ပဲ သုံးသင့်တယ်။
related: [FreeLibrary, LdrLoadDll, LdrGetProcedureAddress]
pitfalls:
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ အပြုအမူ Windows version အလိုက် ပြောင်းနိုင်တယ်။ Documented အစားထိုးက FreeLibrary ပဲ။"
  - "Count လျှော့ရုံပဲ — တခြားနေရာက load ထားသေးရင် DLL က memory ထဲ ဆက်ရှိနေမယ်။ Pin လုပ်ထားတဲ့ DLL ဆိုရင် count သုညဖြစ်လည်း unload မဖြစ်ဘူး။"
  - "DllMain ထဲကနေ မခေါ်နဲ့။ Loader lock ကိုင်ထားချိန်မို့ deadlock ဖြစ်နိုင်တယ်။ Unload ပြီးတဲ့ DLL ထဲက function pointer တွေ ဆက်ခေါ်ရင်လည်း crash ဖြစ်မယ်။"
keywords: [undocumented, ntdll, ldr, dll unload, refcount, loader]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrUnloadDll(
  PVOID BaseAddress
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| BaseAddress | PVOID | Unload လုပ်ချင်တဲ့ DLL ရဲ့ base address။ `LdrLoadDll` က ရတာ ဒါမှမဟုတ် `HMODULE` ကို cast လုပ်ထားတာ |

`LdrLoadDll` တစ်ခါခေါ်ရင် count တစ်ခု တိုးပြီး ဒီ API တစ်ခါခေါ်ရင် တစ်ခု လျှော့တယ်။ အတွဲညီအောင် ထိန်းရတယ် — ပိုလျှော့မိရင် သူများသုံးနေတဲ့ DLL ကို ဖြုတ်ချမိသလို ဖြစ်နိုင်တယ်။

## တန်ဖိုးများ

**[Return value တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ldrunloaddll/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ လက်မှတ်နံပါတ် (handle)။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Count လျှော့ပြီးပြီ။ သုညဖြစ်သွားရင် DLL ကိုပါ ဖြုတ်ချပြီးသား |
| 0xC000000D STATUS_INVALID_PARAMETER | BaseAddress က load ထားတဲ့ module မဟုတ်ဘူး |
| 0xC0000001 STATUS_UNSUCCESSFUL | တခြား အကြောင်းတစ်ခုခုနဲ့ ကျတာ |

Windows version မှတ်ချက် — NT 3.1 ကတည်းက ရှိပေမယ့် undocumented မို့ Microsoft က အပြုအမူ မပြောင်းဖို့ အာမမခံဘူး။ Reference count ကိုင်တွယ်ပုံနဲ့ pin လုပ်ထားတဲ့ module တွေရဲ့ အပြုအမူက version အလိုက် အသေးစိတ် ကွဲနိုင်တယ်။ Loader lock ကိုင်ပြီး အလုပ်လုပ်တာမို့ thread များတဲ့ program မှာ ဒီ API က ခဏ စောင့်ရတတ်တယ်။ ပုံမှန် program ရေးဖို့ဆိုရင် documented `FreeLibrary` ကိုပဲ သုံးပါ။

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrUnloadDll)(PVOID);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrUnloadDll pUnload =
    (PFN_LdrUnloadDll)GetProcAddress(hNtdll, "LdrUnloadDll");

/* base က LdrLoadDll က ရထားတာ */
NTSTATUS st = pUnload(base);
if (!NT_SUCCESS(st))
    printf("fail: 0x%08lX\n", st);
```
