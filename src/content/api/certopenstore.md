---
name: CertOpenStore
dll: crypt32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: "Certificate store (certificate တွေ စုထားတဲ့ သိုလှောင်ခန်း) ကို ဖွင့်ပေးတာ။ ကိုယ့် certificate တွေ (MY)၊ ယုံကြည်ရတဲ့ root တွေ (ROOT) စသဖြင့် ရှိတယ်။"
why_use: "Certificate ရှာဖို့၊ ထည့်ဖို့၊ ဖျက်ဖို့ အရင်ဆုံး store ဖွင့်ရတယ်။ TLS client certificate၊ code signing certificate ရှာတဲ့နေရာမှာ သုံးတယ်။"
related: ["CertFindCertificateInStore", "NCryptSignHash"]
pitfalls:
  - "lpszStoreProvider က စာသား မဟုတ်ဘူး — CERT_STORE_PROV_SYSTEM_W လို constant ကို LPCSTR အဖြစ် cast လုပ်ထားတာ။ စာသားအနေနဲ့ မပေးနဲ့။"
  - "Store နာမည်တွေ: L\"MY\" (ကိုယ့် certificate), L\"ROOT\" (ယုံကြည်ရတဲ့ root CA), L\"CA\" (ကြားခံ CA), L\"Trust\" စသဖြင့်။"
  - "CERT_SYSTEM_STORE_LOCAL_MACHINE က စက်တစ်ခုလုံးရဲ့ store — ဖတ်ဖို့ပဲ ဆိုရင် ရတတ်ပေမဲ့ ရေးဖို့ဆို admin လိုတယ်။ ပုံမှန် CERT_SYSTEM_STORE_CURRENT_USER သုံး။"
  - "သုံးပြီးရင် CertCloseStore(hStore, 0) နဲ့ ပိတ်ရတယ်။ Certificate context တွေကို အရင် free လုပ်ပြီးမှ store ပိတ်။"
  - "Link လုပ်ဖို့ crypt32.lib လိုတယ်။"
keywords: ["cert store", "certificate store ဖွင့်", "my store", "root store", "x509"]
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
| lpszStoreProvider | <span class="sal sal-in">[in]</span> | LPCSTR | Store အမျိုးအစား — `CERT_STORE_PROV_SYSTEM_W` ((LPCSTR)10) က system store၊ `CERT_STORE_PROV_MEMORY` က memory ထဲက အလွတ် store |
| dwEncodingType | <span class="sal sal-in">[in]</span> | DWORD | System store ဆို `0`။ ပုံမှန် `X509_ASN_ENCODING | PKCS_7_ASN_ENCODING` |
| hCryptProv | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HCRYPTPROV | ပုံမှန် `NULL` (default provider) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CERT_SYSTEM_STORE_CURRENT_USER` (1<<16) / `CERT_SYSTEM_STORE_LOCAL_MACHINE` (2<<16)၊ လိုရင် `CERT_STORE_OPEN_EXISTING_FLAG` / `CERT_STORE_READONLY_FLAG` တွဲထည့် |
| pvPara | <span class="sal sal-in">[in]</span> | const void* | System store ဆို store နာမည် wide string — L"MY" စသဖြင့် |

### Store နာမည်နဲ့ flag တွေ

| Value | Meaning |
|---|---|
| L"MY" | ကိုယ့် personal certificate တွေ (private key တွဲပါတတ်တယ်) |
| L"ROOT" | ယုံကြည်ရတဲ့ root CA certificate တွေ |
| L"CA" | ကြားခံ (intermediate) CA certificate တွေ |
| `CERT_SYSTEM_STORE_CURRENT_USER` | 0x00010000 — လက်ရှိ user ရဲ့ store |
| `CERT_SYSTEM_STORE_LOCAL_MACHINE` | 0x00020000 — စက်တစ်ခုလုံးရဲ့ store |
| `CERT_STORE_READONLY_FLAG` | 0x00008000 — ဖတ်ဖို့ပဲ ဖွင့် |
| `CERT_STORE_OPEN_EXISTING_FLAG` | 0x00004000 — ရှိပြီးသား store ပဲ ဖွင့်၊ မရှိရင် error |

## Values

**[dwFlags, lpszStoreProvider Values →](/gwapi/api/certopenstore/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **Return တန်ဖိုး** — certificate store ရဲ့ handle (HCERTSTORE)။ ကျရင် NULL။ CertCloseStore နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCERTSTORE` | Certificate store (certificate တွေ စုထားတဲ့ သိုလှောင်ခန်း) ရဲ့ handle — CertCloseStore နဲ့ ပိတ်ရတယ် |
| `LPCSTR` | ANSI စာသား (တစ်လုံး 1 byte) ရဲ့ လိပ်စာ။ CertOpenStore မှာ provider ကို နံပါတ်တန်ဖိုးအနေနဲ့ cast လုပ်ပေးရတတ်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `Certificate` | Public key + ပိုင်ရှင်နာမည် + ထုတ်ပေးသူ (CA) လက်မှတ် ပါတဲ့ ဒစ်ဂျစ်တယ် မှတ်ပုံတင်ကတ်လိုဟာ |
| `Provider` | Crypto အလုပ်ကို တကယ်လုပ်ပေးတဲ့ အစိတ်အပိုင်း။ BCrypt မှာ algorithm provider၊ NCrypt မှာ key storage provider (KSP) |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |
| `HCRYPTPROV` | အဟောင်း CryptoAPI provider handle — ဒီ API မှာ ပုံမှန် NULL ပေးတယ် |

## Return value

အောင်မြင်ရင် `HCERTSTORE` handle၊ ကျရင် `NULL` ပြန်တယ် (`GetLastError()` နဲ့ စစ်)။

| Code | Meaning |
|---|---|
| NULL မဟုတ်တဲ့ handle | Store ဖွင့်ပြီးပြီ |
| NULL + ERROR_FILE_NOT_FOUND | Store နာမည် မရှိတာ (OPEN_EXISTING flag နဲ့ဆို) |
| NULL + ERROR_ACCESS_DENIED | Local machine store ကို အခွင့်မရှိဘဲ ရေးဖို့ ဖွင့်တာ |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "crypt32.lib")

int main(void) {
    /* လက်ရှိ user ရဲ့ MY (personal) store ကို ဖွင့် */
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

    /* ဒီနေရာမှာ CertFindCertificateInStore စသည် သုံး */
    CertCloseStore(hStore, 0);
    return 0;
}
```
