---
name: QueryFullProcessImageNameW
dll: kernel32.dll
header: winbase.h
category: process-thread
status: documented
min_windows: Windows Vista+
summary: >-
  Process တစ်ခုရဲ့ exe ဖိုင် လမ်းကြောင်းအပြည့် (ဥပမာ C:\Windows\notepad.exe) ကို
  ယူတာ။ W ဆိုတာ Unicode (wide char) version။
why_use: >-
  PID ကနေ "ဒါ ဘယ် program လဲ၊ ဘယ်ဖိုင်ကလဲ" သိချင်ရင် သုံးတယ်။
  PROCESS_QUERY_LIMITED_INFORMATION လို access အနည်းဆုံးနဲ့လည်း ရလို့
  admin process တွေကိုပါ နာမည်ယူလို့ ရတတ်တယ် — ဒါက သူ့အားသာချက်။
related: [OpenProcess, GetProcessImageFileNameW, GetModuleFileNameExW]
pitfalls:
  - "lpdwSize က ဝင်တုန်းက buffer အရွယ်အစား (စာလုံးအရေအတွက်)၊ ထွက်လာတော့ ရေးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (နောက်ဆုံး null မပါ)။ နှစ်ခါသုံးရတဲ့ parameter ဆိုတာ သတိထား။"
  - "Buffer သေးလွန်းရင် FALSE ပြန်ပြီး GetLastError က ERROR_INSUFFICIENT_BUFFER (122) ဖြစ်တယ်။ Buffer ကြီးကြီး (32768) ပေးထားရင် စိတ်ချရတယ်။"
keywords: [process path, exe path, image name, process နာမည်, ဖိုင်လမ်းကြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryFullProcessImageNameW(
  HANDLE hProcess,
  DWORD  dwFlags,
  LPWSTR lpExeName,
  PDWORD lpdwSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) ဒါမှမဟုတ် `PROCESS_QUERY_LIMITED_INFORMATION` (`0x1000`) access ပါရမယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | လမ်းကြောင်း ပုံစံ ရွေးတာ။ အောက်က တန်ဖိုးများ table ကြည့် |
| lpExeName | <span class="sal sal-out">[out]</span> | LPWSTR | အဖြေ လမ်းကြောင်း ရေးထည့်ပေးမယ့် Unicode စာသား buffer |
| lpdwSize | <span class="sal sal-inout">[in, out]</span> | PDWORD | ဝင်တုန်း — buffer အရွယ်အစား (စာလုံးအရေအတွက်)။ ထွက်လာတော့ — ရေးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (နောက်ဆုံး null စာလုံး မပါ) |

## Values

### dwFlags — လမ်းကြောင်း ပုံစံ

| Name | Hex | Meaning |
|---|---|---|
| (0 — နာမည်မရှိ) | `0x00000000` | Win32 ပုံစံ လမ်းကြောင်း။ ဥပမာ `C:\Windows\System32\notepad.exe`။ ပုံမှန် ဒါပဲ သုံးတယ် |
| `PROCESS_NAME_NATIVE` | `0x00000001` | Native (NT) ပုံစံ လမ်းကြောင်း။ ဥပမာ `\Device\HarddiskVolume3\Windows\System32\notepad.exe`။ Drive စာလုံး (C:) မပါဘူး |

### hProcess မှာ လိုတဲ့ access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် အပြည့်အစုံ မေးခွင့် |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့်။ ဒီ API အတွက် ဒါလေးနဲ့ လုံလောက်ပြီး ရဖို့ ပိုလွယ်တယ် |

နှစ်ခုထဲက တစ်ခုပါရင် ရပြီ။ `OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid)`
နဲ့ handle ယူတာက အကောင်းဆုံးအကျင့်။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Process ကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| `LPWSTR` | Unicode (wide char, တစ်လုံး 2 byte) စာသားရဲ့ လိပ်စာ |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ။ API က အဲဒီထဲ အဖြေ ရေးထည့်ပေးတယ် |
| **Image** | ဒီနေရာမှာ ပုံမဟုတ်ဘူး — disk ပေါ်က exe ဖိုင်ကိုယ်တိုင်ကို ခေါ်တာ |
| **Native path** | Windows အတွင်းပိုင်း (kernel) သုံးတဲ့ လမ်းကြောင်းပုံစံ။ Drive စာလုံးအစား `\Device\HarddiskVolume3` လို device နာမည် သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ buffer ထဲမှာ null နဲ့ဆုံးတဲ့ လမ်းကြောင်း၊
`*lpdwSize` ထဲမှာ စာလုံးအရေအတွက် (null မပါ)။
ကျရင် `FALSE` — `GetLastError()` ကြည့်ရတယ်။ Buffer သေးရင်
`ERROR_INSUFFICIENT_BUFFER` (122)၊ access မလုံလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD pid = GetCurrentProcessId();
    HANDLE h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid);
    if (!h) { printf("open fail: %lu\n", GetLastError()); return 1; }

    WCHAR path[MAX_PATH];
    DWORD size = MAX_PATH;
    if (QueryFullProcessImageNameW(h, 0, path, &size))
        printf("%ls (%lu chars)\n", path, size);
    else
        printf("query fail: %lu\n", GetLastError());

    CloseHandle(h);
    return 0;
}
```
