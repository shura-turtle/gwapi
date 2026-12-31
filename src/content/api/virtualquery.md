---
name: VirtualQuery
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ထဲက address တစ်ခုက ဘယ်လို memory region ထဲမှာလဲ မေးတာ — committed လား၊ protection ဘာလဲ၊ အရွယ်အစား ဘယ်လောက်လဲ။
why_use: >-
  Memory scanner တွေ၊ debugger တွေက address space ကို လျှောက်စစ်ဖို့ သုံးတယ်။ Address တစ်ခု ဖတ်လို့ရမရ စစ်ချင်ရင် IsBadReadPtr အစား ဒါကိုသုံးသင့်တယ်။
related: [VirtualAlloc, VirtualProtect, IsBadReadPtr]
pitfalls:
  - "Region တစ်ခုချင်းစီ မေးရတာမို့ address space အကုန်စစ်ချင်ရင် loop ပတ်ပြီး နောက် region ကို ဆက်သွားရတယ်။"
keywords: [memory, query, region, scan, mbi]
last_updated: "2026-12-30"
---

## Prototype

```c
SIZE_T VirtualQuery(
  LPCVOID                   lpAddress,
  PMEMORY_BASIC_INFORMATION lpBuffer,
  SIZE_T                    dwLength
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | မေးချင်တဲ့ address |
| lpBuffer | <span class="sal sal-out">[out]</span> | အဖြေထည့်မယ့် `MEMORY_BASIC_INFORMATION` struct |
| dwLength | <span class="sal sal-in">[in]</span> | Struct အရွယ်အစား — `sizeof(MEMORY_BASIC_INFORMATION)` |

## MEMORY_BASIC_INFORMATION ထဲက အရေးကြီးတာတွေ

| Field | Meaning |
|---|---|
| BaseAddress | Region စတဲ့ address |
| RegionSize | Region အရွယ်အစား |
| State | `MEM_COMMIT` / `MEM_RESERVE` / `MEM_FREE` |
| Protect | လက်ရှိ protection |
| Type | `MEM_PRIVATE` / `MEM_IMAGE` (DLL/exe) / `MEM_MAPPED` |

## Values

**[MEMORY_BASIC_INFORMATION.State, MEMORY_BASIC_INFORMATION.Type, Protect / AllocationProtect Values →](/gwapi/api/virtualquery/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value

Buffer ထဲ ရေးလိုက်တဲ့ byte အရေအတွက်။ 0 ဆိုရင် ကျတယ်။

## Example

```c
MEMORY_BASIC_INFORMATION mbi;
VirtualQuery(addr, &mbi, sizeof(mbi));
if (mbi.State == MEM_COMMIT && (mbi.Protect & PAGE_READWRITE))
    printf("writable region, size %zu\n", mbi.RegionSize);
```
