---
name: BCryptKeyDerivation
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 8+
summary: "KDF (key derivation function) တစ်ခုခုနဲ့ ရှိပြီးသား secret/password ကနေ key အသစ် ထုတ်ပေးတာ။ PBKDF2, SP800-108, HKDF (Windows 10 1803+) စတာတွေ ဒီလမ်းက သွားတယ်။"
why_use: "BCryptDeriveKeyPBKDF2 က PBKDF2 သီးသန့်ပဲ။ ဒီ API က KDF အမျိုးမျိုးကို parameter buffer စာရင်းနဲ့ ယေဘုယျ ခေါ်လို့ရတယ် — HKDF လို ခေတ်မီ KDF တွေအတွက် ဒါလိုတယ်။"
related: ["BCryptDeriveKeyPBKDF2", "BCryptGenerateSymmetricKey", "BCryptSetProperty"]
pitfalls:
  - "အဆင့်က နှစ်ဆင့် — အရင် KDF algorithm (BCRYPT_PBKDF2_ALGORITHM စသည်) ဖွင့်၊ BCryptGenerateSymmetricKey နဲ့ secret ကို key handle အဖြစ် ထည့်၊ ပြီးမှ ဒီ API ခေါ်။ Secret ကို တိုက်ရိုက် ပေးလို့ မရဘူး။"
  - "PBKDF2 ဆို KDF_HASH_ALGORITHM မဖြစ်မနေ လိုတယ်။ KDF_ITERATION_COUNT မပေးရင် default 10,000 ပဲ ရမယ် — အဲဒါ နည်းလွန်းတယ်၊ ကိုယ်တိုင် သတ်မှတ်။"
  - "KDF_ITERATION_COUNT buffer က ULONGLONG (8 bytes) ဖြစ်ရမယ် — DWORD ပေးရင် error ကျတယ်။"
  - "HKDF (BCRYPT_HKDF_ALGORITHM L\"HKDF\") က Windows 10 version 1803 (RS4) နောက်ပိုင်းမှရတယ်။ Hash/salt ကို BCryptSetProperty (BCRYPT_HKDF_HASH_ALGORITHM / BCRYPT_HKDF_SALT_AND_FINALIZE) နဲ့ ကြိုသတ်မှတ်ရတယ်။"
  - "Password အတွက်ပဲ ဆိုရင် BCryptDeriveKeyPBKDF2 က ပိုရိုးရှင်းတယ်။ ဒါက KDF အမျိုးမျိုး လိုမှ သုံး။"
keywords: ["bcrypt", "key derivation", "kdf", "hkdf", "pbkdf2", "sp800-108"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptKeyDerivation(
  BCRYPT_KEY_HANDLE  hKey,
  BCryptBufferDesc  *pParameterList,
  PUCHAR             pbDerivedKey,
  ULONG              cbDerivedKey,
  ULONG             *pcbResult,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | KDF algorithm နဲ့ ဆောက်ထားတဲ့ key handle (secret က အထဲမှာ ပါတယ်) |
| pParameterList | <span class="sal sal-in">[in]</span> | BCryptBufferDesc* | KDF parameter စာရင်း (salt, iteration, hash နာမည် စသည်) |
| pbDerivedKey | <span class="sal sal-out">[out]</span> | PUCHAR | ထုတ်လာတဲ့ key ထည့်မယ့် buffer |
| cbDerivedKey | <span class="sal sal-in">[in]</span> | ULONG | လိုချင်တဲ့ key အရွယ် (bytes) |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | တကယ်ရတဲ့ key အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

### KDF algorithm နဲ့ parameter တွေ

| Algorithm constant | တန်ဖိုး | လိုတဲ့ parameter |
|---|---|---|
| `BCRYPT_PBKDF2_ALGORITHM` | L"PBKDF2" | `KDF_HASH_ALGORITHM` (မဖြစ်မနေ), `KDF_SALT`, `KDF_ITERATION_COUNT` (ULONGLONG) |
| `BCRYPT_SP800108_CTR_HMAC_ALGORITHM` | L"SP800_108_CTR_HMAC" | `KDF_HASH_ALGORITHM`, `KDF_LABEL`, `KDF_CONTEXT` |
| `BCRYPT_SP80056A_CONCAT_ALGORITHM` | L"SP800_56A_CONCAT" | `KDF_HASH_ALGORITHM`, `KDF_ALGORITHMID`, `KDF_PARTYUINFO`, `KDF_PARTYVINFO` |
| `BCRYPT_HKDF_ALGORITHM` | L"HKDF" | SetProperty နဲ့ hash+salt ကြိုသတ်၊ parameter မှာ `KDF_HKDF_INFO` |

```c
typedef struct _BCryptBuffer {
    ULONG cbBuffer;     // buffer အရွယ် (bytes)
    ULONG BufferType;   // KDF_SALT စတဲ့ အမျိုးအစား
    PVOID pvBuffer;     // တန်ဖိုး ရှိတဲ့နေရာ
} BCryptBuffer;

typedef struct _BCryptBufferDesc {
    ULONG         ulVersion;  // BCRYPTBUFFER_VERSION (0)
    ULONG         cBuffers;   // parameter အရေအတွက်
    BCryptBuffer *pBuffers;   // parameter စာရင်း
} BCryptBufferDesc;
```

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptkeyderivation/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — secret ထည့်ထားတဲ့ KDF key ရဲ့ handle။ ရတဲ့နေရာ: BCryptGenerateSymmetricKey (KDF algorithm handle ကနေ)။ သုံးပြီးရင် BCryptDestroyKey + object buffer free။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Salt` | Password ကနေ key ထုတ်တဲ့အခါ ရောထည့်တဲ့ ကျပန်း byte တွေ။ User တစ်ယောက်ချင်း မတူရဘူး၊ လျှို့ဝှက်စရာတော့ မလိုဘူး |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key ရပြီ — pcbResult က အရွယ်ကို စစ် |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer သေးနေတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter လွဲတာ (iteration ကို DWORD ပေးတာမျိုး)၊ လိုတဲ့ parameter မပါတာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    BYTE salt[16] = {0};          /* တကယ်ဆို ကျပန်းထုတ်ပြီး သိမ်းထား */
    BYTE derived[32];
    ULONG cbDone = 0;
    ULONGLONG iterations = 600000;
    const char *password = "correct horse battery staple";
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_PBKDF2_ALGORITHM, NULL, 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);

    /* secret (password) ကို key handle အဖြစ် ထည့် */
    BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
        (PUCHAR)password, (ULONG)strlen(password), 0);

    BCryptBuffer params[3] = {
        { sizeof(BCRYPT_SHA256_ALGORITHM), KDF_HASH_ALGORITHM,
          (PVOID)BCRYPT_SHA256_ALGORITHM },
        { sizeof(salt), KDF_SALT, salt },
        { sizeof(iterations), KDF_ITERATION_COUNT, &iterations },
    };
    BCryptBufferDesc desc = { BCRYPTBUFFER_VERSION, 3, params };

    st = BCryptKeyDerivation(hKey, &desc, derived, sizeof(derived),
                             &cbDone, 0);
    printf("derive st=0x%08lx len=%lu\n", st, cbDone);

    SecureZeroMemory(derived, sizeof(derived));
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
