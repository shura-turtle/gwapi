---
name: GetTempFileNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Temp ဖိုင်နာမည် အသစ်တစ်ခု ထုတ်ပေးတာ — နာမည် မထပ်အောင် Windows က
  ရွေးပေးပြီး ဖိုင်ကိုပါ တစ်ခါတည်း ဆောက်ပေးတယ်။
why_use: >-
  ခဏသုံးဖိုင် လိုတဲ့အခါ နာမည်ထပ်မှာ စိုးစရာမလိုဘူး။
  GetTempPathW နဲ့ တွဲသုံးတာ များတယ်။
related: [GetTempPathW, CreateFileW, DeleteFileW]
pitfalls:
  - "uUnique = 0 ပေးရင် ဖိုင်ကို တကယ်ဆောက်ပေးတယ် — သုံးပြီးရင် DeleteFileW နဲ့ ပြန်ဖျက်ဖို့ ကိုယ့်တာဝန်။"
  - "lpTempFileName buffer က အနည်းဆုံး MAX_PATH WCHAR ရှိရတယ်။"
  - "Prefix က စာလုံး ၃ လုံးပဲ သုံးတယ်၊ ပိုပေးလည်း ဖြတ်ပစ်တယ်။"
keywords: [temp file, tmp, unique, GetTempFileNameA]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetTempFileNameW(
  LPCWSTR lpPathName,
  LPCWSTR lpPrefixString,
  UINT    uUnique,
  LPWSTR  lpTempFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Temp folder လမ်းကြောင်း။ GetTempPathW ကရတာ ပေးတာ များတယ် |
| lpPrefixString | <span class="sal sal-in">[in]</span> | LPCWSTR | နာမည်အစ စာလုံး။ ဥပမာ `L"gw"` |
| uUnique | <span class="sal sal-in">[in]</span> | UINT | 0 ပေးရင် နာမည်ရွေးပြီး ဖိုင်ဆောက်ပေးတယ်။ နံပါတ်ပေးရင် အဲဒီနံပါတ်နဲ့ နာမည်ပဲ ထုတ်ပေးတယ်၊ ဖိုင်မဆောက်ဘူး |
| lpTempFileName | <span class="sal sal-out">[out]</span> | LPWSTR | ဖိုင်လမ်းကြောင်းအပြည့် ပြန်ထည့်ပေးတယ် (MAX_PATH buffer) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### uUnique တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Windows က နာမည် ဖန်တီးပြီး ဖိုင်ပါ လုပ်ပေးတယ် |
| `0 မဟုတ်` | `—` | အဲဒီ နံပါတ်နဲ့ နာမည်ပဲ လုပ်ပေးတယ်၊ ဖိုင် မလုပ်ပေးဘူး |
| `MAX_PATH` | `0x104 (260)` | Buffer အရွယ် အနည်းဆုံး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် unique နံပါတ် (0 မဟုတ်)၊ ကျရင် 0 + `GetLastError()`။

## Example

```c
WCHAR dir[MAX_PATH], file[MAX_PATH];
GetTempPathW(MAX_PATH, dir);
if (GetTempFileNameW(dir, L"gw", 0, file))
    printf("%ls\n", file);   /* ...\\Temp\\gwA1B2.tmp */
```
