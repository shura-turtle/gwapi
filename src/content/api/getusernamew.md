---
name: GetUserNameW
dll: advapi32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  အခု run နေတဲ့ user ရဲ့ နာမည် ပြန်ပေးတာ။ A version က GetUserNameA။
why_use: >-
  Program ထဲမှာ user နာမည် ပြဖို့၊ log မှာ ဘယ်သူသုံးနေလဲ မှတ်ဖို့ သုံးတယ်။
related: [GetComputerNameW, GetEnvironmentVariableW]
pitfalls:
  - "နာမည်ပဲ ရတယ်၊ domain မပါဘူး။ DOMAIN\\user ပုံစံ လိုချင်ရင် GetUserNameExW (secur32.dll) သုံး။"
  - "Thread က တခြား user အဖြစ် impersonate လုပ်ထားရင် အဲဒီ user နာမည်ပဲ ပြန်တယ်။"
keywords: [user name, GetUserNameA, user နာမည်, username]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserNameW(
  LPWSTR  lpBuffer,
  LPDWORD pcbBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | နာမည် လက်ခံမယ့် buffer |
| pcbBuffer | <span class="sal sal-inout">[in, out]</span> | LPDWORD | အဝင်မှာ buffer အရွယ်အစား (စာလုံး၊ အဆုံးသတ် `\0` အပါ)၊ အထွက်မှာ နာမည်စာလုံး အရေအတွက် (`\0` အပါ) |

Buffer အရွယ်အစားက `UNLEN + 1` (257၊ `lmcons.h` ထဲမှာ) ဆိုရင် လုံလောက်တယ်။

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `UNLEN` | `0x102 (258)` | User နာမည် အရှည်ဆုံး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ Buffer သေးရင် `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122)၊ `pcbBuffer` မှာ လိုတဲ့ အရွယ်အစား ရတယ်။

## Example

```c
WCHAR name[257];
DWORD size = 257;
if (GetUserNameW(name, &size))
    wprintf(L"user: %s\n", name);
```
