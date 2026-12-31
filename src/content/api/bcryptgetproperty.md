---
name: BCryptGetProperty
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "BCrypt object ရဲ့ property တန်ဖိုးကို ဖတ်ပေးတာ။ အသုံးအများဆုံးက key object buffer အရွယ် (BCRYPT_OBJECT_LENGTH) မေးတာပဲ။"
why_use: "BCryptGenerateSymmetricKey / BCryptCreateHash မခေါ်ခင် object buffer ဘယ်လောက် နေရာပေးရမလဲ သိဖို့၊ GCM tag အရွယ်တွေ စစ်ဖို့ စသဖြင့်။"
related: ["BCryptSetProperty", "BCryptGenerateSymmetricKey", "BCryptCreateHash"]
pitfalls:
  - "pcbResult က တကယ်ရေးလိုက်တဲ့ အရွယ်ကို ပြန်ပေးတယ် — buffer အရွယ်နဲ့ မတူရင် တန်ဖိုးကို မယုံနဲ့။"
  - "String property (BCRYPT_ALGORITHM_NAME) ဆို buffer သေးရင် STATUS_BUFFER_TOO_SMALL ကျပြီး pcbResult မှာ လိုတဲ့အရွယ် ပါတယ်။"
  - "BCRYPT_AUTH_TAG_LENGTH က DWORD တစ်လုံး မဟုတ်ဘူး — BCRYPT_AUTH_TAG_LENGTHS_STRUCT တစ်ခုလုံး ပြန်လာတာ။"
  - "Object length ကို မှန်းပြီး buffer မပေးနဲ့ — Windows version / provider အလိုက် ပြောင်းနိုင်တယ်။ အမြဲ ဒီ API နဲ့ မေး။"
keywords: ["bcrypt", "get property", "object length", "buffer အရွယ်", "auth tag length"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGetProperty(
  BCRYPT_HANDLE hObject,
  LPCWSTR       pszProperty,
  PUCHAR        pbOutput,
  ULONG         cbOutput,
  ULONG        *pcbResult,
  ULONG         dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | BCRYPT_HANDLE | Algorithm / key / hash handle |
| pszProperty | <span class="sal sal-in">[in]</span> | LPCWSTR | Property နာမည် (BCryptSetProperty page က ဇယားနဲ့ အတူတူ) |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | တန်ဖိုး ထည့်မယ့် buffer |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ် (bytes) |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | တကယ်ရေးတဲ့ / လိုတဲ့ အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

## Values

**[pszProperty, dwFlags Values →](/gwapi/api/bcryptgetproperty/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hObject`** — property ဖတ်မယ့် object ရဲ့ handle။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_HANDLE` | BCrypt object မှန်သမျှ (algorithm/key/hash) ကို ယေဘုယျ ညွှန်းတဲ့ handle အမျိုးအစား |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | တန်ဖိုး ရပြီ |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Property နာမည် မှားတာ / ဒီ object မှာ မရှိတာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    DWORD cbObj = 0, cbBlock = 0, cbData = 0;
    BCRYPT_AUTH_TAG_LENGTHS_STRUCT tagLen = {0};

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_GCM, sizeof(BCRYPT_CHAIN_MODE_GCM), 0);

    /* key object buffer အရွယ် (GenerateSymmetricKey အတွက်) */
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    /* block အရွယ် — AES ဆို 16 */
    BCryptGetProperty(hAlg, BCRYPT_BLOCK_LENGTH,
        (PUCHAR)&cbBlock, sizeof(cbBlock), &cbData, 0);
    /* GCM tag အရွယ် အပိုင်းအခြား */
    BCryptGetProperty(hAlg, BCRYPT_AUTH_TAG_LENGTH,
        (PUCHAR)&tagLen, sizeof(tagLen), &cbData, 0);

    printf("object=%lu block=%lu tag min=%lu max=%lu\n",
           cbObj, cbBlock, tagLen.dwMinLength, tagLen.dwMaxLength);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
