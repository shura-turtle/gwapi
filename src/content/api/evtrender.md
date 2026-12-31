---
name: EvtRender
dll: wevtapi.dll
header: winevt.h
category: event-log
status: documented
min_windows: Windows Vista+
summary: >-
  Event handle တစ်ခုကို XML စာသား (ဒါမှမဟုတ် value array) အဖြစ်
  ပြောင်းပေးတယ်။ EvtNext က ရတဲ့ event ကို ဖတ်လို့ရအောင် လုပ်တာ။
why_use: >-
  EvtQuery နဲ့ ရှာထားတဲ့ event တွေရဲ့ အသေးစိတ် (user, IP, process စသည်) ကို XML အဖြစ် ထုတ်ဖတ်ဖို့ သုံးတယ်။
related: [EvtQuery, ReadEventLogW, OpenEventLogW]
pitfalls:
  - "Buffer အရွယ် မသိရင် အရင် BufferSize=0 နဲ့ ခေါ် — ERROR_INSUFFICIENT_BUFFER (122) နဲ့ BufferUsed မှာ လိုတဲ့အရွယ် ပြန်ပေးတယ်၊ အဲဒီအရွယ်နဲ့ ပြန်ခေါ် (two-call ပုံစံ)။"
  - "XML က UTF-16 စာသား — byte အရေအတွက်ကို 2 နဲ့ စားမှ စာလုံးအရေအတွက် ရတယ်။"
keywords: [event log, evtrender, xml, wevtapi, event ဖတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EvtRender(
  EVT_HANDLE Context,
  EVT_HANDLE Fragment,
  DWORD      Flags,
  DWORD      BufferSize,
  PVOID      Buffer,
  PDWORD     BufferUsed,
  PDWORD     PropertyCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Context | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | EVT_HANDLE | Render context (EvtCreateRenderContext)။ XML ထုတ်ရင် `NULL` |
| Fragment | <span class="sal sal-in">[in]</span> | EVT_HANDLE | EvtNext က ရတဲ့ event handle |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | ထုတ်ပုံ — အောက် values ကြည့် |
| BufferSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte နဲ့) |
| Buffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PVOID | XML/value ထည့်ပေးမယ့် buffer |
| BufferUsed | <span class="sal sal-out">[out]</span> | PDWORD | တကယ်သုံးလိုက်တဲ့ / လိုတဲ့ byte အရေအတွက် |
| PropertyCount | <span class="sal sal-out">[out]</span> | PDWORD | Value array ဆိုရင် property အရေအတွက် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Flags တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `EvtRenderEventValues` | `0` | Value array အဖြစ် ထုတ် (Context လိုတယ်) |
| `EvtRenderEventXml` | `1` | XML စာသားအဖြစ် ထုတ် (အသုံးအများဆုံး) |
| `EvtRenderBookmark` | `2` | Bookmark XML အဖြစ် ထုတ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `EVT_HANDLE` | Windows Event Log (wevtapi) ရဲ့ handle။ သုံးပြီးရင် EvtClose နဲ့ ပိတ်ရတယ်၊ CloseHandle မဟုတ်ဘူး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `PVOID` | ဘယ် data အမျိုးအစားကိုမဆို ညွှန်နိုင်တဲ့ pointer |
| `PDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးရင် `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122)၊ `BufferUsed` မှာ လိုတဲ့အရွယ် ပါတယ်။

## Example

```c
DWORD used = 0, props = 0;
EvtRender(NULL, hEvent, EvtRenderEventXml, 0, NULL, &used, &props);
WCHAR* xml = (WCHAR*)malloc(used);
if (EvtRender(NULL, hEvent, EvtRenderEventXml,
              used, xml, &used, &props))
    wprintf(L"%s\n", xml);
free(xml);
```
