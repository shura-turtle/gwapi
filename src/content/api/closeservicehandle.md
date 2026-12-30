---
name: CloseServiceHandle
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  SC_HANDLE တစ်ခုကို ပိတ်တာ။ SCM handle ဖြစ်ဖြစ် service handle ဖြစ်ဖြစ်
  သုံးပြီးရင် ဒါနဲ့ ပိတ်ရတယ်။
why_use: >-
  Handle မပိတ်ဘဲ ထားရင် resource တွေ ကုန်လာတယ်။ ဒါ့အပြင်
  <b>DeleteService</b> နဲ့ မှတ်သားထားတဲ့ service က handle တွေ
  အကုန်ပိတ်မှ တကယ်ပျောက်တာမို့ ပိတ်ဖို့ ပိုအရေးကြီးတယ်။
related: [OpenSCManagerW, OpenServiceW, CreateServiceW, DeleteService]
pitfalls:
  - "SC_HANDLE ကို CloseHandle နဲ့ ပိတ်လို့ မရဘူး — ဒီ API ပဲ သုံးရတယ်။"
  - "RegisterServiceCtrlHandlerExW က ရတဲ့ SERVICE_STATUS_HANDLE ကိုတော့ ပိတ်စရာ မလိုဘူး၊ ပိတ်လို့လည်း မရဘူး။"
keywords: [service, close handle, handle ပိတ်, sc_handle]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CloseServiceHandle(
  SC_HANDLE hSCObject
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hSCObject | SC_HANDLE | ပိတ်မယ့် လက်မှတ်နံပါတ် (handle) — SCM ရဲ့ လက်မှတ်နံပါတ် (handle) လည်း ရတယ်၊ service ရဲ့ လက်မှတ်နံပါတ် (handle) လည်း ရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | အောင်မြင်တယ် |
| `FALSE` | `0x0` | ကျတယ် — GetLastError() စစ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSCObject`** — service ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenServiceW / OpenSCManagerW။ လိုတဲ့အခွင့်: SERVICE_* access တောင်းထားတဲ့အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SC_HANDLE` | Service ဒါမှမဟုတ် Service Control Manager ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် CloseServiceHandle သုံးရတယ် (CloseHandle မဟုတ်) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE`။ Handle မှားနေရင် `ERROR_INVALID_HANDLE` (6)။

## Example

```c
CloseServiceHandle(hSvc);
CloseServiceHandle(hScm);
```
