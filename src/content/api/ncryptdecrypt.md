---
name: NCryptDecrypt
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "NCrypt private key နဲ့ encrypt လုပ်ထားတဲ့ data ကို ပြန်ဖော်ပေးတာ။ Private key က provider ထဲက မထွက်ဘဲ အထဲမှာတင် ဖော်ပေးတယ်။"
why_use: "Hybrid encryption မှာ AES key ကို ပြန်ရဖို့၊ ဒါမှမဟုတ် ကိုယ့် public key နဲ့ ပို့လာတဲ့ လျှို့ဝှက်ချက်ကို ဖတ်ဖို့။ Key က TPM/smart card ထဲမှာဆို PIN တောင်းတတ်တယ်။"
related: ["NCryptEncrypt", "NCryptCreatePersistedKey", "BCryptDecrypt"]
pitfalls:
  - "Encrypt တုန်းက padding (OAEP/PKCS1) နဲ့ hash/label အတိအကျ တူရမယ် — မတူရင် NTE_BAD_DATA / decryption error ကျတယ်။"
  - "Private key လိုတယ်။ Public key ပဲရှိတဲ့ handle နဲ့ ဖော်လို့ မရဘူး။"
  - "Output အရွယ် အရင်မေး (NULL output) — plaintext အရွယ်က ciphertext ထက် သေးတတ်ပေမဲ့ မှန်းမပေးနဲ့။"
  - "Error အမျိုးအစားကို အပြင်လူကို အသေးစိတ် မပြနဲ့ — padding oracle တိုက်ခိုက်မှု ဖြစ်နိုင်တယ်။ “ဖော်လို့မရဘူး” လို့ပဲ ပြော။"
keywords: ["ncrypt", "decrypt", "rsa decrypt", "oaep", "private key"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptDecrypt(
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
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | Private key ပါတဲ့ key handle |
| pbInput | <span class="sal sal-in">[in]</span> | PBYTE | Ciphertext |
| cbInput | <span class="sal sal-in">[in]</span> | DWORD | Ciphertext အရွယ် |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | Encrypt တုန်းကအတိုင်း — OAEP struct / PKCS1 ဆို `NULL` |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Plaintext buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | လိုတဲ့ / တကယ်ရတဲ့ အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_OAEP_FLAG` (0x4) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / `NCRYPT_SILENT_FLAG` (0x40) |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm နာမည်များ Values →](/gwapi/api/ncryptdecrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — private key ပါတဲ့ NCrypt key ရဲ့ handle။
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
| 0 ERROR_SUCCESS | Plaintext ရပြီ |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer သေးနေတယ် |
| 0x80090005 NTE_BAD_DATA | Ciphertext ပျက်နေတာ / padding မကိုက်တာ |
| 0x80090003 NTE_BAD_KEY | Private key မရှိတာ / handle မှားတာ |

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
    DWORD bits = 2048, cbCipher = 0, cbPlain = 0, cbDone = 0;
    PBYTE pbCipher = NULL, pbPlain = NULL;
    const char *msg = "secret-key-material";
    BCRYPT_OAEP_PADDING_INFO oaep = { BCRYPT_SHA256_ALGORITHM, NULL, 0 };

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                  NULL, 0, &cbCipher, NCRYPT_PAD_OAEP_FLAG);
    pbCipher = (PBYTE)malloc(cbCipher);
    NCryptEncrypt(hKey, (PBYTE)msg, (DWORD)strlen(msg), &oaep,
                  pbCipher, cbCipher, &cbDone, NCRYPT_PAD_OAEP_FLAG);

    /* ပြန်ဖော် — padding က encrypt တုန်းကအတိုင်း အတိအကျ */
    NCryptDecrypt(hKey, pbCipher, cbDone, &oaep,
                  NULL, 0, &cbPlain, NCRYPT_PAD_OAEP_FLAG);
    pbPlain = (PBYTE)malloc(cbPlain + 1);
    SECURITY_STATUS st = NCryptDecrypt(hKey, pbCipher, cbDone, &oaep,
                  pbPlain, cbPlain, &cbDone, NCRYPT_PAD_OAEP_FLAG);
    if (st == ERROR_SUCCESS) {
        pbPlain[cbDone] = 0;
        printf("plain: %s\n", pbPlain);
    }

    free(pbCipher); free(pbPlain);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
