---
name: SetCurrentDirectoryW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  လက်ရှိ process ရဲ့ current directory ကို ပြောင်းတာ။ နောက်ပိုင်း relative လမ်းကြောင်းအကုန် ဒီ folder ကို အခြေခံမယ်။
why_use: >-
  Program စစချင်း data folder ဆီ ရွှေ့ထားဖို့။ ဒါပေမယ့် အပြည့်အစုံ လမ်းကြောင်း သုံးတာ ပိုစိတ်ချရတယ်။
related: [GetCurrentDirectoryW, GetFullPathNameW, CreateDirectoryW]
pitfalls:
  - "Process တစ်ခုလုံးကို သက်ရောက်တယ် — library code ထဲမှာ ပြောင်းရင် ခေါ်တဲ့သူကိုပါ ထိခိုက်မယ်။"
  - "Folder မရှိရင်/ဝင်ခွင့်မရှိရင် `FALSE` + `GetLastError()`။"
keywords: [current directory, cwd, chdir, SetCurrentDirectoryA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetCurrentDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Current directory ဖြစ်စေချင်တဲ့ folder လမ်းကြောင်း |

## Values

**[အဓိက error များ Values →](/gwapi/api/setcurrentdirectoryw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!SetCurrentDirectoryW(L"C:\\data"))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Malware က ကိုယ့် payload ရှိတဲ့ folder ဆီ current directory ရွှေ့ပြီး relative နာမည်တွေနဲ့ ဆက်အလုပ်လုပ်တာ၊ ဒါမှမဟုတ် တခြား program ကို လှည့်စားဖို့ current directory ကို user folder ဆီ ထားခဲ့တာမျိုး ရှိတယ်။

**Defender view** — Defense — current directory အပေါ် မှီခိုတဲ့ load တွေကို စစ်ပြီး အပြည့်အစုံ လမ်းကြောင်း သုံးပါ။
