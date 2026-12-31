---
name: SetClipboardData
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Data တစ်ခုကို clipboard ထဲ ထည့်တာ — Copy လုပ်တဲ့ အဆင့်ကိုယ်တိုင်ပဲ။
why_use: >-
  စာသား၊ ပုံ၊ ဖိုင်စာရင်း — format တစ်ခုချင်းစီ ထည့်လို့ရတယ်။ <b>ထည့်ပြီးရင် memory က Windows ပိုင်သွားပြီ</b> — ကိုယ်တိုင် မဖျက်ရဘူး။
related: [OpenClipboard, EmptyClipboard, GetClipboardData, RegisterClipboardFormatW]
pitfalls:
  - "Memory ကို `GlobalAlloc(GMEM_MOVEABLE, ...)` နဲ့ ယူထားရတယ် — ပုံမှန် malloc pointer ပေးလို့ မရဘူး။"
  - "အောင်မြင်ရင် handle ကို ကိုယ်တိုင် GlobalFree မလုပ်နဲ့ — Windows က စီမံသွားမယ်။ ကျရင်တော့ ကိုယ်တိုင် ရှင်းရတယ်။"
keywords: [clipboard ထည့်, copy လုပ်, CF_UNICODETEXT]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE SetClipboardData(
  UINT   uFormat,
  HANDLE hMem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uFormat | <span class="sal sal-in">[in]</span> | UINT | Data format။ `CF_UNICODETEXT`၊ `CF_BITMAP` စသဖြင့် |
| hMem | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Data ပါတဲ့ memory handle။ `NULL` ဆိုရင် တောင်းမှ ပေးမယ် (delayed rendering) |

## Values

**[uFormat (CF_*) Values →](/gwapi/api/setclipboarddata/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hMem`** — object ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | 32-bit အပေါင်းကိန်း |
| `HANDLE` | Windows object တစ်ခုရဲ့ handle (ဖိုင်၊ event စသဖြင့်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် data handle၊ ကျရင် `NULL`။

## Example

```c
const WCHAR* text = L"Hello";
HGLOBAL h = GlobalAlloc(GMEM_MOVEABLE,
                        (wcslen(text) + 1) * sizeof(WCHAR));
wcscpy((WCHAR*)GlobalLock(h), text);
GlobalUnlock(h);
OpenClipboard(hwnd);
EmptyClipboard();
SetClipboardData(CF_UNICODETEXT, h); /* h က Windows ပိုင်သွားပြီ */
CloseClipboard();
```


## Malicious usage

**Attacker view** — **Technique — Clipper / clipboard အစားထိုးခြင်း။** Malware က user copy လုပ်တာကို စောင့်ကြည့်ပြီး crypto wallet address လို ပုံစံတွေ့ရင် `SetClipboardData` နဲ့ တိုက်ခိုက်သူရဲ့ address ကို တိတ်တိတ်လဲပစ်တယ်။ User က paste လုပ်ပြီး မစစ်မိရင် ပိုက်ဆံ ဆုံးရှုံးတယ်။

**Defender view** — Clipboard ပိုင်ရှင်က မသိတဲ့ process ဖြစ်နေတာ၊ user မလုပ်ဘဲ clipboard ပြောင်းနေတာ (WM_CLIPBOARDUPDATE စောင့်ကြည့်ခြင်း) သံသယရှိစရာပါ။

Defense — ပို့ခါနီး address ရဲ့ အစ/အဆုံး အက္ခရာတွေကို သေချာ တိုက်စစ်ပါ။
