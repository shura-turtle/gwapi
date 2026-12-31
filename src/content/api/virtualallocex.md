---
name: VirtualAllocEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ရဲ့ memory ထဲမှာ နေရာလွတ် တောင်းယူတာ။
  ကိုယ့် process အတွက်ဆို VirtualAlloc၊ တခြားသူအတွက်ဆို Ex ပါတယ်။
why_use: >-
  Injection chain မှာ ပထမအဆင့် — target ထဲ နေရာယူ၊ WriteProcessMemory နဲ့ data/code ရေး၊
  CreateRemoteThread နဲ့ run။ လိုတဲ့ access: <code>PROCESS_VM_OPERATION</code>။
related: [WriteProcessMemory, CreateRemoteThread, VirtualAlloc]
pitfalls:
  - "သုံးပြီးရင် VirtualFreeEx နဲ့ ပြန်လွှတ်ရတယ်။ RWX page က detection အလွယ်ဆုံးမို့ လိုမှ execute ပေး။"
keywords: [memory, နေရာယူ, alloc, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID VirtualAllocEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flAllocationType,
  DWORD  flProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | ပစ်မှတ် process ရဲ့ handle — OpenProcess ကရတာ |
| lpAddress | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | လိုချင်တဲ့ address။ ပုံမှန် NULL ပေး — Windows က ရွေးပေးတယ် |
| dwSize | <span class="sal sal-in">[in]</span> | တောင်းမယ့် အရွယ်အစား (bytes) |
| flAllocationType | <span class="sal sal-in">[in]</span> | ပုံမှန် `MEM_COMMIT \| MEM_RESERVE` |
| flProtect | <span class="sal sal-in">[in]</span> | Page protection — `PAGE_READWRITE` data အတွက်၊ code run မယ်ဆို `PAGE_EXECUTE_READWRITE` (antivirus သံသယအများဆုံး) |

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/api/virtualallocex/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

အောင်မြင်ရင် target process ထဲက address ပြန်ရတယ်။ ကျရင် NULL + GetLastError()။

## Example

```c
LPVOID mem = VirtualAllocEx(h, NULL, 4096,
    MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
if (!mem) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — တခြား process ထဲမှာ memory နေရာအသစ် တောင်းပေးတဲ့ API ဖြစ်လို့ injection chain ရဲ့ ဒုတိယအဆင့် ပုံမှန်ပဲ — OpenProcess နဲ့ ဖွင့်၊ ဒီကောင်နဲ့ RWX memory တောင်း၊ WriteProcessMemory နဲ့ code ရေး၊ CreateRemoteThread / APC နဲ့ run (T1055.001 / T1055.004)။ Process hollowing (T1055.012) မှာလည်း အစားထိုးမယ့် image အတွက် နေရာတောင်းဖို့ သုံးတယ်။

**Defender view** — Sysmon 10 မှာ VM_OPERATION access၊ target process ထဲမှာ private executable (RWX) region အသစ် ပေါ်လာတာ၊ ပြီးရင် Sysmon 8 (CreateRemoteThread) လိုက်လာတာ။ ETW Threat Intelligence က remote allocation ကို kernel ကနေ မြင်နိုင်တယ်။

Defense — တခြား process ထဲ RWX allocation လုပ်တာကို EDR rule နဲ့ စောင့်ကြည့်ပြီး Sysmon 8+10 chain ကို တွဲ alert လုပ်ပါ။
