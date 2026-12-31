---
name: GetEnvironmentVariableW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Environment variable တစ်ခုရဲ့ တန်ဖိုး ဖတ်တာ၊ ဥပမာ PATH၊ TEMP၊
  USERNAME။ A version က GetEnvironmentVariableA။
why_use: >-
  Program ကို မပြောင်းဘဲ အပြုအမူ ပြောင်းဖို့ (config flag တွေ)၊
  system လမ်းကြောင်းတွေ သိဖို့ သုံးတယ်။
related: [SetEnvironmentVariableW, ExpandEnvironmentStringsW]
pitfalls:
  - "ဒါက ကိုယ့် process ရဲ့ environment ကိုပဲ ဖတ်တယ်။ တခြား process က ပြောင်းလိုက်ရင် ကိုယ်မြင်ရမှာ မဟုတ်ဘူး။"
  - "Buffer သေးရင် return က လိုအပ်တဲ့ အရွယ်အစား ဖြစ်ပြီး buffer ထဲက စာသား သုံးလို့ မရဘူး။ Return ကို အမြဲ စစ်။"
keywords: [get environment variable, GetEnvironmentVariableA, env, path ဖတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetEnvironmentVariableW(
  LPCWSTR lpName,
  LPWSTR  lpBuffer,
  DWORD   nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Variable နာမည်၊ ဥပမာ `L"PATH"` (`%` မပါဘူး) |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | တန်ဖိုး လက်ခံမယ့် buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး) |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် တန်ဖိုး စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ Buffer သေးရင် လိုအပ်တဲ့ အရွယ်အစား (`\0` အပါ) ပြန်တယ် — `nSize` ထက် ကြီးနေရင် ကြီးကြီးယူပြီး ထပ်ခေါ်။ Variable မရှိရင် `0` + `ERROR_ENV_VAR_NOT_FOUND` (203)။

## Example

```c
WCHAR buf[512];
DWORD n = GetEnvironmentVariableW(L"USERNAME", buf, 512);
if (n && n < 512)
    wprintf(L"USERNAME=%s\n", buf);
else if (GetLastError() == ERROR_ENV_VAR_NOT_FOUND)
    printf("not set\n");
```
