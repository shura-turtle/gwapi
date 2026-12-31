---
name: GetComputerNameW
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  ဒီစက်ရဲ့ နာမည် (computer name) ပြန်ပေးတာ။ A version က
  GetComputerNameA။
why_use: >-
  Log မှာ ဘယ်စက်က လာလဲ မှတ်ဖို့၊ network မှာ ကိုယ့်စက်ကို
  ဖော်ပြဖို့ သုံးတယ်။
related: [GetUserNameW, GetWindowsDirectoryW]
pitfalls:
  - "ဒါက NetBIOS နာမည်အတို (အများဆုံး 15 စာလုံး) ပဲ ပေးတယ်။ DNS နာမည်အပြည့် လိုချင်ရင် GetComputerNameExW သုံး။"
  - "Buffer သေးရင် FALSE ပြန်ပြီး nSize ထဲမှာ လိုအပ်တဲ့ အရွယ်အစား ထည့်ပေးတယ်။"
keywords: [computer name, GetComputerNameA, စက်နာမည်, hostname]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetComputerNameW(
  LPWSTR  lpBuffer,
  LPDWORD nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | နာမည် လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-inout">[in, out]</span> | LPDWORD | အဝင်မှာ buffer အရွယ်အစား (စာလုံး၊ အဆုံးသတ် `\0` အပါ)၊ အထွက်မှာ တကယ်ရေးလိုက်တဲ့ စာလုံးအရေအတွက် (`\0` မပါ) |

Buffer အရွယ်အစားက `MAX_COMPUTERNAME_LENGTH + 1` (16) ဆိုရင် လုံလောက်တယ်။

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAX_COMPUTERNAME_LENGTH` | `0xF (15)` | Computer နာမည် အရှည်ဆုံး (NetBIOS) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးရင် `FALSE` + `ERROR_BUFFER_OVERFLOW` (111)၊ `nSize` မှာ လိုတဲ့ အရွယ်အစား (`\0` အပါ) ရတယ်။

## Example

```c
WCHAR name[MAX_COMPUTERNAME_LENGTH + 1];
DWORD size = MAX_COMPUTERNAME_LENGTH + 1;
if (GetComputerNameW(name, &size))
    wprintf(L"computer: %s\n", name);
```
