---
name: VirtualFreeEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ထဲမှာ VirtualAllocEx နဲ့ ယူထားတဲ့ memory ကို ပြန်လွှတ်တာ။
why_use: >-
  Injection ပြီးရင် target ထဲ ယူထားတဲ့နေရာကို သန့်ရှင်းဖို့။ မလွှတ်ရင် target process ထဲမှာ memory leak ကျန်တယ်။ လိုတဲ့ access: `PROCESS_VM_OPERATION`။
related: [VirtualAllocEx, VirtualFree, WriteProcessMemory]
pitfalls:
  - "MEM_RELEASE ဆိုရင် dwSize 0၊ address က VirtualAllocEx ပြန်ပေးတဲ့ အစ address အတိအကျ ဖြစ်ရမယ်။"
keywords: [memory, free, remote, ပြန်လွှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualFreeEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  dwFreeType
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | ပစ်မှတ် process ရဲ့ handle — OpenProcess ကရတာ |
| lpAddress | <span class="sal sal-in">[in]</span> | VirtualAllocEx ပြန်ပေးထားတဲ့ address |
| dwSize | <span class="sal sal-in">[in]</span> | `MEM_RELEASE` ဆိုရင် 0 |
| dwFreeType | <span class="sal sal-in">[in]</span> | `MEM_RELEASE` အကုန်လွှတ်၊ `MEM_DECOMMIT` commit ပဲဖြုတ် |

## Values


### dwFreeType — MEM_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MEM_DECOMMIT` | `0x00004000` | Commit လုပ်ထားတာ ပြန်ရုပ် — data ပျောက်တယ်၊ address နေရာက reserve ဆက်ရှိတယ် |
| `MEM_RELEASE` | `0x00008000` | နေရာတစ်ခုလုံး ပြန်ပေး — reserve + commit အကုန် ပျောက်တယ်။ dwSize က 0 ဖြစ်ရမယ် |
| `MEM_COALESCE_PLACEHOLDERS` | `0x00000001` | Placeholder တွေကို ပြန်ပေါင်းပေး (MEM_RELEASE နဲ့ တွဲ) |
| `MEM_PRESERVE_PLACEHOLDER` | `0x00000002` | Placeholder ကို ဆက်ထားခဲ့ (MEM_RELEASE နဲ့ တွဲ) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

TRUE / FALSE + GetLastError()။

## Example

```c
VirtualFreeEx(h, mem, 0, MEM_RELEASE);
```
