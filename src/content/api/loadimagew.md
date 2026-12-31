---
name: LoadImageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Icon၊ cursor၊ bitmap ပုံတွေကို resource ကနေ ဒါမှမဟုတ် ဖိုင်ကနေ load လုပ်တာ။ အရွယ်အစားပါ သတ်မှတ်လို့ရတယ်။
why_use: >-
  LoadIconW/LoadCursorW ထက် ပိုစုံတယ် — <b>ဖိုင်ကနေ load တာ၊ အရွယ်ပြောင်းတာ၊ bitmap load တာ</b> အကုန် ဒီတစ်ခုတည်းနဲ့ ရတယ်။
related: [LoadIconW, LoadCursorW, CreateWindowExW]
pitfalls:
  - "`LR_SHARED` နဲ့ load ထားရင် ကိုယ်တိုင် မဖျက်ရဘူး။ မပါရင် DestroyIcon/DestroyCursor/DeleteObject နဲ့ ကိုယ်တိုင် ရှင်းရတယ်။"
  - "ဖိုင်ကနေ load ရင် `LR_LOADFROMFILE` ပါရပြီး hInst ကို `NULL` ပေးရတယ်။"
keywords: [icon load, bitmap load, ပုံ load, LoadImageA]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE LoadImageW(
  HINSTANCE hInst,
  LPCWSTR   name,
  UINT      type,
  int       cx,
  int       cy,
  UINT      fuLoad
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInst | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HINSTANCE | Resource ပါတဲ့ program/DLL handle။ ဖိုင်/system ပုံဆိုရင် `NULL` |
| name | <span class="sal sal-in">[in]</span> | LPCWSTR | Resource နာမည် / `MAKEINTRESOURCEW(id)` / ဖိုင်လမ်းကြောင်း |
| type | <span class="sal sal-in">[in]</span> | UINT | ပုံအမျိုးအစား။ `IMAGE_ICON`၊ `IMAGE_CURSOR`၊ `IMAGE_BITMAP` |
| cx / cy | <span class="sal sal-in">[in]</span> | int | လိုချင်တဲ့ အကျယ်/အမြင့်။ 0 ဆိုရင် မူရင်းအရွယ် |
| fuLoad | <span class="sal sal-in">[in]</span> | UINT | Load ပုံစံ flag များ။ `LR_LOADFROMFILE`၊ `LR_SHARED` စသဖြင့် |

## Values

**[type (IMAGE_*), fuLoad (LR_*) Values →](/gwapi/api/loadimagew/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hInst`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINSTANCE` | Program/DLL ရဲ့ handle — HMODULE နဲ့ အတူတူပဲ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HANDLE` | Windows object တစ်ခုရဲ့ handle (ဖိုင်၊ event စသဖြင့်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် ပုံ handle (HICON/HCURSOR/HBITMAP)၊ ကျရင် `NULL`။

## Example

```c
HICON icon = (HICON)LoadImageW(NULL, L"app.ico", IMAGE_ICON,
                               32, 32, LR_LOADFROMFILE);
```


## Malicious usage

**Attacker view** — **Technique — အတု icon နဲ့ လှည့်ဖြားခြင်း။** Malware က ဖိုင်တွဲ/စာရွက်စာတမ်း icon ပုံစံကို LoadImageW နဲ့ load ပြီး ကိုယ့် window/shortcut မှာ တပ်ကာ user ကို အစစ်ထင်အောင် လှည့်တတ်တယ်။ Resource ထဲက icon ကို လဲတာလည်း phishing မှာ သုံးတယ်။

**Defender view** — Icon ကိုယ်တိုင်က အချက်ပြမဟုတ်ဘူး။ ဖိုင်အမျိုးအစားနဲ့ icon မကိုက်တာကို user သတိထားဖို့ လိုတယ် (ဥပမာ .exe က PDF icon နဲ့)။

Defense — ဖိုင်အမျိုးအစား extension ကို ပြထားပြီး icon တစ်ခုတည်းကို မယုံပါနဲ့။
