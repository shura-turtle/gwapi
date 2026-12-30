---
name: NtCreateUserProcess
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: Vista+
summary: >-
  CreateProcessW အောက်က တကယ့် NT function။ Process + ပထမ thread ကို တစ်ခါတည်း ဆောက်တယ်။ Parameter အများကြီးနဲ့ အရှုပ်ဆုံး NT API တွေထဲက တစ်ခု။
why_use: >-
  Process ဆောက်ပုံကို အသေးစိတ် ထိန်းချင်တဲ့အခါ (attribute list, parent spoofing research) သုံးတယ်။ ပုံမှန်ဆို CreateProcessW ပဲ။
related: [NtTerminateProcess, NtCreateThreadEx]
pitfalls:
  - "Documented alternative: CreateProcessW / CreateProcessAsUserW။"
  - "Vista မတိုင်ခင် မရှိဘူး။ Struct ပုံစံတွေ version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateUserProcess ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, create process, ps_attribute_list]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateUserProcess(
  PHANDLE                    ProcessHandle,
  PHANDLE                    ThreadHandle,
  ACCESS_MASK                ProcessDesiredAccess,
  ACCESS_MASK                ThreadDesiredAccess,
  POBJECT_ATTRIBUTES         ProcessObjectAttributes,
  POBJECT_ATTRIBUTES         ThreadObjectAttributes,
  ULONG                      ProcessFlags,
  ULONG                      ThreadFlags,
  PRTL_USER_PROCESS_PARAMETERS ProcessParameters,
  PPS_CREATE_INFO            CreateInfo,
  PPS_ATTRIBUTE_LIST         AttributeList
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ProcessHandle / ThreadHandle | PHANDLE | ရလာမယ့် process/thread ရဲ့ လက်မှတ်နံပါတ် (handle) (OUT) |
| ProcessDesiredAccess / ThreadDesiredAccess | ACCESS_MASK | တောင်းတဲ့ access |
| ProcessFlags / ThreadFlags | ULONG | PROCESS_CREATE_FLAGS_* / THREAD_CREATE_FLAGS_* |
| ProcessParameters | PRTL_USER_PROCESS_PARAMETERS | Image path, command line, environment, window title စတဲ့ စတင်မှု အချက်အလက် |
| CreateInfo | PPS_CREATE_INFO | ဆောက်ပုံ အဆင့်ဆင့် အချက်အလက် ပြန်ပြောတယ် |
| AttributeList | PPS_ATTRIBUTE_LIST | Parent process, လက်မှတ်နံပါတ် (handle) list စတဲ့ attribute တွေ |

## တန်ဖိုးများ

**[ProcessFlags / ThreadFlags အဓိကများ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntcreateuserprocess/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle / ThreadHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`AttributeList`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle လက်မှတ်နံပါတ် ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |
| 0xC0000034 STATUS_OBJECT_NAME_NOT_FOUND | Image file မတွေ့ဘူး |
