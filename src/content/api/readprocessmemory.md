---
name: ReadProcessMemory
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ရဲ့ memory ထဲက data ကို ကိုယ့် buffer ထဲ ကူးဖတ်တာ။
  Pointer ကို တိုက်ရိုက်ဖတ်လို့မရဘူး — တခြား process ရဲ့ address က ကိုယ့် process ထဲမှာ
  အဓိပ္ပာယ်မရှိလို့ ဒီ API ကြားခံနဲ့ ဖတ်ရတယ်။
why_use: >-
  Debugger, cheat, memory scanner တွေ target process ထဲက တန်ဖိုးတွေ ဖတ်ဖို့။
  လိုတဲ့ access: <code>PROCESS_VM_READ</code> (+ ပုံမှန် <code>PROCESS_QUERY_INFORMATION</code>)။
related: [WriteProcessMemory, OpenProcess, process-access]
pitfalls:
  - "Address က target process ရဲ့ virtual address ဖြစ်ရတယ်။ Module base + offset ပုံစံနဲ့ တွက်ကြတာ များတယ်။"
  - "တစ်စိတ်တစ်ပိုင်းပဲ ဖတ်ရရင်လည်း FALSE ပြန်တတ်လို့ bytesRead ကို စစ်သင့်တယ်။"
keywords: [memory, ဖတ်, read memory, scanner]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadProcessMemory(
  HANDLE  hProcess,
  LPCVOID lpBaseAddress,
  LPVOID  lpBuffer,
  SIZE_T  nSize,
  SIZE_T  *lpNumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | OpenProcess ကရတဲ့ handle |
| lpBaseAddress | <span class="sal sal-in">[in]</span> | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ ထဲက ဖတ်ချင်တဲ့ address |
| lpBuffer | <span class="sal sal-out">[out]</span> | ကိုယ့်ဘက်က လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | ဘယ်နှစ် byte ဖတ်မလဲ |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | တကယ်ဖတ်ရတဲ့ byte အရေအတွက် ပြန်ပြောတယ်။ မလိုရင် NULL |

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
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် TRUE။ ကျရင် FALSE + GetLastError()။ အများဆုံးကျ: address မှားတာ (ERROR_INVALID_ADDRESS 487)၊ access မလောက်တာ (5)။

## Example

```c
int value = 0; SIZE_T got = 0;
BOOL ok = ReadProcessMemory(h, (LPCVOID)0x00400000,
    &value, sizeof(value), &got);
if (!ok) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — တခြား process ရဲ့ memory ကို ဖတ်နိုင်တာကြောင့် credential dumping (T1003.001) မှာ LSASS memory ထဲက password hash / ticket တွေကို ဆွဲထုတ်ဖို့ သုံးကြတယ်။ Injection မလုပ်ခင် target ရဲ့ memory layout စစ်တာ၊ cheat / info-stealer က browser process ထဲက token ဖတ်တာမျိုးလည်း ဒီ API ပဲ။

**Defender view** — သူ့တစ်လုံးတည်းနဲ့ Sysmon မှာ တိုက်ရိုက် event မပေါ်ဘူး — ဒါကြောင့် ကာကွယ်သူတွေက အရင်အဆင့် Sysmon Event 10 (ProcessAccess) မှာ VM_READ access ပါလား၊ source က ဘယ်သူလဲ ဆိုတာနဲ့ တွဲကြည့်တယ်။ ETW Threat Intelligence နဲ့ EDR တွေကတော့ cross-process memory read ကို kernel callback ကနေ မြင်နိုင်တယ်။

Defense — LSASS access (Sysmon 10) ကို monitor လုပ်ပြီး Credential Guard နဲ့ LSASS PPL ကို ဖွင့်ထားပါ။
