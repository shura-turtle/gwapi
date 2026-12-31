---
name: GetDiskFreeSpaceExW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Drive တစ်ခုမှာ လွတ်နေတဲ့ နေရာ၊ စုစုပေါင်း အရွယ်အစားကို byte နဲ့ မေးတာ။
why_use: >-
  Download/install မလုပ်ခင် နေရာလောက်မလောက် စစ်ဖို့၊ disk ပြည့်ခါနီး သတိပေးဖို့ သုံးတယ်။
related: [GetVolumeInformationW, GetLogicalDriveStringsW, CreateFileW]
pitfalls:
  - "Quota ရှိရင် user အတွက် လွတ်တဲ့နေရာနဲ့ drive တစ်ခုလုံး လွတ်တဲ့နေရာ မတူနိုင်ဘူး — ပထမ တန်ဖိုးက user အတွက်။"
  - "တန်ဖိုးတွေက 64-bit — 32-bit နဲ့ ယူရင် လျှံသွားမယ်။"
keywords: [disk space, free space, GetDiskFreeSpaceExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetDiskFreeSpaceExW(
  LPCWSTR         lpDirectoryName,
  PULARGE_INTEGER lpFreeBytesAvailableToCaller,
  PULARGE_INTEGER lpTotalNumberOfBytes,
  PULARGE_INTEGER lpTotalNumberOfFreeBytes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpDirectoryName | <span class="sal sal-in">[in]</span> | LPCWSTR | Drive/folder လမ်းကြောင်း၊ `NULL` ဆိုရင် လက်ရှိ drive |
| lpFreeBytesAvailableToCaller | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | ကိုယ့်အတွက် လွတ်တဲ့ byte |
| lpTotalNumberOfBytes | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | စုစုပေါင်း byte |
| lpTotalNumberOfFreeBytes | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | Drive တစ်ခုလုံး လွတ်တဲ့ byte |

## Values

**[တန်ဖိုး အမျိုးအစား Values →](/gwapi/api/getdiskfreespaceexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `PULARGE_INTEGER` | 64-bit အပေါင်းကိန်း struct ရဲ့ လိပ်စာ — QuadPart နဲ့ ဖတ်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
ULARGE_INTEGER freeBytes, total;
if (GetDiskFreeSpaceExW(L"C:\\", &freeBytes, &total, NULL))
    printf("free GB: %llu\n", freeBytes.QuadPart / (1024 * 1024 * 1024));
```

## Malicious usage

**Attacker view** — Disk အရွယ်အစား သေးရင် sandbox လို့ ခန့်မှန်းတဲ့ anti-VM စစ်ဆေးမှုမှာ သုံးတယ်။ Ransomware ကလည်း encrypt မယ့် data ပမာဏ ခန့်မှန်းဖို့ ကြည့်တယ်။

**Defender view** — Defense — disk အရွယ်တစ်ခုတည်းနဲ့ malware ဆုံးဖြတ်တာ မဟုတ်ဘဲ တခြား လက္ခဏာတွေနဲ့ တွဲကြည့်ပါ။
