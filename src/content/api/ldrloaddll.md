---
name: LdrLoadDll
dll: ntdll.dll
header: phnt / winternl.h မပါ (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  DLL load လုပ်တဲ့ အလုပ်ရဲ့ တကယ့် အတွင်းပိုင်း API။ <code>LoadLibraryW</code> က
  နောက်ကွယ်မှာ ဒါကိုပဲ ခေါ်သွားတာ။ DLL ကို memory ထဲ map လုပ်တာ၊ မှီခို DLL တွေ
  လိုက်ရှာတာ၊ <code>DllMain</code> ခေါ်တာအထိ loader ရဲ့ အလုပ်အားလုံး ဒီမှာဖြစ်တယ်။
why_use: >-
  Reverse engineering နဲ့ malware analysis မှာ တွေ့ရတတ်တယ်။ API hooking ကို
  ရှောင်ချင်တဲ့ program တွေက <code>LoadLibraryW</code> ကို ကျော်ပြီး ဒါကို
  တိုက်ရိုက်ခေါ်ကြတယ်။ ကိုယ့် program အသစ်ရေးဖို့တော့ မလိုသလောက်ပဲ။
related: [LoadLibraryW, LoadLibraryExW, LdrGetProcedureAddress, LdrUnloadDll]
pitfalls:
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Parameter အဓိပ္ပာယ်၊ flag တန်ဖိုး၊ search အပြုအမူတွေ Windows version အလိုက် ပြောင်းနိုင်တယ်။ Documented အစားထိုးက LoadLibraryW / LoadLibraryExW ပဲ — အဲဒါတွေကို အရင်သုံးပါ။"
  - "DllName က UNICODE_STRING — Length က character အရေအတွက်မဟုတ်ဘဲ byte အရေအတွက်၊ Buffer က null နဲ့ ဆုံးချင်မှ ဆုံးမယ်။ RtlInitUnicodeString နဲ့ ပြင်တာ အမှားအနည်းဆုံးပဲ။"
  - "Load အောင်မြင်ရင် reference count တိုးတယ်။ LdrUnloadDll နဲ့ ပြန်လျှော့ပေးရတယ်။ DllMain run နေချိန် loader lock ကိုင်ထားတာမို့ DllMain ထဲကနေ ဒါကို ထပ်ခေါ်ရင် deadlock ဖြစ်နိုင်တယ်။"
keywords: [undocumented, ntdll, ldr, dll load, loader, unicode_string]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrLoadDll(
  PWCHAR          SearchPath,
  PULONG          DllCharacteristics,
  PUNICODE_STRING DllName,
  PVOID          *BaseAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SearchPath | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PWCHAR | DLL ရှာရမယ့် folder လမ်းကြောင်း။ မလိုရင် `NULL` — အဲဒါဆို ပုံမှန် search order အတိုင်း ရှာတယ် |
| DllCharacteristics | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Load ပုံစံ flag တွေကို ညွှန်တဲ့ pointer။ မလိုရင် `NULL`။ Flag တန်ဖိုးတွေက undocumented မို့ version အလိုက် အဓိပ္ပာယ် ပြောင်းနိုင်တယ် |
| DllName | <span class="sal sal-in">[in]</span> | PUNICODE_STRING | Load ချင်တဲ့ DLL နာမည် / path။ `UNICODE_STRING` ပုံစံနဲ့ ပေးရတယ် |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID* | အောင်မြင်ရင် DLL ရဲ့ base address ထည့်ပေးမယ့် နေရာ။ ဒါက `HMODULE` နဲ့ တူတူပဲ |

## Values

**[Flags Values →](/gwapi/api/ldrloaddll/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ်၊ BaseAddress ထဲမှာ DLL address ရှိတယ် |
| 0xC0000135 STATUS_DLL_NOT_FOUND | DLL ကို ရှာမတွေ့ဘူး၊ ဒါမှမဟုတ် မှီခို DLL တစ်ခု ပျောက်နေတယ် |
| 0xC000007B STATUS_INVALID_IMAGE_FORMAT | ဖိုင်က DLL မဟုတ်ဘူး၊ ဒါမှမဟုတ် 32/64-bit မတူဘူး |
| 0xC0000142 STATUS_DLL_INIT_FAILED | DLL ရဲ့ DllMain က FALSE ပြန်လို့ load ကျတာ |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားတယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး |

`LoadLibraryW` လို `GetLastError()` မသုံးဘူး — NTSTATUS ကိုပဲ တိုက်ရိုက်စစ်ရတယ်။ အောင်မြင်မအောင် `NT_SUCCESS(status)` macro နဲ့ စစ်တာ ထုံးစံပဲ။

Windows version မှတ်ချက် — ဒီ API က NT 3.1 ကတည်းက ရှိပေမယ့် အတွင်းအပြုအမူ (search order, KnownDLLs ကိုင်တွယ်ပုံ, flag အဓိပ္ပာယ်) တွေက version တိုင်းမှာ နည်းနည်း ပြောင်းနေတယ်။ အထူးသဖြင့် Windows 8 နောက်ပိုင်း search လုံခြုံရေး တင်းကျပ်လာတာတွေ ရှိတယ်။ Version အမျိုးမျိုးမှာ run မယ့် program ဆိုရင် documented `LoadLibraryExW` က ပိုစိတ်ချရတယ်။

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrLoadDll)(
    PWCHAR, PULONG, PUNICODE_STRING, PVOID *);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrLoadDll pLdrLoadDll =
    (PFN_LdrLoadDll)GetProcAddress(hNtdll, "LdrLoadDll");

UNICODE_STRING name;
RtlInitUnicodeString(&name, L"winhttp.dll");

PVOID base = NULL;
NTSTATUS st = pLdrLoadDll(NULL, NULL, &name, &base);
if (!NT_SUCCESS(st))
    printf("fail: 0x%08lX\n", st);
```


## Malicious usage

**Attacker view** — Native API (ntdll) ကို တိုက်ရိုက်သုံးတဲ့ Direct Syscall / Native API abuse နည်းလမ်းမှာ ပါဝင်တယ် (T1106 Native API)။ သဘောတရားအရ တိုက်ခိုက်သူက Win32 API (LoadLibrary) ကို ကျော်ပြီး ntdll က ဒီ function ကို တိုက်ရိုက်ခေါ်ရင် Win32 layer မှာ စောင့်ကြည့်နေတဲ့ antivirus/EDR hook တွေကို ရှောင်နိုင်တယ်။ DLL sideloading (T1574.002) နဲ့ reflective loading loader တွေမှာလည်း ဒီလို အောက်ခြေ loader ကို သုံးကြတယ်။

**Defender view** — Sysmon Event ID 7 (ImageLoad) က Win32 ကို ကျော်ခေါ်လည်း DLL load ဖြစ်တာကို မှတ်ပေးတယ်။ ETW Microsoft-Windows-Threat-Intelligence နဲ့ Kernel-Process provider တွေမှာလည်း image load event တွေ ပေါ်တယ်။ ပုံမှန် program အများစုက ဒီ API ကို တိုက်ရိုက်မခေါ်တာမို့ ခေါ်တဲ့ process ကို သံသယထားနိုင်တယ်။

Defense — ကိုယ့် program မှာ ntdll function တွေကို တိုက်ရိုက်မသုံးပါနဲ့၊ Win32 API ပဲ သုံးပါ။ ကာကွယ်သူ အနေနဲ့ EDR ရဲ့ ETW-TI စောင့်ကြည့်မှုကို ဖွင့်ထားပြီး unsigned DLL load တွေကို alert လုပ်ပါ။
