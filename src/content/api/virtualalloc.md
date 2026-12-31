---
name: VirtualAlloc
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ရဲ့ memory ထဲမှာ page အလိုက် နေရာတောင်းယူတာ။ malloc နဲ့ မတူဘူး — ဒါက OS ဆီက တိုက်ရိုက် page ယူတာ။
why_use: >-
  ကြီးတဲ့ buffer လိုရင်၊ page protection ကိုယ်တိုင် ထိန်းချင်ရင်၊ code ကို memory ထဲ တင်ပြီး run ချင်ရင် သုံးတယ်။ သာမန် data အတွက်တော့ malloc/HeapAlloc က ပိုလွယ်တယ်။
related: [VirtualFree, VirtualProtect, VirtualAllocEx]
pitfalls:
  - "MEM_RESERVE ပဲလုပ်ပြီး MEM_COMMIT မလုပ်ရင် ထိလို့မရဘူး — ထိရင် crash တယ်။"
  - "ပြန်လွှတ်တဲ့အခါ VirtualFree နဲ့ MEM_RELEASE သုံးရတယ်၊ size က 0 ပေးရတယ်။"
keywords: [memory, alloc, page, နေရာယူ]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID VirtualAlloc(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flAllocationType,
  DWORD  flProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | လိုချင်တဲ့ address။ ပုံမှန် `NULL` — Windows က ရွေးပေးတယ် |
| dwSize | <span class="sal sal-in">[in]</span> | တောင်းမယ့် အရွယ်အစား (bytes)။ Page အရွယ် (4096) အထိ round up ဖြစ်တယ် |
| flAllocationType | <span class="sal sal-in">[in]</span> | `MEM_RESERVE` = နေရာဦးထား၊ `MEM_COMMIT` = တကယ်သုံးလို့ရအောင်လုပ်။ ပုံမှန် နှစ်ခုတွဲ `MEM_COMMIT \| MEM_RESERVE` |
| flProtect | <span class="sal sal-in">[in]</span> | `PAGE_READWRITE` ပုံမှန်၊ code run မယ်ဆို `PAGE_EXECUTE_READWRITE` |

## Reserve နဲ့ Commit ဘာကွာလဲ

Reserve က “ဒီနေရာ ငါ့အတွက် ဖယ်ထား” လို့ မှတ်ထားရုံပဲ၊ RAM တကယ်မပေးသေးဘူး။ Commit လုပ်မှ page ကို ထိလို့ရတယ်။ ကြီးတဲ့နေရာကို အရင် reserve လုပ်ပြီး လိုသလောက် နည်းနည်းချင်း commit လုပ်တဲ့ ပုံစံမှာ ခွဲသုံးကြတယ်။

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/api/virtualalloc/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် ရတဲ့ memory ရဲ့ စတဲ့ address။ ကျရင် `NULL` + GetLastError()။

## Example

```c
LPVOID mem = VirtualAlloc(NULL, 4096,
    MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
if (!mem) { printf("fail: %lu\n", GetLastError()); return 1; }
memset(mem, 0, 4096);
VirtualFree(mem, 0, MEM_RELEASE);
```

## Malicious usage

**Attacker view** — ကိုယ့် process ထဲမှာပဲ memory တောင်းတာမို့ သူ့ဘာသာ အန္တရာယ်မကြီးပေမယ့် shellcode loader တွေက decrypt လုပ်ထားတဲ့ payload ကို ထားဖို့ executable memory တောင်းရာမှာ အသုံးများတယ်။ ဒါက defense evasion / in-memory execution (T1620 Reflective Code Loading နဲ့ ဆက်စပ်) ရဲ့ အစိတ်အပိုင်းပဲ — file အဖြစ် disk ပေါ် မချဘဲ memory ထဲကပဲ run တာ။

**Defender view** — RWX (ဖတ်+ရေး+run) memory တောင်းတာက သံသယ signal တစ်ခု၊ အထူးသဖြင့် Office / script host လို ပုံမှန် မတောင်းသင့်တဲ့ process တွေမှာ။ EDR တွေက private executable region ပေါ်လာပြီး အဲဒီကနေ thread စတာကို ETW / kernel callback နဲ့ စောင့်ကြည့်တယ်။ Sysmon မှာတော့ တိုက်ရိုက် event မရှိဘူး။

Defense — RWX private memory + အဲဒီက စတဲ့ thread ကို EDR မှာ alert ထားပြီး AMSI / script scanning ကို ဖွင့်ထားပါ။
