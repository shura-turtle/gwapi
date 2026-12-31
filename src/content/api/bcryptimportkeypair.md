---
name: BCryptImportKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Blob (byte အစု) အဖြစ် သိမ်းထားတဲ့ / သူများပေးတဲ့ public (သို့) private key ကို ပြန်ဖတ်ပြီး key handle အဖြစ် ပြောင်းပေးတာ။"
why_use: "BCryptExportKey နဲ့ ထုတ်သိမ်းထားတဲ့ key ကို နောက်တစ်ခါ ပြန်သုံးဖို့၊ ဒါမှမဟုတ် သူများရဲ့ public key ကို verify/encrypt အတွက် ထည့်ဖို့။"
related: ["BCryptExportKey", "BCryptGenerateKeyPair", "BCryptVerifySignature"]
pitfalls:
  - "pszBlobType က blob ပုံစံနဲ့ အတိအကျ ကိုက်ရမယ်။ RSA public blob ကို ECCPRIVATEBLOB လို့ ပြောရင် error ကျတယ်။"
  - "Algorithm handle က blob ရဲ့ algorithm နဲ့ ကိုက်ရမယ် — RSA blob ဆို RSA algorithm ဖွင့်ထား။"
  - "Private blob က plaintext ပဲ — ဖိုင်ထဲမှာ ဒီအတိုင်းသိမ်းထားရင် ဖိုင်ရသူက key ရသွားမယ်။ Encrypt လုပ်ပြီး သိမ်း၊ ဒါမှမဟုတ် NCrypt persisted key သုံး။"
  - "Import ပြီးသား key က finalize လုပ်ပြီးသား ဖြစ်တယ် — BCryptFinalizeKeyPair ထပ်ခေါ်စရာ မလိုဘူး။ (Generate လုပ်တဲ့ key နဲ့ မတူဘူး။)"
  - "hImportKey က ပုံမှန် NULL။ Blob ကို တခြား key နဲ့ wrap (encrypt) လုပ်ထားမှ အဲဒီ key ပေးရတာ။"
keywords: ["bcrypt", "import key", "key blob ဖတ်", "public key import", "rsapublicblob"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptImportKeyPair(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE  hImportKey,
  LPCWSTR            pszBlobType,
  BCRYPT_KEY_HANDLE *phKey,
  PUCHAR             pbInput,
  ULONG              cbInput,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Blob ရဲ့ algorithm နဲ့ ကိုက်တဲ့ algorithm handle |
| hImportKey | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | BCRYPT_KEY_HANDLE | Blob ကို wrap လုပ်ထားတဲ့ key — ပုံမှန် `NULL` |
| pszBlobType | <span class="sal sal-in">[in]</span> | LPCWSTR | Blob ပုံစံ နာမည် (အောက်ဇယား) |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | ရလာမယ့် key handle (OUT) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Blob byte တွေ |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Blob အရွယ် (bytes) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

### Blob type တွေ (pszBlobType)

| Constant | တန်ဖိုး | ဘာပါလဲ |
|---|---|---|
| `BCRYPT_RSAPUBLIC_BLOB` | L"RSAPUBLICBLOB" | RSA public key (BCRYPT_RSAKEY_BLOB + exponent + modulus) |
| `BCRYPT_RSAPRIVATE_BLOB` | L"RSAPRIVATEBLOB" | RSA public+private (prime နှစ်လုံးအပါ) |
| `BCRYPT_RSAFULLPRIVATE_BLOB` | L"RSAFULLPRIVATEBLOB" | RSA private အပြည့်အစုံ (CRT တန်ဖိုးတွေအပါ) |
| `BCRYPT_ECCPUBLIC_BLOB` | L"ECCPUBLICBLOB" | ECC public key (BCRYPT_ECCKEY_BLOB + X + Y) |
| `BCRYPT_ECCPRIVATE_BLOB` | L"ECCPRIVATEBLOB" | ECC private key (X + Y + private) |
| `BCRYPT_PUBLIC_KEY_BLOB` | L"PUBLICBLOB" | ယေဘုယျ public key |
| `BCRYPT_PRIVATE_KEY_BLOB` | L"PRIVATEBLOB" | ယေဘုယျ private key |

## Values

**[pszBlobType Values →](/gwapi/api/bcryptimportkeypair/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — algorithm ရဲ့ handle။
- **`phKey`** — import လုပ်ပြီးသား key ရဲ့ handle (OUT)။ BCryptDestroyKey နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/RSA/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Blob` | Key ကို ဖိုင်/memory ထဲ သိမ်းဖို့ byte အစုအဝေးအဖြစ် ထုပ်ထားတဲ့ပုံစံ (BLOB = Binary Large Object) |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key handle ရပြီ၊ တန်းသုံးလို့ရတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Blob type/algorithm မကိုက်တာ၊ blob ပျက်နေတာ |
| 0xC00000BB STATUS_NOT_SUPPORTED | အဲဒီ blob type ကို provider က မထောက်ပံ့တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL, hImported = NULL;
    ULONG cbBlob = 0, cbDone = 0;
    PUCHAR pbBlob = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* public key ကို blob ထုတ် (တကယ်ဆို ဒီ blob ကို ဖိုင်/ကွန်ရက်ကနေ ရမယ်) */
    BCryptExportKey(hKey, NULL, BCRYPT_RSAPUBLIC_BLOB, NULL, 0, &cbBlob, 0);
    pbBlob = (PUCHAR)malloc(cbBlob);
    BCryptExportKey(hKey, NULL, BCRYPT_RSAPUBLIC_BLOB,
                    pbBlob, cbBlob, &cbDone, 0);

    /* blob ကနေ key handle ပြန်ဆောက် */
    st = BCryptImportKeyPair(hAlg, NULL, BCRYPT_RSAPUBLIC_BLOB,
                             &hImported, pbBlob, cbDone, 0);
    printf("import st=0x%08lx\n", st);

    free(pbBlob);
    BCryptDestroyKey(hImported);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
