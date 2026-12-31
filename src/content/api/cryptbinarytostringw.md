---
name: CryptBinaryToStringW
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows XP+
summary: "Binary byte တွေကို Base64 / hex စာသားအဖြစ် ပြောင်းပေးတာ (encode)။ Key/signature/hash ကို စာသားအဖြစ် သိမ်း/ပို့/ပြဖို့ သုံးတယ်။"
why_use: "Byte တွေကို JSON/config/စာသားဖိုင်ထဲ ထည့်ဖို့၊ hash ကို hex အဖြစ် ပြဖို့။ ပြန်ဖော်တဲ့အခါ CryptStringToBinaryW သုံးရတယ်။"
related: ["CryptStringToBinaryW", "BCryptExportKey"]
pitfalls:
  - "ဒါက **encoding** ပဲ၊ encryption မဟုတ်ဘူး — Base64 ကို ဘယ်သူမဆို ပြန်ဖော်လို့ရတယ်။ လျှို့ဝှက်ချက်ကို Base64 လုပ်ရုံနဲ့ မလုံခြုံဘူး။"
  - "Output အရွယ် အရင်မေး — pszString = NULL နဲ့ ခေါ်ပြီး pcchString က စာလုံးရေ (အဆုံး \\0 အပါ) ယူ။"
  - "Default Base64 က 64 စာလုံးတစ်ကြောင်း ဖြတ်ပြီး CRLF ထည့်တယ်။ တစ်ကြောင်းတည်း လိုချင်ရင် CRYPT_STRING_NOCRLF (0x40000000) တွဲထည့်။"
  - "PEM ပုံစံ လိုချင်ရင် CRYPT_STRING_BASE64HEADER သုံး — ဒါပေမဲ့ BEGIN/END စာသားက ယေဘုယျ -----BEGIN CERTIFICATE----- ဖြစ်နေမယ် သတိထား။"
keywords: ["base64 encode", "hex encode", "pem", "cryptbinarytostring", "encoding"]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptBinaryToStringW(
  const BYTE *pbBinary,
  DWORD       cbBinary,
  DWORD       dwFlags,
  LPWSTR      pszString,
  DWORD      *pcchString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pbBinary | <span class="sal sal-in">[in]</span> | const BYTE* | Encode လုပ်မယ့် byte တွေ |
| cbBinary | <span class="sal sal-in">[in]</span> | DWORD | Byte အရွယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | လိုချင်တဲ့ ပုံစံ (အောက်ဇယား) |
| pszString | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | စာသား ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| pcchString | <span class="sal sal-inout">[in, out]</span> | DWORD* | ဝင်မှာ buffer စာလုံးရေ၊ ထွက်မှာ လိုတဲ့/ရတဲ့ စာလုံးရေ (\0 အပါ) (IN/OUT) |

### dwFlags ပုံစံတွေ

| Constant | တန်ဖိုး | ပုံစံ |
|---|---|---|
| `CRYPT_STRING_BASE64` | 0x00000001 | Base64 (64 စာလုံး တစ်ကြောင်းဖြတ်) |
| `CRYPT_STRING_BASE64 \| CRYPT_STRING_NOCRLF` | 0x40000001 | Base64 တစ်ကြောင်းတည်း |
| `CRYPT_STRING_BASE64HEADER` | 0x00000000 | PEM header/footer အပါ |
| `CRYPT_STRING_HEX` | 0x00000004 | Hex (space ခြား) |
| `CRYPT_STRING_HEXRAW` | 0x0000000C | Raw hex ဆက်တိုက် (hash ပြဖို့ အသုံးများ) |
| `CRYPT_STRING_NOCR` | 0x80000000 | CR မထည့်၊ LF ပဲ |

## Values

**[dwFlags Values →](/gwapi/api/cryptbinarytostringw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- ဒီ API မှာ handle မပါဘူး — byte buffer နဲ့ စာသားပဲ ကိုင်တွယ်တယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ထည့်ပေးမယ့် buffer ရဲ့ လိပ်စာ (ရေးလို့ရတယ်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး (GetLastError() နဲ့ စစ်) |
| `Base64` | Binary data ကို စာလုံး A-Z a-z 0-9 + / = တွေနဲ့ပဲ ပြတဲ့ encoding။ **Encryption မဟုတ်ဘူး** — ဘယ်သူမဆို ပြန်ဖော်လို့ရတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |
| `const BYTE*` | ဖတ်ဖို့ပဲ ပေးတဲ့ byte buffer လိပ်စာ |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` ပြန်တယ်။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ်။

| Code | Meaning |
|---|---|
| TRUE | Encode ပြီးပြီ — pcchString က စာလုံးရေ (\0 အပါ) |
| FALSE + ERROR_MORE_DATA (234) | Buffer သေးနေတယ် — pcchString မှာ လိုတဲ့အရွယ် ပါတယ် |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    const char *msg = "hello gwapi";
    DWORD cchString = 0;
    LPWSTR pszString = NULL;

    /* 1) လိုတဲ့ စာလုံးရေမေး */
    CryptBinaryToStringW((const BYTE *)msg, (DWORD)strlen(msg),
        CRYPT_STRING_BASE64 | CRYPT_STRING_NOCRLF, NULL, &cchString);
    pszString = (LPWSTR)malloc(cchString * sizeof(WCHAR));

    /* 2) တကယ် encode */
    if (CryptBinaryToStringW((const BYTE *)msg, (DWORD)strlen(msg),
            CRYPT_STRING_BASE64 | CRYPT_STRING_NOCRLF,
            pszString, &cchString))
        printf("base64: %ls\n", pszString);   /* aGVsbG8gZ3dhcGk= */

    free(pszString);
    return 0;
}
```
