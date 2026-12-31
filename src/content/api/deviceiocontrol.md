---
name: DeviceIoControl
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Device driver ဆီကို တိုက်ရိုက် အမိန့်ပို့တာ။ ဖိုင်ဖတ်/ရေးနဲ့ မရတဲ့
  အထူးလုပ်ဆောင်ချက်တွေကို control code နံပါတ်နဲ့ တောင်းရတယ်။
why_use: >-
  Disk အချက်အလက်မေးတာ၊ driver နဲ့ စကားပြောတာ၊ volume lock ချတာ။
  Driver ရေးတဲ့သူနဲ့ သုံးတဲ့သူကြား အဓိက တံခါးပဲ။
related: [CreateFileW, CloseHandle]
pitfalls:
  - "Control code က driver တစ်ခုနဲ့တစ်ခု မတူဘူး — မှားပို့ရင် ERROR_INVALID_FUNCTION (1) ကျတတ်တယ်။"
  - "Buffer အရွယ်အစား မှားပေးရင် driver က data ဖြတ်ပစ်နိုင်တယ် — bytesReturned ကို စစ်။"
  - "Admin လိုတဲ့ code တွေ များတယ် — access denied ကျရင် အရင်စစ်။"
keywords: [ioctl, driver, device, control code]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeviceIoControl(
  HANDLE       hDevice,
  DWORD        dwIoControlCode,
  LPVOID       lpInBuffer,
  DWORD        nInBufferSize,
  LPVOID       lpOutBuffer,
  DWORD        nOutBufferSize,
  LPDWORD      lpBytesReturned,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDevice | <span class="sal sal-in">[in]</span> | HANDLE | CreateFileW နဲ့ ဖွင့်ထားတဲ့ device ရဲ့ handle။ ဥပမာ `L"\\\\.\\C:"` |
| dwIoControlCode | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ခိုင်းမလဲ ဆိုတဲ့ နံပါတ်။ ဥပမာ `IOCTL_DISK_GET_DRIVE_GEOMETRY` |
| lpInBuffer / nInBufferSize | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID / DWORD | Driver ဆီ ပို့မယ့် data နဲ့ အရွယ်အစား။ မလိုရင် NULL / 0 |
| lpOutBuffer / nOutBufferSize | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID / DWORD | အဖြေ လက်ခံမယ့် buffer နဲ့ အရွယ်အစား |
| lpBytesReturned | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ပြန်ရတဲ့ byte အရေအတွက် |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Async အတွက်။ ပုံမှန် NULL |

## Values

**[dwIoControlCode ကို ဘယ်လို တည်ဆောက်ထားလဲ, Method, Access, DeviceType, အသုံးများတဲ့ IOCTL / FSCTL code များ Values →](/gwapi/api/deviceiocontrol/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hDevice`** — device ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW (device လမ်းကြောင်းနဲ့)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ — အလုပ်မပြီးသေးဘဲ ပြန်လာပြီး နောက်မှ အကြောင်းကြားတဲ့ ပုံစံ။ ပုံမှန်ဆို `NULL` |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
HANDLE h = CreateFileW(L"\\\\.\\C:", 0,
    FILE_SHARE_READ | FILE_SHARE_WRITE, NULL,
    OPEN_EXISTING, 0, NULL);
DISK_GEOMETRY geo; DWORD got = 0;
BOOL ok = DeviceIoControl(h, IOCTL_DISK_GET_DRIVE_GEOMETRY,
    NULL, 0, &geo, sizeof(geo), &got, NULL);
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Device/driver ဆီ control code ပို့တဲ့ API ကို BYOVD (Bring Your Own Vulnerable Driver) တိုက်ခိုက်မှုမှာ သုံးတယ် — တိုက်ခိုက်သူက အားနည်းချက်ရှိတဲ့ တရားဝင် driver တစ်ခုကို ကိုယ်တိုင် တင်ပြီး ဒီ API နဲ့ အဲဒီ driver ကို အမိန့်ပေးကာ kernel အဆင့် အခွင့်ရယူတယ် (Exploitation for Privilege Escalation, T1068)။ အဲဒီကနေမှ EDR ကို ပိတ်တာ၊ ကာကွယ်မှုတွေ ဖြုတ်တာမျိုး ဆက်လုပ်တယ် (Impair Defenses, T1562.001)။

**Defender view** — Sysmon Event 6 (DriverLoaded) မှာ မမျှော်လင့်တဲ့ driver အသစ် တက်လာတာ၊ Microsoft ရဲ့ vulnerable driver blocklist ထဲက driver တွေ ပါလာတာမျိုးပါ။

Defense — HVCI/memory integrity နဲ့ Microsoft vulnerable driver blocklist ကို ဖွင့်ထားပြီး driver load အသစ်တိုင်းကို alert တင်ပါ။
