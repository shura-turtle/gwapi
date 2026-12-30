---
name: StartServiceCtrlDispatcherW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Service program ရဲ့ main() ကနေ SCM နဲ့ ချိတ်ဆက်တာ။ ဒါခေါ်လိုက်မှ
  SCM က ကိုယ့် ServiceMain function ကို လွှတ်ပေးတယ်။
why_use: >-
  Service exe တစ်ခု ရေးရင် အစပထမ အဆင့်။ ဒီ API က service တွေ
  အကုန်ရပ်တဲ့အထိ ပြန်မလာဘဲ စောင့်နေတယ် — <b>dispatcher</b> ဆိုတာ
  SCM နဲ့ ServiceMain ကြား ဆက်သွယ်ပေးတဲ့ ကြားခံပဲ။
related: [RegisterServiceCtrlHandlerExW, SetServiceStatus, CreateServiceW]
pitfalls:
  - "Service exe ကို console ကနေ တိုက်ရိုက် run ရင် ဒီ API ကျတယ် (ERROR_FAILED_SERVICE_CONTROLLER_CONNECT 1063) — SCM က လွှတ်မှပဲ အလုပ်လုပ်တယ်။ စမ်းချင်ရင် service အဖြစ် တပ်ဆင်ပြီး စရတယ်။"
  - "Table ကို {NULL, NULL} နဲ့ အဆုံးသတ်ရတယ်။ ServiceMain ထဲမှာ RegisterServiceCtrlHandlerExW ကို အရင်ဆုံး ခေါ်ပြီး SetServiceStatus နဲ့ အခြေအနေ အစီရင်ခံရတယ် — ဒီသုံးခု တွဲမှ service တစ်ခု ပြည့်စုံတယ်။"
keywords: [service, dispatcher, StartServiceCtrlDispatcherA, servicemain, service ရေး]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StartServiceCtrlDispatcherW(
  const SERVICE_TABLE_ENTRYW *lpServiceStartTable
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpServiceStartTable | const SERVICE_TABLE_ENTRYW* | Service နာမည်နဲ့ သူ့ ServiceMain function တွဲထားတဲ့ table — အဆုံးမှာ `{NULL, NULL}` ပါရတယ် |

ServiceMain ရဲ့ ပုံစံက `VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv)` ဖြစ်တယ်။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### SERVICE_TABLE_ENTRY တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `lpServiceName = NULL` | `NULL` | စာရင်း အဆုံး မှတ်သား |
| `lpServiceProc` | `—` | ServiceMain function pointer |
| `ERROR_FAILED_SERVICE_CONTROLLER_CONNECT` | `0x427 (1063)` | Console ကနေ run ရင် ဒီ error — service အဖြစ် run မှ ရတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

Service တွေ အကုန်ရပ်ပြီးမှ `TRUE` နဲ့ ပြန်လာတယ်။ ကျရင် `FALSE` — console ကနေ တိုက်ရိုက် run ရင် `ERROR_FAILED_SERVICE_CONTROLLER_CONNECT` (1063)။

## Example

```c
VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv);

int wmain(void) {
    SERVICE_TABLE_ENTRYW table[] = {
        { L"MySvc", ServiceMain },
        { NULL, NULL }
    };
    if (!StartServiceCtrlDispatcherW(table))
        printf("fail: %lu\n", GetLastError());
    return 0;
}
```
