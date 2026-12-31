---
name: GlobalAlloc
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  အဟောင်း 16-bit Windows ခေတ်က ကျန်ခဲ့တဲ့ memory ယူနည်း။ အခု code အသစ်မှာ သုံးစရာမလိုတော့ဘူး။
why_use: >-
  Clipboard data, DDE လို အဟောင်း API တွေက HGLOBAL တောင်းလို့ အဲဒီအတွက်ပဲ သုံးရတယ်။ သာမန် memory အတွက် HeapAlloc သုံး။
related: [HeapAlloc, LocalAlloc]
pitfalls:
  - "GMEM_MOVEABLE နဲ့ ယူရင် pointer တိုက်ရိုက်မရဘူး — GlobalLock နဲ့ lock လုပ်ပြီးမှ သုံးရတယ်။ အသစ်ရေးရင် မသုံးနဲ့။"
keywords: [global, alloc, legacy, clipboard, hglobal]
last_updated: "2026-12-30"
---

## Prototype

```c
HGLOBAL GlobalAlloc(
  UINT   uFlags,
  SIZE_T dwBytes
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| uFlags | <span class="sal sal-in">[in]</span> | `GMEM_FIXED` = pointer တိုက်ရိုက်ပေး၊ `GMEM_MOVEABLE` = ရွှေ့လို့ရတဲ့ block (lock လုပ်ရတယ်)၊ `GMEM_ZEROINIT` = 0 ဖြည့် |
| dwBytes | <span class="sal sal-in">[in]</span> | အရွယ်အစား (bytes) |

## Values

**[uFlags (GMEM_*) Values →](/gwapi/api/globalalloc/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

HGLOBAL handle၊ ကျရင် NULL + GetLastError()။ `GlobalFree` နဲ့ ပြန်လွှတ်ရတယ်။

## Example

```c
/* Clipboard အတွက် သုံးတဲ့ ပုံစံ */
HGLOBAL h = GlobalAlloc(GMEM_MOVEABLE, len + 1);
char *p = GlobalLock(h);
memcpy(p, text, len + 1);
GlobalUnlock(h);
SetClipboardData(CF_TEXT, h);   /* ပိုင်ဆိုင်မှုက clipboard ကို လွှဲသွားပြီ */
```
