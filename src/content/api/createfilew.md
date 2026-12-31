---
name: CreateFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  နာမည်က CreateFile ဆိုပေမယ့် ဖိုင်အသစ်လုပ်တာတစ်ခုတည်း မဟုတ်ဘူး။
  ရှိပြီးသားဖိုင်ဖွင့်တာ၊ folder၊ pipe၊ device တွေကိုပါ “ကိုင်တွယ်ဖို့ လက်မှတ်” လိုမျိုး
  <b>handle</b> တစ်ခု ယူပေးတဲ့ API ပါ။ Handle ရပြီးမှ ReadFile / WriteFile တို့နဲ့ ဆက်လုပ်လို့ရတယ်။
why_use: >-
  Windows မှာ ဖိုင်တစ်ခု ဖတ်ချင်/ရေးချင်ရင် အရင်ဆုံး ဒီ API နဲ့ handle ယူရတယ်။
  Handle မရှိဘဲ ဖိုင်ကို တိုက်ရိုက်ထိလို့ မရဘူး။
related: [ReadFile, WriteFile, CloseHandle, NtCreateFile]
pitfalls:
  - "ကျရင် NULL မပြန်ဘူး — INVALID_HANDLE_VALUE ပြန်တယ်။ Beginner တွေ အမှားအများဆုံးနေရာ။"
  - "Handle သုံးပြီးရင် CloseHandle နဲ့ ပိတ်ရတယ်။ မပိတ်ရင် handle leak ဖြစ်ပြီး ဖိုင်ကို တခြား program က ဖွင့်မရတာ ဖြစ်နိုင်တယ်။"
keywords: [file, ဖိုင်, handle, CreateFileA, open file, ဖိုင်ဖွင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateFileW(
  LPCWSTR               lpFileName,
  DWORD                 dwDesiredAccess,
  DWORD                 dwShareMode,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes,
  DWORD                 dwCreationDisposition,
  DWORD                 dwFlagsAndAttributes,
  HANDLE                hTemplateFile
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖွင့်မယ့် ဖိုင်လမ်းကြောင်း။ Unicode စာလုံးနဲ့ ပေးရတယ်။ ဥပမာ `L"C:\\test.txt"` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ချင်လဲ — `GENERIC_READ` ဖတ်မယ်၊ `GENERIC_WRITE` ရေးမယ်၊ နှစ်ခုလုံးဆို `\|` နဲ့တွဲ |
| dwShareMode | <span class="sal sal-in">[in]</span> | DWORD | ကိုယ်ဖွင့်ထားတုန်း တခြား program ကို ဖွင့်ခွင့်ပေးမလား။ `FILE_SHARE_READ` ဆိုရင် တခြားသူ ဖတ်လို့ရတယ် |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန်ဆို `NULL` ပဲပေး။ Security အထူးလိုမှ သုံးတယ် |
| dwCreationDisposition | <span class="sal sal-in">[in]</span> | DWORD | ဖိုင်ရှိပြီးသားဆို ဘာလုပ်မလဲ — `OPEN_EXISTING` ရှိမှဖွင့်၊ `CREATE_ALWAYS` အသစ်ပြန်လုပ် |
| dwFlagsAndAttributes | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန်ဆို `FILE_ATTRIBUTE_NORMAL`။ Async I/O လိုရင် `FILE_FLAG_OVERLAPPED` |
| hTemplateFile | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | ပုံမှန်ဆို `NULL` ပဲ |

## Values

**[dwDesiredAccess, dwShareMode, dwCreationDisposition, dwFlagsAndAttributes Values →](/gwapi/api/createfilew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hTemplateFile`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle ပြန်ရတယ်။ ကျရင် `INVALID_HANDLE_VALUE` ပြန်ရပြီး `GetLastError()` နဲ့ အကြောင်းရင်း စစ်ရတယ်။

## Example

```c
HANDLE h = CreateFileW(L"C:\\test.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... ReadFile(h, ...) ... */
CloseHandle(h);   /* သုံးပြီးရင် ပိတ်ဖို့ မမေ့နဲ့ */
```

## Malicious usage

**Attacker view** — ဒီ API က ဖိုင်ဖွင့်တဲ့ တံခါးပေါက်ဖြစ်လို့ malware တော်တော်များများက ဒီကနေစတယ်။ Ransomware ဆိုရင် စာရွက်စာတမ်းဖိုင်တွေကို ရေးခွင့်နဲ့ ဖွင့်ပြီး အထဲက အချက်အလက်ကို encrypt လုပ်ထားတဲ့ ပုံစံနဲ့ အစားထိုးပစ်တဲ့ သဘောမျိုး သုံးတယ် (Data Encrypted for Impact, MITRE ATT&CK T1486)။ Backup နဲ့ shadow copy တွေကို ပြန်လည်ရယူလို့ မရအောင် ဖျက်ဆီးတဲ့ အဆင့်နဲ့လည်း တွဲလာတတ်တယ် (Inhibit System Recovery, T1490)။ Device နဲ့ pipe တွေကိုလည်း ဒီ API နဲ့ပဲ ဖွင့်လို့ရလို့ driver ဆက်သွယ်မှုနဲ့ named pipe C2 ရဲ့ အစလည်း ဖြစ်နိုင်တယ်။

**Defender view** — Sysmon Event 11 (FileCreate) မှာ extension အသစ်နဲ့ ဖိုင်တွေ အများကြီး ဆက်တိုက်ပေါ်လာတာ၊ Sysmon 23/26 (FileDelete) နဲ့ တွဲဖြစ်နေတာ၊ ပြီးတော့ ပုံမှန် program မဟုတ်ဘဲ user စာရွက်စာတမ်း folder တွေကို အစုလိုက် ဖွင့်နေတာမျိုးပါ။

Defense — backup ကို offline / immutable ထားပါ၊ Controlled Folder Access လို folder ကာကွယ်မှုဖွင့်ထားပြီး ဖိုင်အများကြီး ဆက်တိုက်ပြောင်းလဲနေတဲ့ process ကို alert တင်ပါ။
