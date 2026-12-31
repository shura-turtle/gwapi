---
name: CryptStringToBinaryW
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows XP+
summary: "Base64 / hex စာသားကို မူရင်း binary byte တွေအဖြစ် ပြန်ပြောင်းပေးတာ (decode)။ PEM certificate စာသားကို byte ပြောင်းတဲ့နေရာမှာ သုံးတယ်။"
why_use: "Base64 နဲ့ ရလာတဲ့ key/certificate/signature ကို တကယ်သုံးဖို့ byte အဖြစ် ပြန်ဖော်ရတယ်။ ကိုယ်တိုင် decoder ရေးစရာ မလိုဘူး။"
related: ["CryptBinaryToStringW", "BCryptImportKeyPair"]
pitfalls:
  - "ဒါက **encoding** ပဲ၊ encryption မဟုတ်ဘူး — Base64 စာသားကို ဘယ်သူမဆို ပြန်ဖော်လို့ရတယ်။ လျှို့ဝှက်ချင်ရင် encrypt လုပ်ရမယ်။"
  - "Output အရွယ် အရင်မေး — pbBinary = NULL နဲ့ ခေါ်ပြီး pcbBinary က အရွယ်ယူ (two-call)။"
  - "cchString = 0 ဆိုရင် စာသားက \\0 နဲ့ ပိတ်ထားတယ်လို့ ယူဆတယ်။ အရှည်သိရင် အတိအကျ ပေးတာ ပိုစိတ်ချရတယ်။"
  - "PEM ပုံစံ (-----BEGIN ...-----) ဆို CRYPT_STRING_BASE64HEADER သုံး။ Header မပါတဲ့ Base64 သက်သက်ဆို CRYPT_STRING_BASE64။ မှားရွေးရင် decode ကျမယ်။"
  - "pdwSkip / pdwFlags က မလိုရင် NULL ပေးလို့ရတယ်။"
keywords: ["base64 decode", "hex decode", "pem", "cryptstringtobinary", "encoding"]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptStringToBinaryW(
  LPCWSTR  pszString,
  DWORD    cchString,
  DWORD    dwFlags,
  BYTE    *pbBinary,
  DWORD   *pcbBinary,
  DWORD   *pdwSkip,
  DWORD   *pdwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pszString | <span class="sal sal-in">[in]</span> | LPCWSTR | Decode လုပ်မယ့် စာသား (wide) |
| cchString | <span class="sal sal-in">[in]</span> | DWORD | စာသားအရှည် (စာလုံးရေ)။ `0` ဆို \0 အထိ |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | စာသားပုံစံ (အောက်ဇယား) |
| pbBinary | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | BYTE* | Byte တွေ ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| pcbBinary | <span class="sal sal-inout">[in, out]</span> | DWORD* | ဝင်မှာ buffer အရွယ်၊ ထွက်မှာ လိုတဲ့/ရတဲ့ အရွယ် (IN/OUT) |
| pdwSkip | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | DWORD* | Header ကျော်ခဲ့တဲ့ စာလုံးရေ (မလိုရင် `NULL`) |
| pdwFlags | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | DWORD* | တကယ်သုံးခဲ့တဲ့ ပုံစံ (မလိုရင် `NULL`) |

### dwFlags ပုံစံတွေ

| Constant | တန်ဖိုး | ပုံစံ |
|---|---|---|
| `CRYPT_STRING_BASE64HEADER` | 0x00000000 | PEM — -----BEGIN ...----- နဲ့ -----END ...----- ကြားက Base64 |
| `CRYPT_STRING_BASE64` | 0x00000001 | Header မပါတဲ့ Base64 သက်သက် |
| `CRYPT_STRING_HEX` | 0x00000004 | Hex စာသား (ဥပမာ "DEADBEEF") |
| `CRYPT_STRING_HEXRAW` | 0x0000000C | Raw hex (space မပါ) |
| `CRYPT_STRING_BASE64_ANY` | 0x00000006 | Header ပါပါ မပါပါ အလိုလို စမ်းကြည့်ပေးတယ် |
| `CRYPT_STRING_ANY` | 0x00000007 | Base64 ပုံစံမှန်သမျှ စမ်းကြည့်ပေးတယ် |

## Values

**[dwFlags Values →](/gwapi/api/cryptstringtobinaryw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- ဒီ API မှာ handle မပါဘူး — စာသားနဲ့ byte buffer ပဲ ကိုင်တွယ်တယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး (GetLastError() နဲ့ စစ်) |
| `Base64` | Binary data ကို စာလုံး A-Z a-z 0-9 + / = တွေနဲ့ပဲ ပြတဲ့ encoding။ **Encryption မဟုတ်ဘူး** — ဘယ်သူမဆို ပြန်ဖော်လို့ရတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |
| `BYTE*` | Byte buffer ရဲ့ လိပ်စာ |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` ပြန်တယ်။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ်။

| Code | Meaning |
|---|---|
| TRUE | Decode ပြီးပြီ — pcbBinary က byte အရွယ် |
| FALSE + ERROR_MORE_DATA (234) | Buffer သေးနေတယ် — pcbBinary မှာ လိုတဲ့အရွယ် ပါတယ် |
| FALSE + ERROR_INVALID_DATA (13) | စာသားပုံစံ မှားနေတယ် (Base64 မဟုတ်တာ စသည်) |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    const WCHAR *b64 = L"aGVsbG8gZ3dhcGk=";   /* "hello gwapi" */
    DWORD cbBinary = 0;
    BYTE *pbBinary = NULL;

    /* 1) လိုတဲ့ byte အရွယ်မေး */
    if (!CryptStringToBinaryW(b64, 0, CRYPT_STRING_BASE64,
                              NULL, &cbBinary, NULL, NULL))
        return 1;
    pbBinary = (BYTE *)malloc(cbBinary + 1);

    /* 2) တကယ် decode */
    if (CryptStringToBinaryW(b64, 0, CRYPT_STRING_BASE64,
                             pbBinary, &cbBinary, NULL, NULL)) {
        pbBinary[cbBinary] = 0;
        printf("decoded %lu bytes: %s\n", cbBinary, pbBinary);
    }

    free(pbBinary);
    return 0;
}
```
