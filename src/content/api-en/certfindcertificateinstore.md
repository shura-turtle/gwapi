---
name: CertFindCertificateInStore
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: "Finds a certificate with a matching name / hash in an opened certificate store. Called repeatedly, it returns matching certificates one by one."
why_use: "To pull a certificate you know by name (e.g. your signing certificate) out of the store. From the resulting context you can go on to get the public key / private key."
related: ["CertOpenStore", "NCryptSignHash"]
pitfalls:
  - "Return the resulting PCCERT_CONTEXT with CertFreeCertificateContext. When searching for the next one, passing it as pPrevCertContext makes the API free it automatically — don't free it again yourself."
  - "CERT_FIND_SUBJECT_STR_W searches by a substring contained in the name — if many names match, you may get more than one. For an exact search, use CERT_FIND_HASH (thumbprint)."
  - "If not found it returns NULL — that is not an error, just the answer 'not present'."
  - "To check whether it has a private key, combine the CERT_FIND_HAS_PRIVATE_KEY flag (in dwFindFlags)."
keywords: ["cert find", "find certificate", "thumbprint", "subject name", "x509"]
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
| hCertStore | <span class="sal sal-in">[in]</span> | HCERTSTORE | Store handle from CertOpenStore |
| dwCertEncodingType | <span class="sal sal-in">[in]</span> | DWORD | Normally `X509_ASN_ENCODING \| PKCS_7_ASN_ENCODING` |
| dwFindFlags | <span class="sal sal-in">[in]</span> | DWORD | Normally `0`. `CERT_FIND_HAS_PRIVATE_KEY` etc. if needed |
| dwFindType | <span class="sal sal-in">[in]</span> | DWORD | Search type (table below) |
| pvFindPara | <span class="sal sal-in">[in]</span> | const void* | Value to search for — wide string / CRYPT_HASH_BLOB etc. depending on type |
| pPrevCertContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCCERT_CONTEXT | `NULL` the first time; when searching for the next, the previously obtained context (the API frees it) |

### dwFindType values

| Constant | pvFindPara | Meaning |
|---|---|---|
| `CERT_FIND_ANY` | NULL | The first certificate, whatever it is (for enumerating all) |
| `CERT_FIND_SUBJECT_STR_W` | Wide string | Subject name contains this text |
| `CERT_FIND_ISSUER_STR_W` | Wide string | Issuer name contains this text |
| `CERT_FIND_HASH` | CRYPT_HASH_BLOB* | Exact thumbprint (SHA-1 hash, 20 bytes) |
| `CERT_FIND_KEY_IDENTIFIER` | CRYPT_HASH_BLOB* | Exact subject key identifier |
| `CERT_FIND_EXISTING` | PCCERT_CONTEXT | Check whether this certificate exists |

## Values

**[dwFindType Values →](/gwapi/en/api/certfindcertificateinstore/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hCertStore`** — handle of the certificate store.
- **Return value** — context pointer of the found certificate. Return it with CertFreeCertificateContext (when searching for the next, passing it as pPrev frees it automatically).
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `HCERTSTORE` | Handle of a certificate store (a storage place collecting certificates) — close it with CertCloseStore |
| `PCCERT_CONTEXT` | Pointer to one certificate's information. Return it with CertFreeCertificateContext after use |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `Certificate` | Like a digital ID card containing a public key + owner name + issuer (CA) signature |
| `Hash` | Data converted to a fixed-size fingerprint-like value (32 bytes for SHA-256). A small change in the data completely changes the hash |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |
| `CRYPT_HASH_BLOB` | Struct containing hash bytes and size {DWORD cbData; BYTE *pbData;} |

## Return value

Returns a `PCCERT_CONTEXT` if found, `NULL` if not.

| Code | Meaning |
|---|---|
| Non-NULL context | Certificate found |
| NULL | No match (or the list is exhausted) |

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

    /* find a certificate whose subject name contains "gwapi" */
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
