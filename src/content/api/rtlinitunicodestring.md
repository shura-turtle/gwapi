---
name: RtlInitUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "WCHAR စာသားကနေ UNICODE_STRING struct ပြင်ဆင်ပေးတယ် — Length နဲ့ MaximumLength ကို ကိုယ်တိုင် မတွက်ရအောင်။ NT API သုံးရင် ဒါက အရင်ဆုံး လိုတယ်။"
why_use: "NtCreateFile စတဲ့ NT API တွေက စာသားကို UNICODE_STRING ပုံစံနဲ့ လက်ခံတယ် — ဒီ helper က အဲဒီပုံစံ ပြင်ပေးတယ်။"
related: [RtlUnicodeStringToAnsiString, RtlCompareUnicodeString, NtCreateFile]
pitfalls:
  - "Documented alternative: ကိုယ်တိုင် field ဖြည့်တာ — Length = wcslen(s)*sizeof(WCHAR), MaximumLength = Length + sizeof(WCHAR), Buffer = s။"
  - "Buffer ကို ကူးယူတာ မဟုတ်ဘူး — မူရင်း စာသားကိုပဲ ညွှန်ထားတာ။ မူရင်း ပျောက်သွားရင် (stack က ထွက်သွားရင်) UNICODE_STRING က အန္တရာယ် ဖြစ်တယ်။"
  - "Length က byte အရေအတွက်၊ စာလုံး အရေအတွက် မဟုတ်ဘူး။ Null terminator မပါဘူး။"
  - "NULL ပေးရင် Length=0, Buffer=NULL ဖြစ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, unicode_string, init]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlInitUnicodeString(
  PUNICODE_STRING DestinationString,
  PCWSTR          SourceString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-out">[out]</span> | PUNICODE_STRING | ပြင်ဆင်ပေးမယ့် UNICODE_STRING struct ရဲ့ လိပ်စာ (OUT) |
| SourceString | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCWSTR | မူရင်း WCHAR စာသား (null နဲ့ ဆုံးတာ)၊ NULL ရတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### UNICODE_STRING field များ

| Name | Hex | Meaning |
|---|---|---|
| `Length` | `USHORT` | စာသား byte အရှည် (null မပါ) |
| `MaximumLength` | `USHORT` | Buffer ဆန့်တဲ့ byte အရှည် (Length + 2) |
| `Buffer` | `PWSTR` | စာသား လိပ်စာ — မူရင်းကိုပဲ ညွှန်တယ်၊ ကူးမထားဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PUNICODE_STRING` | UNICODE_STRING struct ရဲ့ လိပ်စာ — Length (byte, null မပါ), MaximumLength, Buffer (WCHAR*) သုံးခုပါတယ်။ RtlInitUnicodeString နဲ့ ပြင်ဆင် |
| `PCWSTR` | Null နဲ့ ဆုံးတဲ့ wide (UTF-16) စာသား ရဲ့ လိပ်စာ |
| `USHORT` | 16-bit အပေါင်းကိန်း |

## Return value

| Value | Meaning |
|---|---|
| VOID | ပြန်တန်ဖိုး မရှိဘူး — DestinationString ကို ဖြည့်ပေးတယ် |

## Example

```c
UNICODE_STRING name;
RtlInitUnicodeString(&name, L"\\??\\C:\\test.txt");
// name.Length = 30 (15 လုံး x 2 byte), Buffer က မူရင်းကို ညွှန်တယ်
```
