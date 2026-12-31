---
name: GetProcessImageFileNameW
dll: psapi.dll
header: psapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုရဲ့ exe ဖိုင် လမ်းကြောင်းကို ယူတာ — ဒါပေမယ့် C:\ ပုံစံ မဟုတ်ဘူး၊
  \Device\HarddiskVolume3\Windows\... ဆိုတဲ့ device ပုံစံနဲ့ ပြန်တယ်။ W က Unicode version။
why_use: >-
  အဟောင်း PSAPI နည်းလမ်း။ အသစ်ရေးရင် QueryFullProcessImageNameW က ပိုကောင်းတယ်
  (access အနည်းဆုံးနဲ့ ရပြီး C:\ ပုံစံလည်း တိုက်ရိုက်ရတယ်)။ ဒီ API ကို
  အဟောင်း code တွေမှာ တွေ့ရတတ်လို့ ဖတ်တတ်အောင် သိထားသင့်တယ်။
related: [QueryFullProcessImageNameW, OpenProcess, GetModuleFileNameExW]
pitfalls:
  - "ပြန်လာတဲ့ လမ်းကြောင်းမှာ drive စာလုံး (C:) မပါဘူး။ C:\\ ပုံစံ လိုချင်ရင် QueryDosDeviceW နဲ့ \\Device\\HarddiskVolumeN ကို drive စာလုံးနဲ့ လဲရတယ် — အလုပ်ရှုပ်တယ်။"
  - "Handle မှာ PROCESS_QUERY_INFORMATION လိုတယ်။ PROCESS_QUERY_LIMITED_INFORMATION တစ်ခုတည်းနဲ့ မရဘူး (QueryFullProcessImageNameW နဲ့ ကွာတဲ့နေရာ)။"
keywords: [process path, device path, psapi, exe လမ်းကြောင်း, harddiskvolume]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetProcessImageFileNameW(
  HANDLE hProcess,
  LPWSTR lpImageFileName,
  DWORD  nSize
);
```

Link လုပ်ရင် `psapi.lib` လိုတယ်။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) access ပါရမယ် |
| lpImageFileName | <span class="sal sal-out">[out]</span> | LPWSTR | အဖြေ လမ်းကြောင်း ရေးထည့်ပေးမယ့် Unicode စာသား buffer |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံးအရေအတွက်) |

## Values

### ပြန်လာတဲ့ လမ်းကြောင်း ပုံစံ — device path

| ဥပမာ | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| `\Device\HarddiskVolume3\Windows\System32\notepad.exe` | ဒီစက်ရဲ့ volume နံပါတ် 3 ပေါ်က `\Windows\System32\notepad.exe`။ `HarddiskVolume3` က ပုံမှန် C: drive ဖြစ်တတ်ပေမယ့် အမြဲတမ်း မဟုတ်ဘူး — စက်တိုင်းမှာ နံပါတ် ကွာနိုင်တယ် |
| `\Device\Mup\server\share\app.exe` | Network share ကနေ run နေတဲ့ program (`Mup` = network လမ်းကြောင်း ကိုင်တွယ်တဲ့ အပိုင်း) |

Drive စာလုံးနဲ့ လဲချင်ရင် `QueryDosDeviceW(L"C:", ...)` က
`\Device\HarddiskVolume3` လို့ ပြန်ပေးတာနဲ့ တိုက်ပြီး လဲရတယ်။

### hProcess မှာ လိုတဲ့ access rights

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် အပြည့်အစုံ မေးခွင့်။ ဒီ API အတွက် ဒါလိုတယ် |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့်။ ဒီ API အတွက် မလုံလောက်ဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Process ကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| `LPWSTR` | Unicode (wide char, တစ်လုံး 2 byte) စာသားရဲ့ လိပ်စာ |
| **Device path** | Windows အတွင်းပိုင်း (kernel) မြင်တဲ့ လမ်းကြောင်း။ Drive စာလုံး (C:) က user တွေအတွက် အတိုကောက် နာမည်ပဲ — အတွင်းမှာ `\Device\HarddiskVolume3` လို့ ခေါ်တယ် |
| **Volume** | Disk ကို ပိုင်းထားတဲ့ အပိုင်းတစ်ခု (partition တစ်ခုကို format လုပ်ထားတာ)။ C:၊ D: တစ်ခုချင်းစီက volume တစ်ခုစီ |

## Return value

အောင်မြင်ရင် buffer ထဲ ရေးထည့်လိုက်တဲ့ စာလုံးအရေအတွက်
(နောက်ဆုံး null စာလုံး မပါ)။ ကျရင် `0` — `GetLastError()` ကြည့်ရတယ်။

## Example

```c
#include <windows.h>
#include <psapi.h>
#include <stdio.h>
/* link: psapi.lib */

int main(void) {
    HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE,
                           GetCurrentProcessId());
    if (!h) { printf("open fail: %lu\n", GetLastError()); return 1; }

    WCHAR path[MAX_PATH];
    DWORD n = GetProcessImageFileNameW(h, path, MAX_PATH);
    if (n > 0)
        printf("%ls\n", path);   /* \Device\HarddiskVolume3\... ပုံစံ */
    else
        printf("fail: %lu\n", GetLastError());

    CloseHandle(h);
    return 0;
}
```
