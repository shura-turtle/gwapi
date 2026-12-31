---
name: EnumResourceNamesExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows Vista+
summary: >-
  EXE/DLL ထဲက resource type တစ်မျိုးတည်းအောက်က နာမည်တွေ (ဥပမာ icon တွေ အကုန်) ကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  `EnumResourceTypesExW` နဲ့ type သိပြီးရင် အဲဒီ type အောက်မှာ ဘာတွေ ရှိလဲ ဆက်ကြည့်ဖို့ သုံးတယ်။
related: [EnumResourceTypesExW, LoadLibraryExW, GetModuleHandleW, FreeLibrary]
pitfalls:
  - "Callback ထဲ ရတဲ့ `lpName` က နာမည် စာသားလည်း ဖြစ်နိုင်တယ်၊ နံပါတ် ID လည်း ဖြစ်နိုင်တယ်။ `IS_INTRESOURCE` နဲ့ အရင် စစ်ရတယ်။"
  - "`lpType` ကို `RT_ICON` လို constant ပေးရင် `MAKEINTRESOURCEW(RT_ICON)` ပုံစံနဲ့ ပေးရတယ်။"
keywords: [enum resource names, PE resource နာမည်, RT_ICON, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumResourceNamesExW(
  HMODULE          hModule,
  LPCWSTR          lpType,
  ENUMRESNAMEPROCW lpEnumFunc,
  LONG_PTR         lParam,
  DWORD            dwFlags,
  LANGID           LangId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | ကြည့်မယ့် EXE/DLL ရဲ့ handle။ `NULL` ဆို ကိုယ့် program ကိုယ်တိုင် |
| lpType | <span class="sal sal-in">[in]</span> | LPCWSTR | ကြည့်မယ့် resource type။ `MAKEINTRESOURCEW(RT_ICON)` လို နံပါတ် ဒါမှမဟုတ် နာမည် စာသား |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | ENUMRESNAMEPROCW | Resource နာမည်တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| lParam | <span class="sal sal-in">[in]</span> | LONG_PTR | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `RESOURCE_ENUM_LN` = language-neutral၊ `RESOURCE_ENUM_MUI` = MUI resource တွေ |
| LangId | <span class="sal sal-in">[in]</span> | LANGID | ဘယ် language ရဲ့ resource ကြည့်မလဲ ဆိုတဲ့ ID။ ပုံမှန် 0 |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMODULE` | Load လုပ်ထားတဲ့ EXE/DLL ရဲ့ handle။ လက်တွေ့မှာ memory ထဲက base address ပဲ |
| **Resource** | EXE/DLL ထဲ ထည့်ထားတဲ့ icon, dialog, string, ပုံ စတဲ့ data တွေ။ Code မဟုတ်ဘူး |
| `RT_ICON` | Resource type နံပါတ်တွေ — icon က 3၊ dialog က 5၊ string table က 6 စသဖြင့် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် 0။ Callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင်လည်း 0 ပြန်တတ်တယ် — `GetLastError()` နဲ့ ခွဲရတယ်။

## Example

```c
BOOL CALLBACK Cb(HMODULE h, LPCWSTR type, LPWSTR name, LONG_PTR l) {
    if (IS_INTRESOURCE(name))
        printf("icon id=%u\n", (UINT)(ULONG_PTR)name);
    else
        wprintf(L"icon name=%s\n", name);
    return TRUE;   /* ဆက်လှည့် */
}
EnumResourceNamesExW(NULL, MAKEINTRESOURCEW(RT_ICON),
                     Cb, 0, RESOURCE_ENUM_LN, 0);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ Resource နာမည်လှည့်တာက payload ကို resource ထဲ ဝှက်ထားတဲ့ malware က ကိုယ့် data ကိုယ် ပြန်ရှာဖို့လည်း သုံးတယ် (MITRE ATT&CK T1055 / T1082)။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က resource တွေ လိုက်လှည့်ကြည့်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
