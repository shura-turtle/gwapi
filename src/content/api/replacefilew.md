---
name: ReplaceFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသားဖိုင်ကို ဖိုင်အသစ်နဲ့ အစားထိုးပြီး လိုရင် မူရင်းရဲ့ backup ကိုပါ ထားခဲ့တာ — atomic save အတွက်။
why_use: >-
  Save လုပ်တဲ့အခါ ကြားမှာ ပျက်သွားရင် မူရင်းဖိုင် မပျက်အောင် temp ဖိုင်ရေးပြီး ဒီ API နဲ့ အစားထိုးတဲ့ ပုံစံမှာ သုံးတယ်။
related: [MoveFileExW, CopyFileW, CreateFileW]
pitfalls:
  - "ဖိုင် ၃ ခုလုံး drive တစ်ခုတည်းမှာ ရှိရမယ်။"
  - "အစားထိုးခံရတဲ့ ဖိုင်ရဲ့ attribute/ACL အချို့ကို အသစ်ဖိုင်က ဆက်ခံတယ် — ရလဒ် ထင်မထားတာ ဖြစ်နိုင်တယ်။"
keywords: [replace, atomic save, backup, ReplaceFileA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReplaceFileW(
  LPCWSTR lpReplacedFileName,
  LPCWSTR lpReplacementFileName,
  LPCWSTR lpBackupFileName,
  DWORD   dwReplaceFlags,
  LPVOID  lpExclude,
  LPVOID  lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpReplacedFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | အစားထိုးခံရမယ့် မူရင်းဖိုင် |
| lpReplacementFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | နေရာယူမယ့် ဖိုင်အသစ် (temp ဖိုင်) |
| lpBackupFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | မူရင်း backup ထားမယ့် နာမည်၊ မလိုရင် `NULL` |
| dwReplaceFlags | <span class="sal sal-in">[in]</span> | DWORD | `REPLACEFILE_*` flag များ၊ ပုံမှန် `0` |
| lpExclude | <span class="sal sal-reserved">[reserved]</span> | LPVOID | `NULL` ပဲ ပေးရတယ် |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | LPVOID | `NULL` ပဲ ပေးရတယ် |

## Values

**[dwReplaceFlags Values →](/gwapi/api/replacefilew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘယ် type မှန်း မသတ်မှတ်ထားတဲ့ လိပ်စာ — ကိုယ်ပေးတဲ့ struct/data ကို ညွှန်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!ReplaceFileW(L"C:\\data\\save.dat", L"C:\\data\\save.tmp",
                  L"C:\\data\\save.bak", 0, NULL, NULL))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — ယုံကြည်ရတဲ့ ဖိုင် (config, DLL) နေရာမှာ ကိုယ့်ဖိုင်နဲ့ အစားထိုးပြီး persistence/masquerading လုပ်တဲ့နေရာမှာ သုံးနိုင်တယ် (T1036)။ Backup ထားခဲ့တာက အစအန ဖုံးဖို့လည်း ဖြစ်နိုင်တယ်။

**Defender view** — Defense — system/config ဖိုင်တွေ အစားထိုးခံရတာကို file integrity monitoring နဲ့ စောင့်ကြည့်ပါ။
