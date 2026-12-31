---
name: CreateRemoteThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ထဲမှာ thread အသစ်တစ်ခု စဖွင့်ပေးတာ။ အဲဒီ thread က ကိုယ်ညွှန်တဲ့
  address က code ကို run တယ်။ Classic DLL injection ရဲ့ နောက်ဆုံးအဆင့်။
why_use: >-
  Target ထဲ ရေးထားတဲ့ code / LoadLibraryW ကို run ဖို့။
  လိုတဲ့ access: <code>PROCESS_CREATE_THREAD | PROCESS_VM_OPERATION | PROCESS_VM_WRITE</code>။
related: [OpenProcess, VirtualAllocEx, process-access]
pitfalls:
  - "Chain အပြည့်အစုံ: OpenProcess → VirtualAllocEx (နေရာယူ) → WriteProcessMemory (DLL path ရေး) → CreateRemoteThread (LoadLibraryW run) → CloseHandle တွေ။ ဒါက classic DLL injection ပဲ။"
keywords: [thread, injection, remote thread, dll injection]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateRemoteThread(
  HANDLE                 hProcess,
  LPSECURITY_ATTRIBUTES  lpThreadAttributes,
  SIZE_T                 dwStackSize,
  LPTHREAD_START_ROUTINE lpStartAddress,
  LPVOID                 lpParameter,
  DWORD                  dwCreationFlags,
  LPDWORD                lpThreadId
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | ပစ်မှတ် process ရဲ့ handle — OpenProcess ကရတာ |
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | ပုံမှန် NULL |
| dwStackSize | <span class="sal sal-in">[in]</span> | 0 ဆိုရင် default |
| lpStartAddress | <span class="sal sal-in">[in]</span> | Thread စမယ့် address — target process ထဲက address ဖြစ်ရတယ်။ DLL injection မှာ LoadLibraryW address |
| lpParameter | <span class="sal sal-in">[in]</span> | Thread function ကို ပေးမယ့် argument — ဥပမာ DLL path ရေးထားတဲ့ memory address |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | 0 = ချက်ချင်း run၊ CREATE_SUSPENDED = ရပ်ထားပြီး နောက်မှ ResumeThread |
| lpThreadId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Thread ID ပြန်ပြောတယ်။ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwCreationFlags — thread ဖန်တီးတဲ့ flag များ

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | ချက်ချင်း run တယ် |
| `CREATE_SUSPENDED` | `0x00000004` | ရပ်ထားပြီး စတယ် — ResumeThread မှ run |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize က reserve အရွယ် (commit မဟုတ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |

## Return value

အောင်မြင်ရင် thread handle — WaitForSingleObject နဲ့ ပြီးတဲ့ထိ စောင့်လို့ရတယ်။ ကျရင် NULL + GetLastError()။

## Malicious usage

**Attacker view** — Classic DLL injection (T1055.001) ရဲ့ နောက်ဆုံးအဆင့် — target process ထဲမှာ thread အသစ်ဖွင့်ပြီး ရေးထားတဲ့ code / LoadLibrary ကို run စေတယ်။ ဒီ API ကို တခြား process ထဲ thread ဖွင့်ဖို့ ပုံမှန် legit software က သိပ်မသုံးလို့ signal က တော်တော်ရှင်းတယ်။

**Defender view** — Sysmon Event ID 8 (CreateRemoteThread) က source process၊ target process၊ StartAddress ကို မှတ်ပေးတယ်။ StartAddress က LoadLibraryA/W ဖြစ်နေတာ၊ ဒါမှမဟုတ် private RWX memory ထဲကို ညွှန်နေတာက injection ရဲ့ လက္ခဏာပဲ။ ETW Threat Intelligence ကလည်း remote thread creation ကို မြင်နိုင်တယ်။

Defense — Sysmon Event 8 ကို default alert ထားပြီး StartAddress က module မဟုတ်တဲ့ private memory ဖြစ်ရင် အထူးသတိထားပါ။
