---
name: BCryptExportKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Key handle ကို blob (byte အစု) အဖြစ် ထုတ်ပေးတာ — ဖိုင်ထဲသိမ်းဖို့၊ သူများကို public key ပို့ဖို့ သုံးတယ်။"
why_use: "Public key ကို မျှဝေဖို့နဲ့ private key ကို နောက်တစ်ခါ ပြန်သုံးဖို့ သိမ်းဖို့။ ပြန်ဖတ်တဲ့အခါ BCryptImportKeyPair သုံးရတယ်။"
related: ["BCryptImportKeyPair", "BCryptGenerateKeyPair", "CryptBinaryToStringW"]
pitfalls:
  - "**Private blob က plaintext ပဲ** — encrypt မလုပ်ဘဲ သိမ်းရင် ဖိုင်ဖတ်နိုင်သူက key ကို ရသွားမယ်။ Public blob ကတော့ မျှဝေလို့ ရတယ်။"
  - "Output အရွယ် အရင်မေး (NULL output နဲ့ တစ်ခါခေါ်)၊ ပြီးမှ buffer ပေးပြီး ထပ်ခေါ် — two-call ပုံစံ။"
  - "Symmetric key (AES) အတွက် BCRYPT_KEY_DATA_BLOB (L\"KeyDataBlob\") က raw key byte တွေ ထုတ်ပေးတယ်။ BCRYPT_OPAQUE_KEY_BLOB က ဒီ machine/provider မှာပဲ ပြန်သုံးလို့ရတဲ့ ပုံစံ။"
  - "hExportKey က ပုံမှန် NULL။ Blob ကို wrap လုပ်ချင်မှ တခြား key ပေးရတာ။"
keywords: ["bcrypt", "export key", "key blob ထုတ်", "public key မျှဝေ", "rsapublicblob"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptExportKey(
  BCRYPT_KEY_HANDLE hKey,
  BCRYPT_KEY_HANDLE hExportKey,
  LPCWSTR           pszBlobType,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | ထုတ်မယ့် key ရဲ့ handle (finalize ပြီးသား) |
| hExportKey | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | BCRYPT_KEY_HANDLE | Blob ကို wrap လုပ်မယ့် key — ပုံမှန် `NULL` |
| pszBlobType | <span class="sal sal-in">[in]</span> | LPCWSTR | လိုချင်တဲ့ blob ပုံစံ (BCryptImportKeyPair page က ဇယားနဲ့ အတူတူ) |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Blob ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | လိုတဲ့ / တကယ်ရတဲ့ blob အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

### အသုံးများတဲ့ blob type တွေ

| Constant | တန်ဖိုး | ဘယ်အခါ |
|---|---|---|
| `BCRYPT_RSAPUBLIC_BLOB` | L"RSAPUBLICBLOB" | RSA public key မျှဝေဖို့ |
| `BCRYPT_RSAFULLPRIVATE_BLOB` | L"RSAFULLPRIVATEBLOB" | RSA private အပြည့်အစုံ သိမ်းဖို့ (**plaintext သတိ**) |
| `BCRYPT_ECCPUBLIC_BLOB` | L"ECCPUBLICBLOB" | ECC public key |
| `BCRYPT_ECCPRIVATE_BLOB` | L"ECCPRIVATEBLOB" | ECC private key (**plaintext သတိ**) |
| `BCRYPT_KEY_DATA_BLOB` | L"KeyDataBlob" | Symmetric key ရဲ့ raw byte တွေ |
| `BCRYPT_OPAQUE_KEY_BLOB` | L"OpaqueKeyBlob" | ဒီ provider မှာပဲ ပြန်သုံးလို့ရတဲ့ ပုံစံ |

## Values

**[pszBlobType Values →](/gwapi/api/bcryptexportkey/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — ထုတ်မယ့် key ရဲ့ handle။ Export လုပ်ပြီးလည်း handle က ဆက်သုံးလို့ရတယ်၊ ပိတ်စရာ မလိုသေးဘူး။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Blob` | Key ကို ဖိုင်/memory ထဲ သိမ်းဖို့ byte အစုအဝေးအဖြစ် ထုပ်ထားတဲ့ပုံစံ (BLOB = Binary Large Object) |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Blob ရပြီ |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Blob type က key အမျိုးအစားနဲ့ မကိုက်တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    ULONG cbBlob = 0, cbDone = 0;
    PUCHAR pbBlob = NULL;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_ECDSA_P256_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 256, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* 1) blob အရွယ်မေး */
    BCryptExportKey(hKey, NULL, BCRYPT_ECCPUBLIC_BLOB, NULL, 0, &cbBlob, 0);
    pbBlob = (PUCHAR)malloc(cbBlob);

    /* 2) တကယ်ထုတ် — ဒီ blob ကို ဖိုင်သိမ်း / သူများပို့ လို့ရတယ် */
    NTSTATUS st = BCryptExportKey(hKey, NULL, BCRYPT_ECCPUBLIC_BLOB,
                                  pbBlob, cbBlob, &cbDone, 0);
    printf("public blob %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbBlob);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
