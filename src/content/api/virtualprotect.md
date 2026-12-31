---
name: VirtualProtect
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ထဲက memory page တွေရဲ့ protection ကို ပြောင်းတာ — ဥပမာ read-only ကို writable လုပ်တာ၊ writable ကို executable လုပ်တာ။
why_use: >-
  Code patch လုပ်ချင်ရင် (hook, crack)၊ ဒါမှမဟုတ် data Written page ကို execute လုပ်ချင်ရင် အရင် protection ပြောင်းရတယ်။
related: [VirtualAlloc, VirtualProtectEx, VirtualQuery]
pitfalls:
  - "Protection ပြောင်းတာ page တစ်ခုလုံး သက်ရောက်တယ် — ကိုယ်ပြောင်းချင်တဲ့ byte ပဲ မဟုတ်ဘူး။"
  - "RWX (read+write+execute) page တွေက antivirus detection အလွယ်ဆုံးမို့ လိုတဲ့အချိန်ပဲ ဖွင့်၊ ပြီးရင် ပြန်ပိတ်။"
keywords: [memory, protect, rwx, page protection, patch]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualProtect(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flNewProtect,
  PDWORD lpflOldProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | ပြောင်းမယ့် နေရာရဲ့ address |
| dwSize | <span class="sal sal-in">[in]</span> | အရွယ်အစား (bytes)။ ထိတဲ့ page အကုန် ပြောင်းတယ် |
| flNewProtect | <span class="sal sal-in">[in]</span> | အသစ် protection — `PAGE_READWRITE`, `PAGE_EXECUTE_READ`, `PAGE_EXECUTE_READWRITE` စသည် |
| lpflOldProtect | <span class="sal sal-out">[out]</span> | အရင် protection ကို ဒီထဲ ပြန်ထည့်ပေးတယ်။ နောက်မှ ပြန်ထားချင်ရင် သိမ်းထား။ NULL ပေးလို့မရဘူး |

## Values

**[flNewProtect (PAGE_*) Values →](/gwapi/api/virtualprotect/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

TRUE / FALSE + GetLastError()။

## Example

```c
DWORD old;
VirtualProtect(addr, 16, PAGE_EXECUTE_READWRITE, &old);
/* ... patch လုပ် ... */
VirtualProtect(addr, 16, old, &old);   /* မူလအတိုင်း ပြန်ထား */
FlushInstructionCache(GetCurrentProcess(), addr, 16);
```

## Malicious usage

**Attacker view** — Memory ရဲ့ permission ပြောင်းပေးတာကြောင့် loader တွေက အရင် RW အဖြစ် ရေးထားတဲ့ payload ကို RX ပြောင်းပြီး run ဖို့ သုံးကြတယ် — W^X ကို ရှောင်တဲ့ ပုံစံပဲ (T1620 / defense evasion)။ ကိုယ့် code section ကို writable လုပ်ပြီး patch လုပ်တာ၊ hook ဖြုတ်တာမျိုးလည်း ဒီ API နဲ့ပဲ လုပ်ကြတယ်။

**Defender view** — private memory က RW ကနေ RX/RWX ပြောင်းသွားတာ၊ image section တွေ writable ဖြစ်သွားတာ။ EDR / ETW Threat Intelligence က protection change ကို မှတ်နိုင်ပြီး၊ Sysmon မှာတော့ တိုက်ရိုက် event မရှိလို့ chain နဲ့ တွဲကြည့်ရတယ်။

Defense — RW→RX protection flip ကို EDR telemetry မှာ စောင့်ကြည့်ပြီး unsigned process တွေရဲ့ executable memory အပြောင်းအလဲကို alert လုပ်ပါ။
