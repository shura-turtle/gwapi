---
name: NCryptEncrypt
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "NCrypt key (သိမ်းထားတဲ့ key) နဲ့ data ကို encrypt လုပ်ပေးတာ။ ပုံမှန်အားဖြင့် RSA public key နဲ့ key အသေးလေးကို encrypt လုပ်တဲ့နေရာမှာ သုံးတယ်။"
why_use: "Data အကြီးကြီးကို RSA နဲ့ တိုက်ရိုက် encrypt မလုပ်ဘူး — AES key အသေးကို RSA public key နဲ့ encrypt လုပ်ပြီး ပို့တဲ့ hybrid ပုံစံမှာ သုံးတယ်။ Private key ရှိသူကပဲ NCryptDecrypt နဲ့ ပြန်ဖော်နိုင်တယ်။"
related: ["NCryptDecrypt", "NCryptCreatePersistedKey", "BCryptEncrypt"]
pitfalls:
  - "RSA နဲ့ encrypt လုပ်နိုင်တဲ့ data အရွယ်က key အရွယ်ထက် သေးရတယ် — 2048-bit key + OAEP-SHA256 ဆို 190 bytes လောက်ပဲ။ Data ကြီးရင် AES + RSA hybrid သုံး။"
  - "Padding ရွေးရတယ် — အသစ် code ဆို OAEP (`NCRYPT_PAD_OAEP_FLAG`)၊ PKCS#1 v1.5 (`NCRYPT_PAD_PKCS1_FLAG`) က အဟောင်း။ OAEP ဆို pPaddingInfo က BCRYPT_OAEP_PADDING_INFO {pszAlgId, pbLabel, cbLabel}။"
  - "Output အရွယ် အရင်မေး — pbOutput = NULL နဲ့ ခေါ်ပြီး pcbResult က အရွယ်ယူ (two-call)။"
  - "Public key ပဲ လိုတယ် — encrypt လုပ်ဖို့ private key မလိုဘူး။"
keywords: ["ncrypt", "encrypt", "rsa encrypt", "oaep", "public key encrypt"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptEncrypt(
  NCRYPT_KEY_HANDLE hKey,
  PBYTE             pbInput,
  DWORD             cbInput,
  VOID             *pPaddingInfo,
  PBYTE             pbOutput,
  DWORD             cbOutput,
  DWORD            *pcbResult,
  DWORD             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | Key handle (public key ပါရင် ရပြီ) |
| pbInput | <span class="sal sal-in">[in]</span> | PBYTE | Encrypt လုပ်မယ့် data |
| cbInput | <span class="sal sal-in">[in]</span> | DWORD | Data အရွယ် (bytes) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | OAEP ဆို `BCRYPT_OAEP_PADDING_INFO`၊ PKCS1 ဆို `NULL` |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Ciphertext buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | လိုတဲ့ / တကယ်ရတဲ့ အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_OAEP_FLAG` (0x4) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / `NCRYPT_SILENT_FLAG` (0x40) |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm နာမည်များ Values →](/gwapi/api/ncryptencrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — NCrypt key ရဲ့ handle။ ရတဲ့နေရာ: NCryptCreatePersistedKey / NCryptOpenKey / NCryptImportKey။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NCRYPT_KEY_HANDLE` | NCrypt key ရဲ့ handle — provider ထဲမှာ သိမ်းထားတဲ့ (သို့) ခဏသုံး key ကို ညွှန်းတယ်။ NCryptFreeObject နဲ့ ပိတ်ရတယ် |
| `PBYTE` | Byte buffer ရဲ့ လိပ်စာ (BYTE*) — NCrypt က PUCHAR အစား ဒါသုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `VOID*` | ဘယ် struct အမျိုးအစားဖြစ်ဖြစ် လက်ခံတဲ့ ယေဘုယျ လိပ်စာ — algorithm အလိုက် struct မတူလို့ ဒီလိုပေးထားတာ |
| `SECURITY_STATUS` | NCrypt ပြန်ပေးတဲ့ အခြေအနေကုဒ် (LONG)။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် (0x8009xxxx) ပြန်တယ် |
| `Padding` | Block ပြည့်အောင် / ပုံစံမှန်အောင် ဖြည့်ထည့်တဲ့ byte တွေ။ RSA sign/encrypt မှာရော AES-CBC မှာပါ သုံးတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`SECURITY_STATUS` ပြန်တယ်။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် ပြန်တယ် — `GetLastError()` မဟုတ်ဘူး၊ return တန်ဖိုးကိုပဲ စစ်။

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Ciphertext ရပြီ |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0x80090003 NTE_BAD_KEY | Key handle မှားတာ / ဒီ key နဲ့ encrypt မရတာ |
| 0x80090027 NTE_INVALID_PARAMETER | Data ကြီးလွန်းတာ၊ padding မကိုက်တာ |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    DWORD bits = 2048, cbOut = 0, cbDone = 0;
    PBYTE pbOut = NULL;
    const char *msg = "secret-key-material";   /* အသေးပဲ encrypt လုပ်လို့ရ */
    BCRYPT_OAEP_PADDING_INFO oaep = { BCRYPT_SHA256_ALGORITHM, NULL, 0 };
    SECURITY_STATUS st;

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    /* နာမည် NULL = ခဏသုံး key (မသိမ်းဘူး) */
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    st = NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                       NULL, 0, &cbOut, NCRYPT_PAD_OAEP_FLAG);
    if (st != ERROR_SUCCESS) return 1;
    pbOut = (PBYTE)malloc(cbOut);
    st = NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                       pbOut, cbOut, &cbDone, NCRYPT_PAD_OAEP_FLAG);
    printf("cipher %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbOut);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
