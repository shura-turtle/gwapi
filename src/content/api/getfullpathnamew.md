---
name: GetFullPathNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Relative လမ်းကြောင်း (ဥပမာ `..\save.dat`) ကို လက်ရှိ folder နဲ့ ပေါင်းပြီး အပြည့်အစုံ လမ်းကြောင်း ပြောင်းပေးတာ။
why_use: >-
  Log မှာ လမ်းကြောင်းအပြည့် ပြဖို့၊ ဖိုင်ဖွင့်ခင် နေရာအမှန် သိဖို့ သုံးတယ်။
related: [GetCurrentDirectoryW, SearchPathW, GetShortPathNameW]
pitfalls:
  - "ဖိုင်တကယ်ရှိမရှိ မစစ်ဘူး — စာသားအရပဲ ပေါင်းပေးတာ။ Symlink ကိုလည်း မဖြေရှင်းဘူး။"
  - "Buffer သေးရင် လိုအပ်တဲ့ အရွယ်အစားကို ပြန်ပေးတယ် — အဲဒီအရွယ်နဲ့ ပြန်ခေါ်ရတယ်။"
keywords: [full path, relative, absolute, canonical, GetFullPathNameA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetFullPathNameW(
  LPCWSTR lpFileName,
  DWORD   nBufferLength,
  LPWSTR  lpBuffer,
  LPWSTR  *lpFilePart
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ပြောင်းချင်တဲ့ လမ်းကြောင်း |
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | lpBuffer ရဲ့ အရွယ်အစား (စာလုံးအရေအတွက်) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | အပြည့်အစုံ လမ်းကြောင်း ထည့်ပေးမယ့် buffer |
| lpFilePart | <span class="sal sal-out">[out]</span> | LPWSTR* | မလိုရင် `NULL`။ ပေးရင် ဖိုင်နာမည် အပိုင်းကို ညွှန်ပေးတယ် |

## Values

**[Return value Values →](/gwapi/api/getfullpathnamew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |
| `LPWSTR*` | LPWSTR ရဲ့ လိပ်စာ — API က စာသားတစ်ပိုင်းကို ညွှန်တဲ့ pointer ထည့်ပေးတယ် |

## Return value

အောင်မြင်ရင် လမ်းကြောင်း အရှည် (စာလုံးအရေအတွက်၊ `\0` မပါ)။ Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်အစား။ ကျရင် `0`။

## Example

```c
WCHAR full[MAX_PATH];
DWORD n = GetFullPathNameW(L"..\\save.dat", MAX_PATH, full, NULL);
if (n && n < MAX_PATH) wprintf(L"%s\n", full);
```

## Malicious usage

**Attacker view** — Path traversal စစ်ဆေးမှုကို ကျော်ဖို့ `..` ပါတဲ့ လမ်းကြောင်းတွေ သုံးပြီး၊ ဒီ API နဲ့ အပြည့်ပြောင်းပြီးမှ စစ်တဲ့ program တွေကို လှည့်စားဖို့ ကြိုးစားတတ်တယ်။ Symlink ကြောင့် တခြားနေရာ ရောက်သွားနိုင်တာကိုလည်း သတိထားရတယ်။

**Defender view** — Defense — အပြည့်ပြောင်းပြီးနောက် ခွင့်ပြုထားတဲ့ folder အောက်မှာ တကယ်ရှိမရှိ prefix စစ်ပြီး symlink ကိုပါ ထည့်စဉ်းစားပါ။
