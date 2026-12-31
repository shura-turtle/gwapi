---
name: DuplicateHandle
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Handle တစ်ခုကို ပွားပေးတာ — ကိုယ့် process ထဲမှာပဲ ဖြစ်ဖြစ်၊ တခြား process ထဲကို ပို့ပေးတာပဲ ဖြစ်ဖြစ်။
why_use: >-
  Child process ကို ဖိုင်/pipe handle လက်ဆင့်ကမ်းပေးဖို့၊ ဒါမှမဟုတ် handle တစ်ခုကို access လျှော့ပြီး (read-only လို) ပွားပေးဖို့ သုံးတယ်။ IPC ရဲ့ အခြေခံ နည်းတစ်ခုပဲ။
related: [SetHandleInformation, GetHandleInformation, CreateProcessW, CloseHandle, OpenProcess]
pitfalls:
  - "ပွားရတဲ့ handle အသစ်ကို CloseHandle နဲ့ ပိတ်ရမယ် — မပိတ်ရင် leak ဖြစ်တယ်။ DUPLICATE_CLOSE_SOURCE သုံးရင်တော့ မူရင်း အလိုအလျောက် ပိတ်တယ်။"
  - "တခြား process ထဲ ပွားပေးရင် source/target process handle တွေမှာ PROCESS_DUP_HANDLE (0x0040) access လိုတယ်။"
  - "ပြန်ရတဲ့ handle နံပါတ်က target process ရဲ့ နံပါတ် — ကိုယ့် process မှာ တိုက်ရိုက် သုံးလို့မရဘူး၊ အဲဒီနံပါတ်ကို target ကို တစ်နည်းနည်းနဲ့ (pipe, command line) ပို့ပေးရတယ်။"
  - "DUPLICATE_SAME_ACCESS ပေးရင် dwDesiredAccess ကို လျစ်လျူရှုတယ်။"
keywords: [duplicate, ပွား, handle ပို့, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateHandle(
  HANDLE  hSourceProcessHandle,
  HANDLE  hSourceHandle,
  HANDLE  hTargetProcessHandle,
  LPHANDLE lpTargetHandle,
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  DWORD   dwOptions
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSourceProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | မူရင်း handle ရှိတဲ့ process |
| hSourceHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပွားမယ့် handle |
| hTargetProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပွားထားတာ ရောက်သွားမယ့် process |
| lpTargetHandle | <span class="sal sal-out">[out]</span> | LPHANDLE | Handle အသစ် ရေးပေးမယ့် နေရာ |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Handle အသစ်ရဲ့ access (SAME_ACCESS ဆို မလို) |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Child ကို အမွေ ပေးမလား |
| dwOptions | <span class="sal sal-in">[in]</span> | DWORD | DUPLICATE_* flag တွေ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### DUPLICATE_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `DUPLICATE_CLOSE_SOURCE` | `0x00000001` | ပွားပြီးရင် မူရင်း handle ကို ပိတ်ပစ် |
| `DUPLICATE_SAME_ACCESS` | `0x00000002` | မူရင်း access အတိုင်း အတူတူ ပေး |
| `PROCESS_DUP_HANDLE` | `0x00000040` | တခြား process အတွက် လိုတဲ့ access |
| `GENERIC_READ` | `0x80000000` | ဖတ်ခွင့် |
| `GENERIC_WRITE` | `0x40000000` | ရေးခွင့် |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Handle မမှန်ဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPHANDLE` | HANDLE variable ရဲ့ လိပ်စာ — API က handle အသစ် ရေးပေးဖို့ |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE` + lpTargetHandle မှာ handle အသစ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
HANDLE hDup = NULL;
/* ကိုယ့် process ထဲမှာပဲ read-only အဖြစ် ပွား */
if (DuplicateHandle(GetCurrentProcess(), hFile,
                    GetCurrentProcess(), &hDup,
                    GENERIC_READ, FALSE, 0)) {
    /* hDup သုံး */
    CloseHandle(hDup);
}
```

## Malicious usage

**Attacker view** — ရှိပြီးသား handle ကို ပွားယူတဲ့ API ကို credential ခိုးတဲ့ နည်းလမ်းမှာ သုံးတယ် — တခြား process (ဥပမာ LSASS) ရဲ့ handle ကို ပွားယူပြီး အဲဒီ process ရဲ့ memory ကို ဖတ်ကာ password hash တွေ ထုတ်ယူတဲ့ သဘောပါ (LSASS Memory, T1003.001)။ တိုက်ရိုက် LSASS ကို ဖွင့်တာထက် သတိထားမိဖို့ ခက်အောင် လုပ်တဲ့ ပုံစံလည်း ဖြစ်တယ်။

**Defender view** — Sysmon Event 10 (ProcessAccess) မှာ lsass.exe ကို ပစ်မှတ်ထားတဲ့ access တွေ၊ ပုံမှန် program မဟုတ်ဘဲ handle အများကြီး ကိုင်ထားတဲ့ process တွေပါ။

Defense — LSASS ကို Protected Process Light (PPL) နဲ့ Credential Guard ဖွင့်ထားပြီး Sysmon 10 မှာ lsass access ကို alert တင်ပါ။
