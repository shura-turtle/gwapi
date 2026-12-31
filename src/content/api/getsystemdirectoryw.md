---
name: GetSystemDirectoryW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Windows ရဲ့ system folder လမ်းကြောင်း ပေးတာ၊ ပုံမှန်
  C:\Windows\\\System32။ System DLL တွေ အဲဒီမှာ ရှိတယ်။
  A version က GetSystemDirectoryA။
why_use: >-
  System DLL/ဖိုင်တွေ ရှာဖို့ သုံးတယ်။ လမ်းကြောင်းကို ကိန်းသေ
  မရေးဘဲ API နဲ့ မေးတာ မှန်တဲ့နည်း။
related: [GetWindowsDirectoryW, LoadLibraryW]
pitfalls:
  - "32-bit program ကို 64-bit Windows မှာ run ရင် System32 မဟုတ်ဘဲ SysWOW64 လမ်းကြောင်း ပြန်တယ် (WOW64 redirection)။ အစစ် System32 လိုချင်ရင် Sysnative alias ကို သိထားရတယ်။"
keywords: [system directory, GetSystemDirectoryA, system32, syswow64, လမ်းကြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetSystemDirectoryW(
  LPWSTR lpBuffer,
  UINT   uSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | လမ်းကြောင်း လက်ခံမယ့် buffer |
| uSize | <span class="sal sal-in">[in]</span> | UINT | Buffer အရွယ်အစား (စာလုံး) |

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
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် လမ်းကြောင်း စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ Buffer သေးရင် လိုအပ်တဲ့ အရွယ်အစား (`\0` အပါ) ပြန်တယ် — အဲဒီတန်ဖိုးက `uSize` ထက် ကြီးနေရင် buffer ကြီးကြီး ယူပြီး ထပ်ခေါ်။ ကျရင် `0` + `GetLastError()`။

## Example

```c
WCHAR dir[MAX_PATH];
UINT n = GetSystemDirectoryW(dir, MAX_PATH);
if (n && n < MAX_PATH)
    wprintf(L"system dir: %s\n", dir);
```
