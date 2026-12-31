---
name: CertFindCertificateInStore
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: "ဖွင့်ထားတဲ့ certificate store ထဲမှာ အမည်တူ / hash တူ certificate ကို ရှာပေးတာ။ ထပ်ခါထပ်ခါ ခေါ်ရင် ကိုက်တဲ့ certificate တွေ တစ်ခုချင်း ရတယ်။"
why_use: "နာမည်သိတဲ့ certificate (ဥပမာ ကိုယ့် signing certificate) ကို store ထဲက ထုတ်သုံးဖို့။ ရလာတဲ့ context ကနေ public key / private key ဆက်ယူလို့ရတယ်။"
related: ["CertOpenStore", "NCryptSignHash"]
pitfalls:
  - "ရလာတဲ့ PCCERT_CONTEXT ကို CertFreeCertificateContext နဲ့ ပြန်အပ်ရတယ်။ နောက်တစ်ခုဆက်ရှာရင် pPrevCertContext အဖြစ် ပေးလိုက်ရင် API က သူ့အလိုလို free လုပ်ပေးတယ် — ကိုယ်တိုင် ထပ် free မလုပ်နဲ့။"
  - "CERT_FIND_SUBJECT_STR_W က အမည်ထဲမှာ ပါတဲ့ စာသားပိုင်းနဲ့ ရှာတာ (substring) — အမည်တူတာ များရင် တစ်ခုထက်ပို ရနိုင်တယ်။ တိတိကျကျ ရှာချင်ရင် CERT_FIND_HASH (thumbprint) သုံး။"
  - "မတွေ့ရင် NULL ပြန်တယ် — အဲဒါ error မဟုတ်ဘူး၊ “မရှိဘူး” ဆိုတဲ့ အဖြေပဲ။"
  - "Private key ပါမပါ စစ်ချင်ရင် CERT_FIND_HAS_PRIVATE_KEY flag တွဲသုံးလို့ရတယ် (dwFindFlags မှာ)။"
keywords: ["cert find", "certificate ရှာ", "thumbprint", "subject name", "x509"]
last_updated: "2026-12-30"
---

## Prototype

```c
PCCERT_CONTEXT CertFindCertificateInStore(
  HCERTSTORE     hCertStore,
  DWORD          dwCertEncodingType,
  DWORD          dwFindFlags,
  DWORD          dwFindType,
  const void    *pvFindPara,
  PCCERT_CONTEXT pPrevCertContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hCertStore | <span class="sal sal-in">[in]</span> | HCERTSTORE | CertOpenStore က ရတဲ့ store handle |
| dwCertEncodingType | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `X509_ASN_ENCODING | PKCS_7_ASN_ENCODING` |
| dwFindFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0`။ လိုရင် `CERT_FIND_HAS_PRIVATE_KEY` စသည် |
| dwFindType | <span class="sal sal-in">[in]</span> | DWORD | ရှာပုံအမျိုးအစား (အောက်ဇယား) |
| pvFindPara | <span class="sal sal-in">[in]</span> | const void* | ရှာမယ့် တန်ဖိုး — အမျိုးအစားအလိုက် wide string / CRYPT_HASH_BLOB စသဖြင့် |
| pPrevCertContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCCERT_CONTEXT | ပထမအကြိမ်ဆို `NULL`၊ နောက်တစ်ခုရှာရင် အရင်ရထားတဲ့ context (API က free လုပ်ပေးတယ်) |

### dwFindType တွေ

| Constant | pvFindPara | အဓိပ္ပာယ် |
|---|---|---|
| `CERT_FIND_ANY` | NULL | ဘာဖြစ်ဖြစ် ပထမဆုံး certificate (အကုန်လှည့်ကြည့်ဖို့) |
| `CERT_FIND_SUBJECT_STR_W` | Wide string | Subject အမည်ထဲမှာ ဒီစာသား ပါတာ |
| `CERT_FIND_ISSUER_STR_W` | Wide string | Issuer (ထုတ်ပေးသူ) အမည်ထဲမှာ ပါတာ |
| `CERT_FIND_HASH` | CRYPT_HASH_BLOB* | Thumbprint (SHA-1 hash 20 bytes) အတိအကျ |
| `CERT_FIND_KEY_IDENTIFIER` | CRYPT_HASH_BLOB* | Subject key identifier အတိအကျ |
| `CERT_FIND_EXISTING` | PCCERT_CONTEXT | ဒီ certificate ရှိမရှိ စစ်တာ |

## Values

**[dwFindType Values →](/gwapi/api/certfindcertificateinstore/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hCertStore`** — certificate store ရဲ့ handle။
- **Return တန်ဖိုး** — တွေ့တဲ့ certificate ရဲ့ context pointer။ CertFreeCertificateContext နဲ့ ပြန်အပ်ရတယ် (နောက်တစ်ခုရှာရင် pPrev အဖြစ် ပေးလိုက်ရင် အလိုလို free ဖြစ်တယ်)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCERTSTORE` | Certificate store (certificate တွေ စုထားတဲ့ သိုလှောင်ခန်း) ရဲ့ handle — CertCloseStore နဲ့ ပိတ်ရတယ် |
| `PCCERT_CONTEXT` | Certificate တစ်ခုရဲ့ အချက်အလက်တွေကို ညွှန်းတဲ့ pointer။ သုံးပြီးရင် CertFreeCertificateContext နဲ့ ပြန်အပ်ရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `Certificate` | Public key + ပိုင်ရှင်နာမည် + ထုတ်ပေးသူ (CA) လက်မှတ် ပါတဲ့ ဒစ်ဂျစ်တယ် မှတ်ပုံတင်ကတ်လိုဟာ |
| `Hash` | Data ကို ပုံသေအရွယ် လက်ဗွေလို တန်ဖိုးအဖြစ် ပြောင်းထားတာ (SHA-256 ဆို 32 bytes)။ Data နည်းနည်းပြောင်းရင် hash လုံးဝပြောင်းတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |
| `CRYPT_HASH_BLOB` | Hash byte တွေနဲ့ အရွယ် ပါတဲ့ struct {DWORD cbData; BYTE *pbData;} |

## Return value

တွေ့ရင် `PCCERT_CONTEXT`၊ မတွေ့ရင် `NULL` ပြန်တယ်။

| Code | Meaning |
|---|---|
| NULL မဟုတ်တဲ့ context | Certificate တွေ့ပြီ |
| NULL | ကိုက်တာ မရှိဘူး (သို့) စာရင်းကုန်ပြီ |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    HCERTSTORE hStore = CertOpenStore(CERT_STORE_PROV_SYSTEM_W, 0, NULL,
        CERT_SYSTEM_STORE_CURRENT_USER | CERT_STORE_READONLY_FLAG, L"MY");
    if (!hStore) return 1;

    /* subject အမည်ထဲမှာ "gwapi" ပါတဲ့ certificate ရှာ */
    PCCERT_CONTEXT pCert = CertFindCertificateInStore(
        hStore,
        X509_ASN_ENCODING | PKCS_7_ASN_ENCODING,
        0,
        CERT_FIND_SUBJECT_STR_W,
        L"gwapi",
        NULL);

    if (pCert) {
        printf("found, cert size %lu bytes\n", pCert->cbCertEncoded);
        CertFreeCertificateContext(pCert);
    } else {
        printf("not found\n");
    }

    CertCloseStore(hStore, 0);
    return 0;
}
```
