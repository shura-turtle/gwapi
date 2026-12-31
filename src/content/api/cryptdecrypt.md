---
name: CryptDecrypt
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  အဟောင်း CryptoAPI နဲ့ ciphertext ကို ပြန်ဖြေတာ။ Encrypt လိုပဲ
  buffer ထဲမှာ နေရာတင် (in-place) plaintext ပြန်ဖြစ်သွားတယ်။
  **Deprecated** — code အသစ်ဆို BCryptDecrypt သုံးပါ။
why_use: >-
  အဟောင်း CAPI code ထဲက decrypt အပိုင်း။ Encrypt တုန်းက key/mode/IV
  အတူတူ ဖြစ်ရမယ်။
related: [CryptEncrypt, CryptAcquireContextW, BCryptDecrypt]
pitfalls:
  - "Deprecated API — code အသစ်မှာ BCryptDecrypt သုံးပါ။"
  - "နောက်ဆုံးအပိုင်းမှာ Final = TRUE ထည့်မှ padding ဖယ်ပေးတာ။ မထည့်ရင် padding bytes တွေ ကပ်ပါလာမယ်။"
  - "Key/IV/mode မှားရင် NTE_BAD_DATA ကျတတ်တယ် (padding စစ်မအောင်တာ)။"
  - "pdwDataLen က IN/OUT — ဝင်မှာ ciphertext အရွယ်၊ ထွက်မှာ plaintext အရွယ် ပြန်ရတယ်။"
keywords: [cryptoapi, deprecated, decrypt, စာပြန်ဖြေ, in-place, အဟောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptDecrypt(
  HCRYPTKEY  hKey,
  HCRYPTHASH hHash,
  BOOL       Final,
  DWORD      dwFlags,
  BYTE      *pbData,
  DWORD     *pdwDataLen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | HCRYPTKEY | Encrypt တုန်းက key ရဲ့ handle |
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | တစ်ပြိုင်တည်း hash လုပ်ချင်မှ ထည့်၊ ပုံမှန် `0` |
| Final | <span class="sal sal-in">[in]</span> | BOOL | နောက်ဆုံးအပိုင်းဆို `TRUE` (padding ဖယ်မယ်) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |
| pbData | <span class="sal sal-inout">[in, out]</span> | BYTE* | Ciphertext ရှိတဲ့ buffer — ဒီနေရာမှာပဲ plaintext ဖြစ်သွားတယ် |
| pdwDataLen | <span class="sal sal-inout">[in, out]</span> | DWORD* | ဝင်မှာ ciphertext အရွယ်၊ ထွက်မှာ plaintext အရွယ် (IN/OUT) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/api/cryptdecrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — registry key ရဲ့ handle။ ရတဲ့နေရာ: RegOpenKeyExW / RegCreateKeyExW။ လိုတဲ့အခွင့်: KEY_READ/KEY_WRITE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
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
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` (`GetLastError()` နဲ့ စစ်)။

| Error | အဓိပ္ပာယ် |
|---|---|
| NTE_BAD_DATA (0x80090005) | Padding စစ်မအောင်တာ — key/IV မှားတာ ဖြစ်နိုင်တယ် |
| NTE_BAD_KEY (0x80090003) | key ရဲ့ handle မမှန်ဘူး |
| NTE_BAD_LEN (0x80090004) | Data အရွယ် block အဆမဖြစ်တာ |

## Example

```c
/* hKey နဲ့ buf/cbData (ciphertext) က အသင့်ရှိပြီးသားလို့ ယူဆတယ် */
if (CryptDecrypt(hKey, 0, TRUE, 0, buf, &cbData)) {
    printf("plain: %.*s\n", (int)cbData, buf);
} else {
    printf("fail: 0x%08lx\n", GetLastError());
}
```


## Malicious usage

**Attacker view** — **Technique — Encrypted payload / config ဖွင့်ခြင်း (MITRE ATT&CK T1140, T1027)။** Malware က သူ့ရဲ့ C2 address၊ config ဒါမှမဟုတ် နောက်အဆင့် code ကို encrypt လုပ်ထားပြီး လိုအပ်ချိန်ကျမှ `CryptDecrypt` နဲ့ memory ထဲမှာ ပြန်ဖွင့်တတ်တယ်။ ဒါကြောင့် ဖိုင်ကို strings ရှာကြည့်ရုံနဲ့ C2 domain ကို မတွေ့ရတာ များတယ်။ Ransomware decryptor တွေလည်း ဒီ CAPI လမ်းကြောင်းကို သုံးနိုင်တယ်။

**Defender view** — API ကိုယ်တိုင်မှာ log မရှိလို့ အကျိုးဆက်ကို ကြည့်ရတယ် — decrypt ပြီးနောက် Sysmon Event ID 3 (NetworkConnect) နဲ့ မသိတဲ့ server ကို ချိတ်တာ၊ Event ID 7 (ImageLoad) နဲ့ ပုံမှန်မဟုတ်တဲ့ module load တာ၊ memory ထဲမှာ execute လုပ်လို့ရတဲ့ code အသစ် ပေါ်လာတာ။ EDR memory scan နဲ့ sandbox dynamic analysis က အထိရောက်ဆုံးပါ။

Defense — static scan တစ်ခုတည်းကို မယုံဘဲ behavior-based EDR နဲ့ sandbox စစ်ဆေးမှုကို တွဲသုံးပါ။
