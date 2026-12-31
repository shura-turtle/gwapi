---
name: BCryptGenerateKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "RSA / ECDSA လို asymmetric key အတွဲ (public + private) အသစ် ဆောက်ဖို့ စတင်တဲ့ API။ ဒါက အခွံပဲ ဆောက်ပေးတာ — BCryptFinalizeKeyPair ခေါ်ပြီးမှ တကယ် key ဖြစ်လာတယ်။"
why_use: "ကိုယ်ပိုင် လက်မှတ်ထိုးဖို့ (sign)၊ သူများ encrypt လုပ်ထားတာ ဖော်ဖို့ (decrypt) အတွက် key အတွဲ လိုတဲ့အခါ။ Symmetric key (AES) အတွက်တော့ BCryptGenerateSymmetricKey သုံးရတယ်။"
related: ["BCryptFinalizeKeyPair", "BCryptOpenAlgorithmProvider", "BCryptSignHash", "BCryptExportKey", "BCryptDestroyKey"]
pitfalls:
  - "ဒါခေါ်ရုံနဲ့ key မရသေးဘူး — BCryptFinalizeKeyPair မခေါ်မချင်း sign/encrypt/export လုပ်လို့ မရဘူး။"
  - "dwLength က bit နဲ့ပေးရတာ၊ byte မဟုတ်ဘူး။ RSA ဆို 2048 အနည်းဆုံး သုံးသင့်တယ် (1024 က အခုခေတ်မှာ မလုံခြုံတော့ဘူး)။ ECDSA ဆို curve အလိုက် 256/384/521။"
  - "Property ပြောင်းချင်ရင် (ဥပမာ ECC curve နာမည်) finalize မလုပ်ခင် BCryptSetProperty နဲ့ သတ်မှတ်ရတယ်။ Finalize ပြီးရင် ပြောင်းလို့ မရတော့ဘူး။"
  - "Key က memory ထဲမှာပဲ ရှိတယ်၊ program ပိတ်ရင် ပျောက်တယ်။ သိမ်းချင်ရင် BCryptExportKey နဲ့ blob ထုတ်သိမ်း၊ ဒါမှမဟုတ် NCryptCreatePersistedKey သုံး။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(st) နဲ့ စစ်။"
keywords: ["bcrypt", "rsa key pair", "ecdsa", "key အတွဲ ဆောက်", "public key", "private key", "asymmetric"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenerateKeyPair(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE *phKey,
  ULONG              dwLength,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Algorithm handle — RSA ဆို `BCRYPT_RSA_ALGORITHM` (L"RSA")၊ ECDSA ဆို `BCRYPT_ECDSA_P256_ALGORITHM` (L"ECDSA_P256") စသဖြင့် ဖွင့်ထားတာ |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | ရလာမယ့် key handle ကို ဒီမှာ ထည့်ပေးတယ် (OUT) |
| dwLength | <span class="sal sal-in">[in]</span> | ULONG | Key အရွယ် **bit** နဲ့ — RSA 2048/3072/4096၊ ECDSA P-256 ဆို 256 |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

### Algorithm ID တွေ (BCryptOpenAlgorithmProvider မှာ ပေးရတာ)

| Constant | တန်ဖိုး | အသုံးအဆောင် |
|---|---|---|
| `BCRYPT_RSA_ALGORITHM` | L"RSA" | RSA sign + encrypt (အသုံးအများဆုံး) |
| `BCRYPT_ECDSA_P256_ALGORITHM` | L"ECDSA_P256" | ECDSA လက်မှတ်၊ curve P-256 (256-bit) |
| `BCRYPT_ECDSA_P384_ALGORITHM` | L"ECDSA_P384" | ECDSA P-384 |
| `BCRYPT_ECDSA_P521_ALGORITHM` | L"ECDSA_P521" | ECDSA P-521 |
| `BCRYPT_ECDH_P256_ALGORITHM` | L"ECDH_P256" | ECDH key အလဲအလှယ် (secret agreement) |
| `BCRYPT_DSA_ALGORITHM` | L"DSA" | DSA လက်မှတ် (အဟောင်း၊ အသစ်မသုံးသင့်) |
| `BCRYPT_DH_ALGORITHM` | L"DH" | Diffie-Hellman key အလဲအလှယ် |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptgeneratekeypair/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။
- **`phKey`** — key အတွဲရဲ့ handle (OUT)။ Finalize ပြီးမှ သုံးလို့ရတယ်၊ BCryptDestroyKey နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/RSA/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Hash` | Data ကို ပုံသေအရွယ် လက်ဗွေလို တန်ဖိုးအဖြစ် ပြောင်းထားတာ (SHA-256 ဆို 32 bytes)။ Data နည်းနည်းပြောင်းရင် hash လုံးဝပြောင်းတယ် |
| `Signature` | Private key နဲ့ hash ကို လက်မှတ်ထိုးထားတဲ့ တန်ဖိုး — public key နဲ့ စစ်လို့ရတယ်၊ အတုလုပ်လို့ မရဘူး |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် (finalize တော့ လုပ်ရဦးမယ်) |
| 0xC000000D STATUS_INVALID_PARAMETER | dwLength က algorithm လက်ခံတဲ့ အရွယ်မဟုတ်တာ၊ handle မှားတာ |
| 0xC00000BB STATUS_NOT_SUPPORTED | အဲဒီ algorithm က key pair မဆောက်နိုင်တာ (ဥပမာ AES ကို ပေးမိတာ) |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* RSA 2048-bit key အတွဲ ဆောက်ဖို့ စတင် */
    st = BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("gen fail 0x%08lx\n", st); return 1; }

    /* ဒီအဆင့်မှ တကယ် key ဖြစ်လာတယ် */
    st = BCryptFinalizeKeyPair(hKey, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("finalize fail\n"); return 1; }
    printf("RSA-2048 key pair ready\n");

    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
