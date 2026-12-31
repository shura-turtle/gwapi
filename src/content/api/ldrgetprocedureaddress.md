---
name: LdrGetProcedureAddress
dll: ntdll.dll
header: phnt / winternl.h မပါ (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  DLL ထဲက function address ကို နာမည် ဒါမှမဟုတ် ordinal နံပါတ်နဲ့ ရှာပေးတဲ့
  အတွင်းပိုင်း API။ <code>GetProcAddress</code> က နောက်ကွယ်မှာ ဒါကိုပဲ ခေါ်တာ။
why_use: >-
  Hooking ရှောင်ချင်တဲ့ program တွေနဲ့ malware တွေမှာ တွေ့ရတတ်တယ်။
  <code>GetProcAddress</code> ကို စောင့်ကြည့်ထားတဲ့ security tool တွေကို
  ကျော်ဖို့ ဒါကို တိုက်ရိုက်ခေါ်ကြတယ်။ Analysis လုပ်ရင် ဒီနာမည်မြင်တာနဲ့
  function address ရှာနေတာလို့ သိနိုင်တယ်။
related: [GetProcAddress, LdrLoadDll, LdrUnloadDll]
pitfalls:
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ အပြုအမူ Windows version အလိုက် ပြောင်းနိုင်တယ်။ Documented အစားထိုးက GetProcAddress ပဲ။"
  - "Name က ANSI_STRING — Length က byte အရေအတွက်၊ Buffer က null နဲ့ ဆုံးချင်မှ ဆုံးမယ်။ RtlInitAnsiString နဲ့ ပြင်ပါ။ Name ပေးရင် Ordinal ကို လျစ်လျူရှုတယ်၊ ordinal နဲ့ ရှာချင်ရင် Name ကို NULL ထားရတယ်။"
  - "Reference count မတိုးပေးဘူး။ DLL က unload ဖြစ်သွားရင် ရထားတဲ့ address က အသုံးမဝင်တော့ဘူး။"
keywords: [undocumented, ntdll, ldr, export, ordinal, function address]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrGetProcedureAddress(
  PVOID         BaseAddress,
  PANSI_STRING  Name,
  ULONG         Ordinal,
  PVOID         *ProcedureAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | DLL ရဲ့ base address။ `LdrLoadDll` က ရတာ ဒါမှမဟုတ် `HMODULE` ကို cast လုပ်ထားတာ |
| Name | <span class="sal sal-in">[in]</span> | PANSI_STRING | Function နာမည်။ `ANSI_STRING` ပုံစံနဲ့ ပေးရတယ်။ Ordinal နဲ့ ရှာမယ်ဆိုရင် `NULL` |
| Ordinal | <span class="sal sal-in">[in]</span> | ULONG | Ordinal နံပါတ်။ `Name` က `NULL` ဖြစ်မှပဲ သုံးတယ် |
| ProcedureAddress | <span class="sal sal-out">[out]</span> | PVOID* | Function address ထည့်ပေးမယ့် နေရာ |

Export က တခြား DLL ဆီ forward လုပ်ထားတာဆိုရင် loader က အဆုံးထိ လိုက်ပေးပြီး တကယ့် address ကို ပြန်ပေးတယ် — `GetProcAddress` နဲ့ အတူတူပဲ။

## Values

**[Return value Values →](/gwapi/api/ldrgetprocedureaddress/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `HMODULE` | Load ထားတဲ့ DLL/exe ရဲ့ handle။ တကယ်တော့ memory ထဲက စတင်လိပ်စာပဲ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ်၊ ProcedureAddress ထဲမှာ address ရှိတယ် |
| 0xC000007A STATUS_PROCEDURE_NOT_FOUND | အဲဒီနာမည်နဲ့ export မရှိဘူး |
| 0xC0000138 STATUS_ORDINAL_NOT_FOUND | အဲဒီ ordinal နံပါတ်နဲ့ export မရှိဘူး |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter မှားတယ်၊ ဥပမာ BaseAddress က module မဟုတ်တာ |

Windows version မှတ်ချက် — NT 3.1 ကတည်းက ရှိတဲ့ API ဖြစ်ပေမယ့် undocumented ဖြစ်လို့ Microsoft က အပြုအမူ မပြောင်းဖို့ အာမမခံဘူး။ Forward export ကိုင်တွယ်ပုံနဲ့ error code အသေးစိတ်တွေက version အလိုက် ကွဲနိုင်တယ်။ ပုံမှန် program ရေးဖို့ဆိုရင် documented `GetProcAddress` ကိုပဲ သုံးပါ။

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrGetProcedureAddress)(
    PVOID, PANSI_STRING, ULONG, PVOID *);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrGetProcedureAddress pGetProc =
    (PFN_LdrGetProcedureAddress)GetProcAddress(
        hNtdll, "LdrGetProcedureAddress");

ANSI_STRING name;
RtlInitAnsiString(&name, "NtQueryInformationProcess");

PVOID proc = NULL;
NTSTATUS st = pGetProc(hNtdll, &name, 0, &proc);
if (NT_SUCCESS(st))
    printf("address: %p\n", proc);
```


## Malicious usage

**Attacker view** — GetProcAddress ရဲ့ native (ntdll) ဗားရှင်းဖြစ်ပြီး Dynamic API Resolution + EDR hook ရှောင်တဲ့ နည်းလမ်းမှာ သုံးတယ် (T1106 Native API၊ T1027)။ သဘောတရားအရ malware က function လိပ်စာတွေကို Win32 layer မဖြတ်ဘဲ ဒီ API နဲ့ ရှာရင် စောင့်ကြည့်တဲ့ hook တွေ မမိဘဲ အရေးကြီး function တွေကို ရသွားတယ်။ Shellcode နဲ့ reflective loader တွေမှာ အများဆုံး တွေ့ရတယ်။

**Defender view** — တိုက်ရိုက် Event Log မရှိဘူး။ EDR တွေက ETW-TI နဲ့ ntdll ထဲက function ခေါ်မှုတွေကို စောင့်ကြည့်ပြီး ပုံမှန်မဟုတ်တဲ့ process က native API တွေ အများကြီး resolve လုပ်နေတာကို ဖမ်းတယ်။ Sysmon 7 (ImageLoad) နဲ့ တွဲကြည့်ပါ။

Defense — ပုံမှန် program က ဒီ API ကို တိုက်ရိုက်ခေါ်စရာ မလိုဘူး။ ကာကွယ်သူ အနေနဲ့ import နည်းပြီး native API တွေပဲ ရှာခေါ်နေတဲ့ ဖိုင်တွေကို sandbox စစ်ဆေးမှုထဲ ပို့ပါ၊ EDR ကို update ထားပါ။
