---
name: GetLogicalDriveStringsW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်မှာရှိတဲ့ drive အကုန်လုံးကို `C:\`, `D:\` စသဖြင့် စာရင်းအဖြစ် ပြန်ပေးတာ။
why_use: >-
  Drive ရွေးတဲ့ UI ပြဖို့၊ backup လုပ်မယ့် drive တွေ ရှာဖို့ သုံးတယ်။
related: [GetVolumeInformationW, GetDiskFreeSpaceExW, FindFirstFileW]
pitfalls:
  - "ပြန်ရတဲ့ စာရင်းက `\0` ခြားထားပြီး အဆုံးမှာ `\0` နှစ်ခု ပါတယ် — ပုံမှန် စာသားလို မဖတ်ရဘူး။"
  - "Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်ကို ပြန်ပေးတယ်။"
keywords: [drives, drive list, GetLogicalDriveStringsA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetLogicalDriveStringsW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | lpBuffer အရွယ်အစား (စာလုံး) |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Drive စာရင်း ထည့်ပေးမယ့် buffer |

## Values

**[Buffer ပုံစံ Values →](/gwapi/api/getlogicaldrivestringsw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPWSTR` | Unicode စာသား ထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲ ရေးပေးတယ် |

## Return value

အောင်မြင်ရင် စာရင်း အရှည် (`\0` အဆုံးပါ)။ Buffer မလောက်ရင် လိုအပ်တဲ့ အရွယ်။ ကျရင် `0`။

## Example

```c
WCHAR drives[MAX_PATH];
DWORD n = GetLogicalDriveStringsW(MAX_PATH, drives);
for (WCHAR *p = drives; *p; p += wcslen(p) + 1) wprintf(L"%s\n", p);
```

## Malicious usage

**Attacker view** — Ransomware က encrypt မယ့် drive အကုန်လုံး (USB/network drive ပါ) စာရင်းပြုတဲ့နေရာမှာ ဒါကို သုံးတယ် (T1486)။

**Defender view** — drive အကုန်လုံးကို လှည့်ပြီး ဖိုင်တွေ ပြင်နေတဲ့ process ပါ။

Defense — network drive ဝင်ခွင့် ကန့်သတ်ပြီး backup ကို drive တွေကနေ သီးခြား ထားပါ။
