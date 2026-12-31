---
name: WriteProcessMemory
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ReadProcessMemory ရဲ့ ပြောင်းပြန် — ကိုယ့် data ကို တခြား process ရဲ့ memory ထဲ သွားရေးတာ။
why_use: >-
  DLL injection မှာ DLL path ကို target ထဲ ရေးဖို့၊ တန်ဖိုးပြင်ဖို့။
  လိုတဲ့ access: <code>PROCESS_VM_WRITE | PROCESS_VM_OPERATION</code>။
related: [VirtualAllocEx, CreateRemoteThread, ReadProcessMemory]
pitfalls:
  - "Code ရေးပြီးရင် instruction cache flush လိုတတ်တယ် (FlushInstructionCache)။ DLL path ရေးရင် null terminator အပါ အရွယ်အစား တွက်ဖို့ မမေ့နဲ့။"
  - "ရေးမယ့်နေရာက read-only page ဖြစ်နေရင် ကျတတ်တယ် — VirtualProtectEx နဲ့ အရင် protection ပြောင်းရတယ်။"
keywords: [memory, ရေး, write memory, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteProcessMemory(
  HANDLE  hProcess,
  LPVOID  lpBaseAddress,
  LPCVOID lpBuffer,
  SIZE_T  nSize,
  SIZE_T  *lpNumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | ပစ်မှတ် process ရဲ့ handle — OpenProcess ကရတာ |
| lpBaseAddress | <span class="sal sal-in">[in]</span> | Target ထဲက ရေးချင်တဲ့ address။ VirtualAllocEx နဲ့ ယူထားတဲ့ နေရာဖြစ်တာ များတယ် |
| lpBuffer | <span class="sal sal-in">[in]</span> | ရေးမယ့် data (ကိုယ့်ဘက်က) |
| nSize | <span class="sal sal-in">[in]</span> | Byte အရေအတွက် |
| lpNumberOfBytesWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | တကယ်ရေးရတဲ့ အရေအတွက်။ မလိုရင် NULL |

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

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

TRUE / FALSE + GetLastError()။

## Malicious usage

**Attacker view** — DLL injection (T1055.001) နဲ့ process hollowing (T1055.012) ရဲ့ အဓိက အဆင့် — target process ရဲ့ memory ထဲကို DLL path ဒါမှမဟုတ် shellcode ရေးထည့်ဖို့ သုံးတယ်။ Hollow မှာဆို suspend ထားတဲ့ legit process ရဲ့ image နေရာမှာ malicious code အစားထိုးရေးတာမျိုး ဖြစ်တယ်။

**Defender view** — Sysmon မှာ တိုက်ရိုက် event မရှိပေမယ့် chain တစ်ခုလုံးက မြင်သာတယ် — Event 10 (ProcessAccess, VM_WRITE ပါတဲ့ access)၊ ပြီးရင် Event 8 (CreateRemoteThread) ဒါမှမဟုတ် target ထဲမှာ executable memory အသစ် ပေါ်လာတာ။ EDR / ETW Threat Intelligence က cross-process write ကို တိုက်ရိုက် မှတ်နိုင်တယ်။

Defense — VM_WRITE + VM_OPERATION တွဲတောင်းတဲ့ ProcessAccess (Sysmon 10) ကို alert ထားပြီး EDR ရဲ့ cross-process write telemetry ကို ဖွင့်ထားပါ။
