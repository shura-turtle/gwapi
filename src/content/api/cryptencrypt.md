---
name: CryptEncrypt
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  အဟောင်း CryptoAPI နဲ့ data ကို encrypt လုပ်တာ။ Buffer ထဲမှာပဲ
  နေရာတင် (in-place) ပြောင်းပစ်တယ် — plaintext နေရာမှာ
  ciphertext ဖြစ်သွားတယ်။ **Deprecated** — code အသစ်ဆို BCryptEncrypt သုံးပါ။
why_use: >-
  အဟောင်း CAPI code ထိန်းသိမ်းတဲ့အခါ။ အသစ်ဆို BCrypt လမ်းက
  mode/IV/padding ကို ပိုရှင်းရှင်း ထိန်းလို့ရတယ်။
related: [CryptDecrypt, CryptAcquireContextW, BCryptEncrypt]
pitfalls:
  - "Deprecated API — code အသစ်မှာ BCryptEncrypt သုံးပါ။"
  - "In-place လုပ်တာ — buffer က padding အတွက်ပါ နေရာပို ရှိရမယ်။ အရွယ်သိချင်ရင် pbData = NULL နဲ့ အရင်ခေါ်ပြီး pdwDataLen က လိုတဲ့အရွယ် ယူပါ။"
  - "နောက်ဆုံးအပိုင်းဆို Final = TRUE ထည့်ရတယ် — အဲဒါမှ padding ထည့်ပေးတာ။ အပိုင်းလိုက် လုပ်ရင် ကြားအပိုင်းတွေမှာ FALSE။"
  - "Mode/IV က key ပေါ်မှာ CryptSetKeyParam (KP_MODE / KP_IV) နဲ့ ကြိုသတ်မှတ်ထားရတယ်။"
keywords: [cryptoapi, deprecated, encrypt, စာဝှက်, in-place, အဟောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptEncrypt(
  HCRYPTKEY  hKey,
  HCRYPTHASH hHash,
  BOOL       Final,
  DWORD      dwFlags,
  BYTE      *pbData,
  DWORD     *pdwDataLen,
  DWORD      dwBufLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | HCRYPTKEY | CryptGenKey / CryptImportKey က ရတဲ့ key ရဲ့ handle |
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | တစ်ပြိုင်တည်း hash လုပ်ချင်မှ ထည့်၊ ပုံမှန် `0` |
| Final | <span class="sal sal-in">[in]</span> | BOOL | နောက်ဆုံးအပိုင်းဆို `TRUE` (padding ထည့်မယ်) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |
| pbData | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | BYTE* | Plaintext ရှိတဲ့ buffer — ဒီနေရာမှာပဲ ciphertext ဖြစ်သွားတယ်။ အရွယ်မေးချင်ရင် `NULL` |
| pdwDataLen | <span class="sal sal-inout">[in, out]</span> | DWORD* | ဝင်မှာ plaintext အရွယ်၊ ထွက်မှာ ciphertext အရွယ် (IN/OUT) |
| dwBufLen | <span class="sal sal-in">[in]</span> | DWORD | Buffer စုစုပေါင်း အရွယ် (padding နေရာအပါအဝင်) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/api/cryptencrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — registry key ရဲ့ handle။ ရတဲ့နေရာ: CryptImportKey။ လိုတဲ့အခွင့်: KEY_READ/KEY_WRITE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **`hHash`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCRYPTKEY` | CryptoAPI (အဟောင်း) key ရဲ့ handle |
| `HCRYPTHASH` | CryptoAPI (အဟောင်း) hash အလုပ်ရဲ့ handle |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HCRYPTPROV` | CryptoAPI provider ရဲ့ handle |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` (`GetLastError()` နဲ့ စစ်)။

| Error | အဓိပ္ပာယ် |
|---|---|
| ERROR_MORE_DATA (234) | Buffer သေးနေတယ် — pdwDataLen မှာ လိုတဲ့အရွယ် ပါတယ် |
| NTE_BAD_KEY (0x80090003) | key ရဲ့ handle မမှန်ဘူး |
| NTE_BAD_LEN (0x80090004) | Final = FALSE နဲ့ data က block အဆမဖြစ်တာ |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    HCRYPTKEY hKey = 0;
    BYTE buf[64];
    DWORD cbData, cbNeed;

    CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                         CRYPT_VERIFYCONTEXT);
    if (!CryptGenKey(hProv, CALG_AES_256, CRYPT_EXPORTABLE, &hKey))
        return 1;

    memcpy(buf, "hello gwapi", 11);
    cbData = 11;

    /* padding အပါအဝင် လိုတဲ့အရွယ် အရင်မေး */
    cbNeed = cbData;
    CryptEncrypt(hKey, 0, TRUE, 0, NULL, &cbNeed, 0);
    printf("need %lu bytes, buffer %zu\n", cbNeed, sizeof(buf));

    if (CryptEncrypt(hKey, 0, TRUE, 0, buf, &cbData, sizeof(buf)))
        printf("cipher %lu bytes\n", cbData);
    else
        printf("fail: 0x%08lx\n", GetLastError());

    CryptDestroyKey(hKey);
    CryptReleaseContext(hProv, 0);
    return 0;
}
```


## Malicious usage

**Attacker view** — **Technique — Ransomware encryption (MITRE ATT&CK T1486) နဲ့ data ဖုံးကွယ်ခြင်း (T1027)။** `CryptEncrypt` က အဟောင်း CryptoAPI (CAPI) ရဲ့ encrypt function ဖြစ်ပြီး malware အဟောင်းတွေနဲ့ တချို့ ransomware မျိုးကွဲတွေက ဒါကို ဆက်သုံးနေတုန်းပဲ။ Conceptual chain က BCrypt နဲ့ အတူတူပဲ — key ထုတ်တယ်၊ သားကောင်ရဲ့ ဖိုင်တွေကို ဖတ်၊ encrypt လုပ်၊ မူရင်းကို ဖျက် ဒါမှမဟုတ် overwrite လုပ်ပြီး ransom note ချတယ်။ CAPI ကို သုံးတာက sample အဟောင်းဖြစ်စေ၊ compatibility ကြောင့် ရွေးတာဖြစ်စေ ဖြစ်နိုင်တယ်။

**Defender view** — Sysmon Event ID 11 (FileCreate) နဲ့ ဖိုင်ပြင်ရေးမှုတွေ ပေါက်ကွဲလာတာ၊ extension အသစ်တွေ၊ entropy မြင့်တဲ့ ဖိုင်တွေ အများကြီး ပေါ်လာတာ၊ shadow copy ဖျက်တာနဲ့ တွဲတွေ့ရတာ။ EDR မှာ CAPI encrypt ကို ဖိုင်အများကြီးအပေါ် ဆက်တိုက်ခေါ်တဲ့ process ကို ကြည့်နိုင်တယ်။

Defense — စမ်းသပ်ပြီးသား offline backup နဲ့ ဖိုင်အများကြီးကို မြန်မြန် ပြင်ရေးတဲ့ process အတွက် alert ထားပါ။
