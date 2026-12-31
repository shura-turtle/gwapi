---
name: CertOpenStore
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: "Opens a certificate store (a storage place collecting certificates). There are your own certificates (MY), trusted roots (ROOT), and so on."
why_use: "You must open the store first to find, add, or delete certificates. Used when looking up a TLS client certificate or a code signing certificate."
related: ["CertFindCertificateInStore", "NCryptSignHash"]
pitfalls:
  - "lpszStoreProvider is not a string — it is a constant like CERT_STORE_PROV_SYSTEM_W cast to LPCSTR. Don't pass it as a string."
  - "Store names: L\"MY\" (your certificates), L\"ROOT\" (trusted root CAs), L\"CA\" (intermediate CAs), L\"Trust\", etc."
  - "CERT_SYSTEM_STORE_LOCAL_MACHINE is the whole machine's store — reading usually works, but writing needs admin. Normally use CERT_SYSTEM_STORE_CURRENT_USER."
  - "Close it with CertCloseStore(hStore, 0) when done. Free the certificate contexts first, then close the store."
  - "Linking requires crypt32.lib."
keywords: ["cert store", "open certificate store", "my store", "root store", "x509"]
last_updated: "2026-12-30"
---

## Prototype

```c
HCERTSTORE CertOpenStore(
  LPCSTR     lpszStoreProvider,
  DWORD      dwEncodingType,
  HCRYPTPROV hCryptProv,
  DWORD      dwFlags,
  const void *pvPara
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszStoreProvider | <span class="sal sal-in">[in]</span> | LPCSTR | Store type — `CERT_STORE_PROV_SYSTEM_W` ((LPCSTR)10) is the system store, `CERT_STORE_PROV_MEMORY` is an empty in-memory store |
| dwEncodingType | <span class="sal sal-in">[in]</span> | DWORD | `0` for a system store. Normally `X509_ASN_ENCODING \| PKCS_7_ASN_ENCODING` |
| hCryptProv | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HCRYPTPROV | Normally `NULL` (default provider) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CERT_SYSTEM_STORE_CURRENT_USER` (1<<16) / `CERT_SYSTEM_STORE_LOCAL_MACHINE` (2<<16); add `CERT_STORE_OPEN_EXISTING_FLAG` / `CERT_STORE_READONLY_FLAG` if needed |
| pvPara | <span class="sal sal-in">[in]</span> | const void* | For a system store, the store name as a wide string — e.g. L"MY" |

### Store names and flags

| Value | Meaning |
|---|---|
| L"MY" | Your personal certificates (often with private keys attached) |
| L"ROOT" | Trusted root CA certificates |
| L"CA" | Intermediate CA certificates |
| `CERT_SYSTEM_STORE_CURRENT_USER` | 0x00010000 — current user's store |
| `CERT_SYSTEM_STORE_LOCAL_MACHINE` | 0x00020000 — whole machine's store |
| `CERT_STORE_READONLY_FLAG` | 0x00008000 — open read-only |
| `CERT_STORE_OPEN_EXISTING_FLAG` | 0x00004000 — open only an existing store; error if absent |

## Values

**[dwFlags, lpszStoreProvider Values →](/gwapi/en/api/certopenstore/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **Return value** — handle of the certificate store (HCERTSTORE). NULL on failure. Close it with CertCloseStore.
- **Types cannot be mixed** — passing a BCrypt key handle where NCrypt is expected gives an error. Even if the numbers match, different types don't work.
- Close it after use with the matching API (BCryptDestroyKey for a BCrypt key, NCryptFreeObject for NCrypt, CertCloseStore for a cert store). Don't close it with CloseHandle. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `HCERTSTORE` | Handle of a certificate store (a storage place collecting certificates) — close it with CertCloseStore |
| `LPCSTR` | Address of an ANSI string (1 byte per character). In CertOpenStore the provider is often cast from a numeric value |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes and flags |
| `Certificate` | Like a digital ID card containing a public key + owner name + issuer (CA) signature |
| `Provider` | The component that actually does the crypto work. Algorithm provider in BCrypt, key storage provider (KSP) in NCrypt |
| `NULL` | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |
| `HCRYPTPROV` | Old CryptoAPI provider handle — normally pass NULL to this API |

## Return value

Returns an `HCERTSTORE` handle on success, `NULL` on failure (check with `GetLastError()`).

| Code | Meaning |
|---|---|
| Non-NULL handle | Store opened |
| NULL + ERROR_FILE_NOT_FOUND | Store name doesn't exist (with the OPEN_EXISTING flag) |
| NULL + ERROR_ACCESS_DENIED | Opening the local machine store for writing without permission |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    /* open the current user's MY (personal) store */
    HCERTSTORE hStore = CertOpenStore(
        CERT_STORE_PROV_SYSTEM_W,
        0,
        NULL,
        CERT_SYSTEM_STORE_CURRENT_USER | CERT_STORE_READONLY_FLAG,
        L"MY");
    if (!hStore) {
        printf("open fail %lu\n", GetLastError());
        return 1;
    }
    printf("MY store open\n");

    /* use CertFindCertificateInStore etc. here */
    CertCloseStore(hStore, 0);
    return 0;
}
```
