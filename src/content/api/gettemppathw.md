---
name: GetTempPathW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Temp folder လမ်းကြောင်း ယူတာ — ပုံမှန် C:\Users\<user>\AppData\Local\Temp\
  ဆိုတဲ့နေရာ။ ကိုယ်တိုင် လမ်းကြောင်း မခန့်မှန်းဘဲ ဒီ API နဲ့ မေးရတယ်။
why_use: >-
  ခဏသုံးဖိုင် ထားဖို့နေရာ လိုတဲ့အခါ။ User တစ်ယောက်နဲ့တစ်ယောက်
  temp နေရာ မတူနိုင်လို့ hardcode မလုပ်သင့်ဘူး။
related: [GetTempFileNameW, CreateFileW, DeleteFileW]
pitfalls:
  - "ပြန်လာတဲ့ လမ်းကြောင်းအဆုံးမှာ backslash (\\) ပါပြီးသား — နောက်ထပ် မထည့်နဲ့။"
  - "Buffer သေးရင် လိုတဲ့အရွယ်အစားကို return ပြန်ပေးတယ် — အဲဒီအရွယ်နဲ့ ပြန်ခေါ်ရတယ်။"
keywords: [temp, tmp, folder, GetTempPathA]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetTempPathW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (WCHAR အရေအတွက်) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | လမ်းကြောင်း ပြန်ထည့်ပေးမယ့် buffer |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAX_PATH` | `0x104 (260)` | ပုံမှန် လမ်းကြောင်း အရှည်ဆုံး — ရှည်တဲ့ လမ်းကြောင်းဆို buffer ကြီးကြီး ပေး |
| `ERROR_INSUFFICIENT_BUFFER` | `0x7A (122)` | Buffer မလုံလောက်ရင် ဒီ error |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် ရေးလိုက်တဲ့ စာလုံးအရေအတွက် (null terminator မပါ)။ Buffer သေးရင် လိုတဲ့အရွယ်အစားကို ပြန်ပေးတယ် — return တန်ဖိုးက buffer ထက်ကြီးနေရင် အကြီးနဲ့ ပြန်ခေါ်။ ကျရင် 0 + `GetLastError()`။

## Example

```c
WCHAR buf[MAX_PATH];
DWORD n = GetTempPathW(MAX_PATH, buf);
if (n > 0 && n < MAX_PATH)
    printf("%ls\n", buf);   /* C:\\Users\\...\\Temp\\ */
```
