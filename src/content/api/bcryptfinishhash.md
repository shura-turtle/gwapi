---
name: BCryptFinishHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  BCryptHashData နဲ့ ကျွေးထားတဲ့ data အားလုံးရဲ့ နောက်ဆုံး hash တန်ဖိုးကို
  ထုတ်ပေးတာ။ Hash လုပ်တဲ့ သုံးဆင့်ရဲ့ နောက်ဆုံးအဆင့်။
why_use: >-
  အပိုင်းလိုက် hash လုပ်တဲ့ လမ်းကြောင်းရဲ့ အဆုံးသတ်။ ဒါခေါ်ပြီးရင်
  hash handle ကို ဆက်သုံးလို့ မရတော့ဘူး (reusable flag မပါရင်) —
  BCryptDestroyHash နဲ့ ပိတ်ရတယ်။
related: [BCryptCreateHash, BCryptHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Output buffer က hash အရွယ်အတိအကျ ဖြစ်ရတယ် (SHA-256 = 32၊ SHA-1 = 20)။ မသေချာရင် BCRYPT_HASH_LENGTH property နဲ့ မေးပါ။"
  - "Finish ပြီးသား handle မှာ HashData ထပ်ခေါ်လို့ မရဘူး။ အသစ်လိုချင်ရင် BCryptCreateHash ကနေ ပြန်စ။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, finish hash, hash ထုတ်, sha256, အဆုံးသတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptFinishHash(
  BCRYPT_HASH_HANDLE hHash,
  PUCHAR             pbOutput,
  ULONG              cbOutput,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHash | <span class="sal sal-in">[in]</span> | BCRYPT_HASH_HANDLE | BCryptCreateHash က ရတဲ့ handle |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | Hash ထည့်မယ့် buffer |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ် — hash အရွယ်အတိအကျ |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `0` ထားရတယ် (reserved) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptfinishhash/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hHash`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: BCryptCreateHash။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_HASH_HANDLE` | BCrypt hash အလုပ်ရဲ့ handle |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Output အရွယ် မှားနေတယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | hash ရဲ့ handle မမှန်ဘူး / finish ပြီးသား |

## Example

```c
/* hAlg, hHash က BCryptCreateHash နဲ့ ဖွင့်ပြီး
   BCryptHashData နဲ့ data ကျွေးပြီးသားလို့ ယူဆတယ် */
DWORD cbHash = 0, cbData = 0;
PUCHAR pbHash = NULL;
NTSTATUS st;

/* hash ဘယ်လောက်ကြီးလဲ မေး (SHA-256 ဆို 32) */
BCryptGetProperty(hAlg, BCRYPT_HASH_LENGTH,
    (PUCHAR)&cbHash, sizeof(cbHash), &cbData, 0);
pbHash = (PUCHAR)malloc(cbHash);

st = BCryptFinishHash(hHash, pbHash, cbHash, 0);
if (BCRYPT_SUCCESS(st)) {
    for (DWORD i = 0; i < cbHash; i++) printf("%02x", pbHash[i]);
    printf("\n");
}
free(pbHash);
BCryptDestroyHash(hHash);
```
