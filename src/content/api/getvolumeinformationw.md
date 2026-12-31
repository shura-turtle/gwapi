---
name: GetVolumeInformationW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Drive/volume တစ်ခုရဲ့ နာမည်၊ serial number၊ file system (NTFS/FAT32) နဲ့ စွမ်းရည် flag တွေကို မေးတာ။
why_use: >-
  USB drive ဟုတ်မဟုတ်၊ NTFS ဟုတ်မဟုတ် စစ်ဖို့၊ volume serial ကို license/fingerprint အတွက် သုံးဖို့။
related: [GetDiskFreeSpaceExW, GetLogicalDriveStringsW, FindFirstFileW]
pitfalls:
  - "Drive အဆင်သင့်မဖြစ်ရင် (CD မထည့်ထား) ကျတယ် — error ကို ကိုင်တွယ်ထား။"
  - "Buffer တွေ `NULL` ပေးပြီး လိုတာတစ်ခုပဲ မေးလို့ရတယ်။"
keywords: [volume, serial, NTFS, file system, GetVolumeInformationA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetVolumeInformationW(
  LPCWSTR lpRootPathName,
  LPWSTR  lpVolumeNameBuffer,
  DWORD   nVolumeNameSize,
  LPDWORD lpVolumeSerialNumber,
  LPDWORD lpMaximumComponentLength,
  LPDWORD lpFileSystemFlags,
  LPWSTR  lpFileSystemNameBuffer,
  DWORD   nFileSystemNameSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpRootPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Drive root (ဥပမာ `C:\`)၊ `NULL` ဆိုရင် လက်ရှိ drive |
| lpVolumeNameBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Volume နာမည် ထည့်ပေးမယ့် buffer၊ မလိုရင် `NULL` |
| nVolumeNameSize | <span class="sal sal-in">[in]</span> | DWORD | အဲဒီ buffer အရွယ် (စာလုံး) |
| lpVolumeSerialNumber | <span class="sal sal-out">[out]</span> | LPDWORD | Volume serial number ထည့်ပေးမယ့်နေရာ |
| lpMaximumComponentLength | <span class="sal sal-out">[out]</span> | LPDWORD | ဖိုင်နာမည် အပိုင်းတစ်ခု အရှည်ဆုံး |
| lpFileSystemFlags | <span class="sal sal-out">[out]</span> | LPDWORD | File system စွမ်းရည် flag များ |
| lpFileSystemNameBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | `NTFS` စတဲ့ file system နာမည် buffer |
| nFileSystemNameSize | <span class="sal sal-in">[in]</span> | DWORD | အဲဒီ buffer အရွယ် (စာလုံး) |

## Values

**[lpFileSystemFlags Values →](/gwapi/api/getvolumeinformationw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD ရဲ့ လိပ်စာ — API က အဖြေထည့်ပေးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WCHAR fs[MAX_PATH + 1]; DWORD serial;
if (GetVolumeInformationW(L"C:\\", NULL, 0, &serial, NULL, NULL, fs, MAX_PATH + 1))
    wprintf(L"%s serial %08lX\n", fs, serial);
```

## Malicious usage

**Attacker view** — Volume serial ကို machine fingerprint အဖြစ် သုံးပြီး sandbox ဟုတ်မဟုတ် စစ်တာ၊ license ချိတ်တာမျိုး ရှိတယ်။ Ransomware က ဘယ် drive တွေကို encrypt မလဲ ရွေးရာမှာလည်း drive အချက်အလက် စုတယ်။

**Defender view** — Defense — fingerprint တစ်ခုတည်းနဲ့ ဆုံးဖြတ်တဲ့ malware ကို ကျော်ဖို့ မကြိုးစားဘဲ၊ drive စာရင်းပြုတာကို တခြား လက္ခဏာတွေနဲ့ တွဲကြည့်ပါ။
