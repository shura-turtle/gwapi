---
name: ExpandEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စာသားထဲက %PATH%၊ %TEMP% လို environment variable တွေကို
  တန်ဖိုးအစစ်နဲ့ အစားထိုးပေးတာ။ A version က ExpandEnvironmentStringsA။
why_use: >-
  Config ဖိုင် ဒါမှမဟုတ် user ပေးတဲ့ လမ်းကြောင်းထဲမှာ %APPDATA% လို
  ရေးထားရင် တကယ့်လမ်းကြောင်း ပြောင်းဖို့ သုံးတယ်။
related: [GetEnvironmentVariableW, SetEnvironmentVariableW, GetWindowsDirectoryW]
pitfalls:
  - "မရှိတဲ့ variable (%FOO% လို) ကို ဒီအတိုင်း ပြန်ပေးတယ်၊ error မဟုတ်ဘူး။ အစားထိုးပြီး မပြီး ကိုယ်တိုင် စစ်ရတယ်။"
  - "မယုံကြည်ရတဲ့ စာသားကို expand လုပ်ရင် %...% ထဲက တန်ဖိုးတွေ ပေါက်ကြားနိုင်တယ်။ User input ကို သတိထား။"
keywords: [expand environment, ExpandEnvironmentStringsA, environment variable, "%path%"]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD ExpandEnvironmentStringsW(
  LPCWSTR lpSrc,
  LPWSTR  lpDst,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSrc | <span class="sal sal-in">[in]</span> | LPCWSTR | `%VAR%` ပါတဲ့ မူရင်းစာသား |
| lpDst | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | အစားထိုးပြီး စာသား လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး) |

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
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် စာလုံးအရေအတွက် (အဆုံးသတ် `\0` အပါ) ပြန်တယ်။ Buffer သေးရင် လိုအပ်တဲ့ အရွယ်အစား (`\0` အပါ) ပြန်တယ် — `nSize` ထက် ကြီးနေရင် ကြီးကြီးယူပြီး ထပ်ခေါ်။ ကျရင် `0` + `GetLastError()`။

## Example

```c
WCHAR out[MAX_PATH];
DWORD n = ExpandEnvironmentStringsW(L"%TEMP%\\myapp.log",
                                    out, MAX_PATH);
if (n && n <= MAX_PATH)
    wprintf(L"%s\n", out);   /* ဥပမာ C:\Users\...\Temp\myapp.log */
```
