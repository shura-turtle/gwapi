---
name: VirtualFree
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  VirtualAlloc နဲ့ ယူထားတဲ့ memory ကို ပြန်လွှတ်တာ၊ ဒါမှမဟုတ် commit ကို ပြန်ဖြုတ်တာ (decommit)။
why_use: >-
  Memory leak မဖြစ်အောင် သုံးပြီးရင် ပြန်လွှတ်ရတယ်။ Reserve ထားတဲ့နေရာကြီးထဲက တစ်ပိုင်းကို RAM ပြန်ပေးချင်ရင် decommit လုပ်တယ်။
related: [VirtualAlloc, VirtualFreeEx]
pitfalls:
  - "MEM_RELEASE သုံးရင် dwSize က 0 ဖြစ်ရမယ်၊ address က VirtualAlloc ပြန်ပေးတဲ့ အစ address အတိအကျ ဖြစ်ရမယ်။ မဟုတ်ရင် ကျတယ်။"
keywords: [memory, free, ပြန်လွှတ်, decommit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualFree(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  dwFreeType
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | လွှတ်မယ့် address |
| dwSize | <span class="sal sal-in">[in]</span> | အရွယ်အစား။ `MEM_RELEASE` ဆိုရင် 0 ပဲပေးရတယ် |
| dwFreeType | <span class="sal sal-in">[in]</span> | `MEM_RELEASE` = အကုန်ပြန်လွှတ်၊ `MEM_DECOMMIT` = commit ပဲဖြုတ်၊ reserve ကျန်တယ် |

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
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

အောင်မြင်ရင် TRUE၊ ကျရင် FALSE + GetLastError()။

## Example

```c
VirtualFree(mem, 0, MEM_RELEASE);   /* အကုန်လွှတ် */
/* ဒါမှမဟုတ် တစ်ပိုင်းပဲ decommit: */
VirtualFree(mem, 4096, MEM_DECOMMIT);
```
