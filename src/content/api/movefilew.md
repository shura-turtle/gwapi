---
name: MoveFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်/folder ကို နာမည်ပြောင်း/နေရာရွှေ့တဲ့ ရိုးရိုး version — flag မပါဘူး။
why_use: >-
  ရိုးရိုး rename လုပ်ဖို့။ အစားထိုးတာ၊ drive မတူတာမျိုး လိုရင် MoveFileExW သုံး။
related: [MoveFileExW, CopyFileW, DeleteFileW]
pitfalls:
  - "သွားမယ့်နေရာမှာ ဖိုင်ရှိပြီးသားဆို ကျတယ် — အစားထိုးချင်ရင် MoveFileExW + MOVEFILE_REPLACE_EXISTING။"
  - "Drive မတူတဲ့နေရာကို ဖိုင် ရွှေ့လို့မရဘူး။ Folder ဆိုရင် drive တူမှ ရတယ်။"
keywords: [move, rename, MoveFileA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL MoveFileW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | လက်ရှိ ဖိုင်/folder လမ်းကြောင်း |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | အသစ်သွားမယ့် လမ်းကြောင်း/နာမည် |

## Values

**[အဓိက error များ Values →](/gwapi/api/movefilew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!MoveFileW(L"C:\\data\\a.txt", L"C:\\data\\b.txt"))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Ransomware က encrypt ပြီးသားဖိုင်တွေကို extension အသစ် ပြောင်းပေးတဲ့နေရာမှာ rename API တွေ သုံးတယ် (T1486)။ မူရင်းဖိုင်နေရာမှာ ကိုယ့်ဖိုင်နဲ့ အစားထိုးပြီး ဟန်ဆောင်တာလည်း ရှိတယ် (T1036)။

**Defender view** — Sysmon Event 11 နဲ့ 23/26 အတွဲလိုက် အများကြီး၊ extension တွေ တစ်ပြိုင်နက် ပြောင်းတာပါ။

Defense — rename အစုလိုက် ဖြစ်တာကို EDR alert တင်ပြီး backup versioning ဖွင့်ထားပါ။
