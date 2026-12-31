---
name: CommandLineToArgvW
dll: shell32.dll
header: shellapi.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  Command line စာသားတစ်ကြောင်းကို argument တစ်ခုချင်းစီ ခွဲပြီး
  စာသားစာရင်း (array) အနေနဲ့ ပြန်ပေးတာ။ C ရဲ့ main(argc, argv)
  ထဲက argv နဲ့ သဘောတရား အတူတူပဲ။
why_use: >-
  WinMain နဲ့ စတဲ့ window program တွေမှာ command line က စာသားတစ်ကြောင်း
  အနေနဲ့ပဲ ရတယ်။ ဒီ API နဲ့ ခွဲမှ argument တစ်ခုချင်း သုံးလို့ရတယ်။
  Quote ("...") ပါတဲ့ လမ်းကြောင်းတွေကိုလည်း မှန်မှန် ခွဲပေးတယ်။
related: [CreateProcessW, ShellExecuteW]
pitfalls:
  - "ပြန်ရတဲ့ စာရင်းကို LocalFree နဲ့ လွှတ်ရမယ်။ free() မဟုတ်ဘူး။"
  - "ပထမ argument (argv[0]) က ပုံမှန်အားဖြင့် program ရဲ့ နာမည်/လမ်းကြောင်း ဖြစ်တယ်။ တကယ့် argument တွေက argv[1] ကနေ စတယ်။"
  - "W version ပဲ ရှိတယ် — CommandLineToArgvA ဆိုတာ မရှိဘူး။"
keywords: [command line, argv, argument ခွဲ, parse]
last_updated: "2026-12-30"
---

## Prototype

```c
LPWSTR* CommandLineToArgvW(
  LPCWSTR lpCmdLine,
  int     *pNumArgs
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCmdLine | <span class="sal sal-in">[in]</span> | LPCWSTR | ခွဲမယ့် command line စာသား။ ပုံမှန် `GetCommandLineW()` က ရတာ ပေးတယ် |
| pNumArgs | <span class="sal sal-out">[out]</span> | int* | Argument အရေအတွက် ပြန်ပေးတယ် (argc နဲ့ အတူတူပဲ) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Command line** | Program စဖွင့်တဲ့အခါ နောက်က ပါလာတဲ့ စာသား။ ဥပမာ `notepad.exe C:\test.txt` မှာ `C:\test.txt` က argument |
| **Argument** | Program ကို ပေးလိုက်တဲ့ အပိုအချက်အလက် တစ်ခုချင်းစီ |
| `LPWSTR*` | Unicode စာသားလိပ်စာတွေရဲ့ စာရင်း (array of pointers)။ `argv[0]`, `argv[1]` စသဖြင့် ယူသုံးရတယ် |
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `int*` | ကိန်းတစ်ခု ထည့်မယ့်နေရာရဲ့ လိပ်စာ။ API က အရေအတွက် ရေးပေးတယ် |

## Return value

အောင်မြင်ရင် စာသားစာရင်းရဲ့ လိပ်စာ ပြန်ရပြီး `*pNumArgs` ထဲမှာ အရေအတွက် ရတယ်။ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
int argc = 0;
LPWSTR *argv = CommandLineToArgvW(GetCommandLineW(), &argc);
if (argv) {
    for (int i = 0; i < argc; i++)
        wprintf(L"argv[%d] = %s\n", i, argv[i]);
    LocalFree(argv);   /* မဖြစ်မနေ လွှတ်ရမယ် */
}
```
