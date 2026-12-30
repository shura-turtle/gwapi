---
name: BCryptDestroyKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "BCrypt key handle ကို ပိတ်ပြီး key material ကို memory ကနေ ရှင်းပေးတာ။ Key သုံးပြီးတိုင်း ခေါ်ရတယ်။"
why_use: "Handle leak မဖြစ်ဖို့နဲ့ private/symmetric key က memory ထဲမှာ ကြာကြာ မကျန်ဖို့။ CloseHandle နဲ့ ပိတ်လို့ မရဘူး — ဒီ API ပဲ သုံးရတယ်။"
related: ["BCryptGenerateKeyPair", "BCryptGenerateSymmetricKey", "BCryptImportKeyPair", "BCryptCloseAlgorithmProvider"]
pitfalls:
  - "တစ်ခါပိတ်ပြီးသား handle ကို ထပ်မပိတ်နဲ့ — error ကျမယ်၊ ဒါမှမဟုတ် တခြား key ကို ပိတ်မိသွားနိုင်တယ်။ ပိတ်ပြီးရင် handle ကို NULL ပြန်သတ်မှတ်ထား။"
  - "Symmetric key ဆိုရင် ကိုယ်ပေးထားတဲ့ object buffer (pbKeyObject) ကို ဒီ API က မရှင်းပေးဘူး — BCryptDestroyKey ပြီးမှ ကိုယ်တိုင် SecureZeroMemory + free လုပ်ရတယ်။ အစဉ်မှားရင် (buffer အရင် free) crash ဖြစ်တယ်။"
  - "NULL handle ပေးရင် STATUS_INVALID_HANDLE ပြန်တယ် — cleanup code မှာ NULL စစ်ပြီးမှ ခေါ်တာ စိတ်ချရတယ်။"
  - "Algorithm handle ကို ဒါနဲ့ မပိတ်နဲ့ — BCryptCloseAlgorithmProvider သုံးရတယ်။"
keywords: ["bcrypt", "destroy key", "key ပိတ်", "handle leak", "cleanup"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDestroyKey(
  BCRYPT_KEY_HANDLE hKey
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hKey | BCRYPT_KEY_HANDLE | ပိတ်မယ့် key handle |

## တန်ဖိုးများ

**[dwFlags (BCRYPT_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/bcryptdestroykey/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — ပိတ်မယ့် key ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ပြီးရင် ဒီ handle ကို လုံးဝ ပြန်မသုံးနဲ့။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ လက်မှတ်နံပါတ် — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Handle` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ အမျိုးအစားမတူတဲ့ handle တွေ ရောသုံးလို့ မရဘူး |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| ကုဒ် | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key ပိတ်ပြီးပြီ |
| 0xC0000008 STATUS_INVALID_HANDLE | Handle မှားတာ / ပိတ်ပြီးသား / NULL ဖြစ်တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* ... key ကို သုံး ... */

    if (hKey) {
        BCryptDestroyKey(hKey);
        hKey = NULL;          /* နှစ်ခါပိတ်မိတာ ကာကွယ်ဖို့ */
    }
    BCryptCloseAlgorithmProvider(hAlg, 0);
    printf("cleaned up\n");
    return 0;
}
```
