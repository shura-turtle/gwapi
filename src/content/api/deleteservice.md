---
name: DeleteService
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Service တစ်ခုကို Windows ကနေ ဖျက်ဖို့ မှတ်သားတာ။ Installer က
  uninstall လုပ်တဲ့အခါ ကိုယ်တပ်ထားတဲ့ service ကို ပြန်ဖြုတ်တဲ့နည်း။
why_use: >-
  <b>sc delete</b> command ရဲ့ နောက်ကွယ်က API။ Service ကို စာရင်းထဲက
  လုံးဝ ဖယ်ချင်ရင် ဒါသုံးတယ်။
related: [CreateServiceW, OpenServiceW, ControlService, CloseServiceHandle]
pitfalls:
  - "ချက်ချင်း ပျောက်သွားတာ မဟုတ်ဘူး — ဖျက်ဖို့ မှတ်သားထားရုံပဲ။ Service ရပ်ပြီး သူ့ handle တွေ အကုန်ပိတ်မှ တကယ်ပျောက်တယ်။ Handle ဖွင့်ထားရင် စာရင်းထဲ ဆက်ရှိနေမယ်။"
  - "Admin လိုတယ်၊ OpenServiceW မှာ DELETE access တောင်းထားရမယ်။ Run နေတဲ့ service ဆိုရင် အရင် ControlService နဲ့ ရပ်တာ ကောင်းတယ်။"
keywords: [service, delete service, service ဖျက်, sc delete, uninstall]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteService(
  SC_HANDLE hService
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hService | SC_HANDLE | OpenServiceW က ရတဲ့ လက်မှတ်နံပါတ် (handle) (DELETE access ပါရမယ်) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DELETE` | `0x00010000` | OpenServiceW မှာ DELETE access တောင်းထားရမယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hService`** — service ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenServiceW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE` (ဖျက်ဖို့ မှတ်သားပြီးပြီ)၊ ကျရင် `FALSE`။ ဖျက်ဖို့ မှတ်သားထားပြီးသားဆိုရင် `ERROR_SERVICE_MARKED_FOR_DELETE` (1072)၊ admin မဟုတ်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
SC_HANDLE hSvc = OpenServiceW(hScm, L"MySvc", DELETE);
if (hSvc && !DeleteService(hSvc))
    printf("fail: %lu\n", GetLastError());
CloseServiceHandle(hSvc);   /* handle ပိတ်မှ တကယ်ပျောက်တယ် */
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Defense Evasion / Indicator Removal (T1070) နဲ့ ဆက်စပ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက သူ ဖန်တီးထားတဲ့ service ကို အလုပ်ပြီးရင် ဒီ API နဲ့ ဖျက်ပြီး အထောက်အထား ဖျောက်တယ် — ဒါပေမဲ့ malware က memory ထဲမှာ ဆက် run နေနိုင်သေးတယ်။ တခါတလေ လုံခြုံရေး service တွေ (antivirus/EDR) ကို ရပ်ပစ်ဖို့/ဖျက်ဖို့ ကြိုးပမ်းရာမှာလည်း သုံးတယ် (T1562.001 Impair Defenses)။

စစ်ဆေးရန် — System 7045 (install) ပေါ်ပြီး မကြာခင် service ပျောက်သွားတာ၊ Sysmon 12 (Registry key delete) မှာ Services အောက်က key ဖျက်တာကို ကြည့်ပါ။ လုံခြုံရေး service ရပ်သွားရင် 7036/7034 event တွေ ပေါ်တတ်တယ်။

ကာကွယ်ရန် — EDR/antivirus ကို tamper protection ဖွင့်ထားပါ၊ service ဖျက်မှု/ရပ်မှုတွေကို alert လုပ်ပါ၊ admin အကောင့် ကန့်သတ်ပါ။
