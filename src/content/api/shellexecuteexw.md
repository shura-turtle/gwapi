---
name: ShellExecuteExW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  ShellExecuteW ရဲ့ အသေးစိတ်ပုံစံ။ အချက်အလက်အားလုံးကို
  SHELLEXECUTEINFOW struct ထဲ ထည့်ပေးရပြီး အဲဒီ struct ထဲကပဲ
  အဖြေ ပြန်ရတယ်။ Child process ရဲ့ handle ပါ ယူလို့ရတယ်။
why_use: >-
  ဖွင့်လိုက်တဲ့ program ပြီးတဲ့အထိ စောင့်ချင်တာ၊ exit code သိချင်တာ၊
  admin အဖြစ် (runas) run ချင်တာ — ဒါတွေအတွက် ဒါ သုံးတယ်။
  ShellExecuteW က ဒါတွေ မပေးနိုင်ဘူး။
related: [ShellExecuteW, CreateProcessW, WaitForSingleObject]
pitfalls:
  - "Struct ရဲ့ cbSize field မှာ sizeof(SHELLEXECUTEINFOW) အရင် ထည့်ရမယ်။ မထည့်ရင် FALSE ပြန်တယ်။"
  - "Process handle လိုချင်ရင် fMask မှာ SEE_MASK_NOCLOSEPROCESS ထည့်ရမယ်။ ရတဲ့ hProcess ကို ကိုယ်တိုင် CloseHandle နဲ့ ပိတ်ရတယ်။"
  - "lpVerb ကို L\"runas\" ပေးရင် UAC မေးတဲ့ box ပေါ်လာတယ်။ User က No နှိပ်ရင် FALSE နဲ့ ERROR_CANCELLED (1223) ကျတယ်။"
keywords: [shell, runas, admin run, ShellExecuteExA, စောင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ShellExecuteExW(
  SHELLEXECUTEINFOW *pExecInfo
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| pExecInfo | SHELLEXECUTEINFOW* | အချက်အလက် ထည့်ပေးရတဲ့ struct ရဲ့ လိပ်စာ။ အဖြေလည်း ဒီထဲပဲ ပြန်ရတယ် |

## SHELLEXECUTEINFOW ရဲ့ အရေးကြီး field များ

| Field | အဓိပ္ပာယ် |
|---|---|
| cbSize | `sizeof(SHELLEXECUTEINFOW)` — မဖြစ်မနေ ထည့်ရမယ် |
| fMask | အပိုရွေးချယ်စရာတွေ။ `SEE_MASK_NOCLOSEPROCESS` ဆိုရင် process handle ပြန်ပေးတယ် |
| hwnd | ပိုင်ရှင် window။ မရှိရင် `NULL` |
| lpVerb | `L"open"`၊ `L"runas"` စသဖြင့်။ `NULL` ဆိုရင် ပုံမှန် verb |
| lpFile | ဖွင့်မယ့် ဖိုင် / URL |
| lpParameters | exe အတွက် argument တွေ |
| lpDirectory | Working directory |
| nShow | Window ပြပုံ — ပုံမှန် `SW_SHOWNORMAL` |
| hProcess | အဖြေ — ဖွင့်လိုက်တဲ့ process ရဲ့ handle (`SEE_MASK_NOCLOSEPROCESS` ပါမှ ရတယ်) |

## တန်ဖိုးများ

**[lpOperation, nShowCmd (SW_*), Return value, SHELLEXECUTEINFOW.fMask တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/shellexecuteexw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Struct** | အချက်အလက် အများကြီးကို တစ်ခုတည်း စုထားတဲ့ အထုပ်။ Field တစ်ခုချင်း ဖြည့်ပေးရတယ် |
| **UAC** | User Account Control — admin အခွင့် တောင်းတဲ့အခါ Windows ပြတဲ့ အတည်ပြု box |
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
SHELLEXECUTEINFOW sei = { sizeof(sei) };
sei.fMask  = SEE_MASK_NOCLOSEPROCESS;
sei.lpVerb = L"open";
sei.lpFile = L"notepad.exe";
sei.nShow  = SW_SHOWNORMAL;
if (ShellExecuteExW(&sei)) {
    WaitForSingleObject(sei.hProcess, INFINITE); /* ပိတ်တဲ့ထိ စောင့် */
    CloseHandle(sei.hProcess);
} else {
    printf("fail: %lu\n", GetLastError());
}
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

ShellExecuteW ရဲ့ အသေးစိတ်ပုံစံဖြစ်ပြီး run တဲ့ process ရဲ့ handle ကိုပါ ပြန်ရလို့ malware က payload ကို run ပြီး စောင့်ကြည့်တာ၊ admin အခွင့်နဲ့ run ဖို့ တောင်းတာ (runas) မျိုးမှာ သုံးတယ်။ LOLBin တွေကို ကြားခံသုံးတဲ့ ပုံစံနဲ့လည်း တွဲတယ် (System Binary Proxy Execution, T1218)၊ အခွင့်မြှင့်ဖို့ ကြိုးစားတာလည်း ဖြစ်နိုင်တယ်။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 1 (ProcessCreate) ရဲ့ parent/child ဆက်ဆံရေးနဲ့ command line၊ UAC prompt ထူးဆန်းစွာ ပေါ်လာတာမျိုးပါ။

ကာကွယ်ရန် — standard user အခွင့်နဲ့ပဲ အလုပ်လုပ်ပြီး admin prompt တွေကို မစစ်ဘဲ မနှိပ်ပါနဲ့။
