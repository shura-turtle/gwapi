---
name: ConvertInterfaceLuidToNameW
dll: iphlpapi.dll
header: netioapi.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  Interface ရဲ့ LUID (မပြောင်းလဲတဲ့ ID ကိန်း) ကနေ “Wi-Fi”၊ “Ethernet” လို
  နာမည်ကို ပြောင်းပေးတာ။ GetAdaptersAddresses က ပေးတဲ့ Luid field ကို
  လူဖတ်လို့ရတဲ့ နာမည် ပြောင်းဖို့ သုံးတယ်။
why_use: >-
  LUID က စက်ပြန်စလည်း မပြောင်းဘူး၊ ဒါပေမယ့် လူအတွက် အဓိပ္ပာယ် မရှိဘူး။
  Log/UI မှာ ပြဖို့ နာမည် ပြောင်းရတယ်။
related: [GetAdaptersAddresses, GetIfTable]
pitfalls:
  - "Length က စာလုံး အရေအတွက် (byte မဟုတ်ဘူး)။ 256 WCHAR buffer ပေးရင် လုံလောက်တယ်။"
  - "ပြောင်းပြန် လိုရင် ConvertInterfaceNameToLuidW၊ index ကနေ လိုရင် ConvertInterfaceIndexToLuid သုံး။"
  - "LUID မှားရင် ERROR_NOT_FOUND (1168) ကျတယ်။"
keywords: [LUID ကနေ နာမည်, interface နာမည်, NET_LUID]
last_updated: "2026-12-31"
---

## Prototype

```c
NETIO_STATUS ConvertInterfaceLuidToNameW(
  const NET_LUID *InterfaceLuid,
  PWSTR          InterfaceName,
  SIZE_T         Length
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| InterfaceLuid | <span class="sal sal-in">[in]</span> | const NET_LUID* | ပြောင်းချင်တဲ့ LUID ရဲ့ လိပ်စာ (`GetAdaptersAddresses` ရဲ့ `Luid` field) |
| InterfaceName | <span class="sal sal-out">[out]</span> | PWSTR | နာမည် လက်ခံမယ့် buffer |
| Length | <span class="sal sal-in">[in]</span> | SIZE_T | Buffer အရွယ် (စာလုံး အရေအတွက်) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `NO_ERROR` | `0` | အောင်မြင်တယ် |
| `ERROR_NOT_FOUND` | `1168` | အဲဒီ LUID ရှိတဲ့ interface မရှိဘူး |
| `ERROR_INVALID_PARAMETER` | `87` | Parameter မှားနေတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **LUID** | Locally Unique Identifier — interface တစ်ခုရဲ့ မပြောင်းလဲတဲ့ ID ကိန်း။ Index က ပြောင်းနိုင်ပေမယ့် LUID က မပြောင်းဘူး |
| `PWSTR` | Unicode စာသား buffer ရဲ့ လိပ်စာ |
| `SIZE_T` | အရွယ်အစား ကိန်း — 64-bit စက်မှာ 64-bit |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `NO_ERROR` (0)။ ကျရင် error code ကိုယ်တိုင် ပြန်တယ် (`NETIO_STATUS` က DWORD ပဲ)။

## Example

```c
#include <winsock2.h>
#include <iphlpapi.h>
#include <netioapi.h>
#include <stdio.h>
#pragma comment(lib, "iphlpapi.lib")

/* adapter->Luid comes from GetAdaptersAddresses */
WCHAR name[256];
if (ConvertInterfaceLuidToNameW(&adapter->Luid,
        name, 256) == NO_ERROR)
    wprintf(L"interface: %s\n", name);
```
