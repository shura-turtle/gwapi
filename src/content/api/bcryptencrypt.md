---
name: BCryptEncrypt
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Plaintext (မူရင်းစာ) ကို key နဲ့ encrypt လုပ်ပြီး ciphertext
  (ဖတ်မရတဲ့စာ) ထုတ်ပေးတာ။ AES လို symmetric algorithm တွေအတွက် သုံးတယ်။
why_use: >-
  Data ကို လျှို့ဝှက်ဖို့ အဓိက API။ Output အရွယ်ကို အရင်မေးတဲ့
  two-call ပုံစံ (ပထမအကြိမ် NULL output) နဲ့ ခေါ်ရတာ ထုံးစံပဲ။
related: [BCryptDecrypt, BCryptGenerateSymmetricKey, BCryptOpenAlgorithmProvider, BCryptGenRandom]
pitfalls:
  - "IV buffer ကို API က နေရာမှာတင် ပြင်ပစ်တယ် (in-place modified)။ Decrypt အတွက် မူရင်း IV လိုတာမို့ မခေါ်ခင် IV ကို copy ကူးထားပြီး အဲဒီ copy ကို သိမ်းထား။"
  - "Output အရွယ် မှန်းမပေးနဲ့ — ပထမ NULL output နဲ့ ခေါ်ပြီး pcbResult က အရွယ်ယူ၊ buffer နေရာပေးပြီးမှ ဒုတိယအကြိမ် တကယ်ခေါ်။"
  - "Block cipher (AES-CBC) ဆို BCRYPT_BLOCK_PADDING flag ထည့်မှ နောက်ဆုံး block မပြည့်လည်း ရတယ်။ မထည့်ရင် input က block size (16) ရဲ့ အဆဖြစ်ရမယ်။"
  - "Mode ကို key မဆောက်ခင် algorithm မှာ BCRYPT_CHAINING_MODE နဲ့ သတ်မှတ်ထားရတယ်။ Default ECB က ပုံစံတူတွေ ပေါ်လွင်လို့ မသုံးသင့်ဘူး။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, aes encrypt, စာဝှက်, encryption, iv, padding, cbc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptEncrypt(
  BCRYPT_KEY_HANDLE hKey,
  PUCHAR            pbInput,
  ULONG             cbInput,
  VOID             *pPaddingInfo,
  PUCHAR            pbIV,
  ULONG             cbIV,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | BCryptGenerateSymmetricKey က ရတဲ့ key ရဲ့ handle |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Encrypt လုပ်မယ့် plaintext |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Plaintext အရွယ် (bytes) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | CBC/ECB ဆို `NULL`။ GCM/CCM ဆို BCRYPT_AUTHENTICATED_CIPHER_MODE_INFO struct |
| pbIV | <span class="sal sal-inout">[in, out]</span> | PUCHAR | IV (CBC ဆို 16 bytes)။ **API က ဒီ buffer ကို ပြင်ပစ်တယ်** — copy ပေးပါ |
| cbIV | <span class="sal sal-in">[in]</span> | ULONG | IV အရွယ် |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Ciphertext ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | လိုတဲ့ / တကယ်ရတဲ့ output အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_BLOCK_PADDING` ထည့်ရင် padding ထည့်ပေးတယ် |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptencrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — registry key ရဲ့ handle။ ရတဲ့နေရာ: BCryptGenerateSymmetricKey။ လိုတဲ့အခွင့်: KEY_READ/KEY_WRITE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — BCryptGenerateSymmetricKey စသည်ကရတာ |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | IV အရွယ် မှားတာ၊ padding မပါဘဲ input က block အဆမဖြစ်တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE secret[32] = {0};
    BYTE iv[16] = {0};          /* တကယ်ဆို ကျပန်းထုတ်ပြီး သိမ်းထားရမယ် */
    BYTE ivCopy[16];
    const char *msg = "hello gwapi";
    DWORD cbObj = 0, cbData = 0, cbOut = 0, cbDone = 0;
    PUCHAR pbObj = NULL, pbOut = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
        (PUCHAR)BCRYPT_CHAIN_MODE_CBC, sizeof(BCRYPT_CHAIN_MODE_CBC), 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);
    st = BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
             secret, sizeof(secret), 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    memcpy(ivCopy, iv, sizeof(iv)); /* IV အပျက်မခံဖို့ copy သုံး */

    /* 1) output အရွယ်မေး */
    st = BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
             ivCopy, sizeof(ivCopy), NULL, 0, &cbOut,
             BCRYPT_BLOCK_PADDING);
    if (!BCRYPT_SUCCESS(st)) return 1;
    pbOut = (PUCHAR)malloc(cbOut);

    /* 2) တကယ် encrypt (IV copy အသစ် ပြန်ကူး) */
    memcpy(ivCopy, iv, sizeof(iv));
    st = BCryptEncrypt(hKey, (PUCHAR)msg, (ULONG)strlen(msg), NULL,
             ivCopy, sizeof(ivCopy), pbOut, cbOut, &cbDone,
             BCRYPT_BLOCK_PADDING);
    printf("cipher %lu bytes, st=0x%08lx\n", cbDone, st);

    free(pbOut);
    BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```


## Malicious usage

**Attacker view** — **Technique — Ransomware encryption (MITRE ATT&CK T1486: Data Encrypted for Impact) နဲ့ payload / C2 data ကာကွယ်ခြင်း (T1027, T1573)။** `BCryptEncrypt` က Windows ရဲ့ တရားဝင် CNG crypto API ဖြစ်လို့ ransomware တွေက ကိုယ်ပိုင် crypto မရေးဘဲ ဒါနဲ့ ဖိုင်တွေကို encrypt လုပ်တတ်တယ်။ Conceptual chain အနေနဲ့ — ကျပန်း key တစ်ခု ထုတ်တယ်၊ စာရွက်စာတမ်းဖိုင်တွေကို တစ်ခုချင်း ဖတ်ပြီး encrypt လုပ်ကာ extension ပြောင်းသိမ်းတယ်၊ key ကိုတော့ တိုက်ခိုက်သူရဲ့ public key နဲ့ ထုပ်ပိုးထားပြီး ransom note ချထားခဲ့တယ်။ နောက်တစ်မျိုးက malware က သူ့ရဲ့ config ဒါမှမဟုတ် C2 ကို ပို့မယ့် data ကို ဒီ API နဲ့ ဖုံးကွယ်တာပါ။

**Defender view** — API ကိုယ်တိုင်က log မထွက်ပေမယ့် အကျိုးဆက်က ထင်ရှားတယ် — Sysmon Event ID 11 (FileCreate) မှာ အချိန်တိုအတွင်း ဖိုင်အသစ်တွေ အများကြီး၊ extension ပြောင်းသွားတာတွေ ဆက်တိုက်ပေါ်လာတာ၊ ဖိုင် entropy မြင့်တက်လာတာ၊ ပြီးတော့ shadow copy ဖျက်တဲ့ လုပ်ရပ်တွေ တွဲတွေ့ရတတ်တယ်။ EDR ရှိရင် `BCryptEncrypt` ကို ဖိုင်အများကြီးအပေါ် ဆက်တိုက်ခေါ်တဲ့ process ကို API telemetry နဲ့ ဖမ်းနိုင်တယ်။

Defense — offline / immutable backup ထားပြီး restore ကို စမ်းသပ်ထားပါ၊ ပြီးတော့ ဖိုင်အများကြီးကို အချိန်တိုအတွင်း ပြင်ရေးတဲ့ process ကို alert ထည့်ထားပါ။
