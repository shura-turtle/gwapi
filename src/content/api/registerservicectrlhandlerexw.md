---
name: RegisterServiceCtrlHandlerExW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ်ရေးတဲ့ service program ထဲမှာ SCM က ပို့တဲ့ အမိန့်တွေ (ရပ်၊
  ခဏရပ် စသည်) လက်ခံမယ့် function ကို မှတ်ပုံတင်တာ။
why_use: >-
  Service က ရပ်ခိုင်းတာကို သိပြီး သန့်သန့်ရှင်းရှင်း ပိတ်နိုင်ဖို့
  ဒါလိုတယ်။ ပြန်ရတဲ့ handle ကို <b>SetServiceStatus</b> မှာ
  အခြေအနေ အစီရင်ခံဖို့ သုံးရတယ်။
related: [StartServiceCtrlDispatcherW, SetServiceStatus, ControlService]
pitfalls:
  - "ServiceMain ရဲ့ အစပိုင်းမှာပဲ ခေါ်ရတယ်။ နောက်ကျရင် SCM က service စမရဘူးလို့ ထင်သွားနိုင်တယ်။"
  - "Handler ကို SCM က သီးခြား thread ကနေ ခေါ်တယ် — အလုပ်အကြာကြီး handler ထဲမှာ မလုပ်နဲ့၊ အချက်ပြပြီး ServiceMain ကို လုပ်ခိုင်းတာ ပိုကောင်းတယ်။"
  - "ပြန်ရတဲ့ SERVICE_STATUS_HANDLE ကို ပိတ်စရာ မလိုဘူး — CloseServiceHandle နဲ့ မပိတ်ရ။"
keywords: [service, control handler, RegisterServiceCtrlHandlerExA, အမိန့်လက်ခံ, service ရေး]
last_updated: "2026-12-30"
---

## Prototype

```c
SERVICE_STATUS_HANDLE RegisterServiceCtrlHandlerExW(
  LPCWSTR               lpServiceName,
  LPHANDLER_FUNCTION_EX lpHandlerProc,
  LPVOID                lpContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | ကိုယ့် service ရဲ့ နာမည် |
| lpHandlerProc | <span class="sal sal-in">[in]</span> | LPHANDLER_FUNCTION_EX | အမိန့်လာရင် ခေါ်မယ့် function — `DWORD WINAPI Handler(DWORD dwControl, DWORD dwEventType, LPVOID lpEventData, LPVOID lpContext)` ပုံစံ |
| lpContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Handler ကို ပြန်ပေးမယ့် ကိုယ်ပိုင် data — မလိုရင် `NULL` |

## Values

**[Handler ရမယ့် dwControl Values →](/gwapi/api/registerservicectrlhandlerexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် SERVICE_STATUS_HANDLE (SetServiceStatus မှာ သုံးဖို့)၊ ကျရင် `NULL`။ ServiceMain မဟုတ်တဲ့နေရာက ခေါ်ရင် ကျတတ်တယ်။

## Example

```c
DWORD WINAPI Handler(DWORD ctrl, DWORD ev, LPVOID data, LPVOID ctx) {
    if (ctrl == SERVICE_CONTROL_STOP) {
        /* ရပ်ဖို့ အချက်ပြပါ */
        return NO_ERROR;
    }
    return ERROR_CALL_NOT_IMPLEMENTED;
}

VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv) {
    SERVICE_STATUS_HANDLE h = RegisterServiceCtrlHandlerExW(
        L"MySvc", Handler, NULL);
    if (!h) return;
    /* SetServiceStatus(h, ...) နဲ့ အခြေအနေ အစီရင်ခံပြီး အလုပ်လုပ် */
}
```
