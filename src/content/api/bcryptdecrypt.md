---
name: BCryptDecrypt
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Ciphertext (ဝှက်ထားတဲ့စာ) ကို key နဲ့ ပြန်ဖြေပြီး မူရင်း plaintext
  ပြန်ထုတ်ပေးတာ။ BCryptEncrypt ရဲ့ ပြောင်းပြန်။
why_use: >-
  Encrypt လုပ်ထားတဲ့ data ကို ပြန်ဖတ်ဖို့။ Encrypt တုန်းက သုံးခဲ့တဲ့
  key အတူတူ၊ mode အတူတူ၊ IV အတူတူ ဖြစ်ရမယ် — တစ်ခုခု လွဲရင်
  အမှိုက်စာပဲ ရမယ်၊ ဒါမှမဟုတ် padding error တက်မယ်။
related: [BCryptEncrypt, BCryptGenerateSymmetricKey, BCryptOpenAlgorithmProvider]
pitfalls:
  - "IV buffer ကို API က နေရာမှာတင် ပြင်ပစ်တယ်။ မူရင်း IV ကို မပျက်အောင် copy ကူးပြီးမှ ပေးပါ။"
  - "Encrypt တုန်းက BCRYPT_BLOCK_PADDING သုံးခဲ့ရင် decrypt မှာလည်း အဲဒီ flag ထည့်ရတယ်၊ မဟုတ်ရင် padding bytes တွေ plaintext နောက်မှာ ကပ်ပါလာမယ်။"
  - "Key / IV / mode မှားရင် STATUS_INVALID_PARAMETER (padding စစ်မအောင်တာ) တက်တတ်တယ် — အဲဒါက key မှားနေတဲ့ လက္ခဏာ ဖြစ်နိုင်တယ်။"
  - "Output အရွယ်ကို NULL output နဲ့ အရင်မေးတဲ့ two-call ပုံစံ သုံးပါ။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, aes decrypt, စာပြန်ဖြေ, decryption, iv, padding, cbc]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDecrypt(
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
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Encrypt တုန်းက key ရဲ့ handle (ဒါမှမဟုတ် key bytes အတူတူနဲ့ ဆောက်ထားတာ) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Ciphertext |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Ciphertext အရွယ် |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | CBC/ECB ဆို `NULL`။ GCM/CCM ဆို auth info struct |
| pbIV | <span class="sal sal-inout">[in, out]</span> | PUCHAR | Encrypt တုန်းက IV — **API က ပြင်ပစ်လို့ copy ပေးပါ** |
| cbIV | <span class="sal sal-in">[in]</span> | ULONG | IV အရွယ် |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Plaintext ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | လိုတဲ့ / တကယ်ရတဲ့ output အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | Padding ပါခဲ့ရင် `BCRYPT_BLOCK_PADDING` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptdecrypt/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — registry key ရဲ့ handle။ ရတဲ့နေရာ: RegOpenKeyExW / RegCreateKeyExW။ လိုတဲ့အခွင့်: KEY_READ/KEY_WRITE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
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
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer သေးနေတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Padding စစ်မအောင်တာ — key/IV မှားတာ ဖြစ်နိုင်တယ် |

## Example

```c
/* Encrypt ပြီးသား ciphertext ကို ပြန်ဖြေတဲ့ အပိုင်း
   (hKey, iv, pbCipher, cbCipher က အသင့်ရှိပြီးသားလို့ ယူဆတယ်) */
BYTE ivCopy[16];
DWORD cbOut = 0, cbDone = 0;
PUCHAR pbPlain = NULL;
NTSTATUS st;

memcpy(ivCopy, iv, sizeof(ivCopy)); /* IV copy — မူရင်း မပျက်အောင် */

/* 1) output အရွယ်မေး */
st = BCryptDecrypt(hKey, pbCipher, cbCipher, NULL,
         ivCopy, sizeof(ivCopy), NULL, 0, &cbOut,
         BCRYPT_BLOCK_PADDING);
if (!BCRYPT_SUCCESS(st)) { printf("size fail 0x%08lx\n", st); return 1; }
pbPlain = (PUCHAR)malloc(cbOut);

/* 2) တကယ် decrypt */
memcpy(ivCopy, iv, sizeof(ivCopy));
st = BCryptDecrypt(hKey, pbCipher, cbCipher, NULL,
         ivCopy, sizeof(ivCopy), pbPlain, cbOut, &cbDone,
         BCRYPT_BLOCK_PADDING);
if (BCRYPT_SUCCESS(st))
    printf("plain: %.*s\n", (int)cbDone, pbPlain);
free(pbPlain);
```


## Malicious usage

**Attacker view** — **Technique — Encrypted payload ဖွင့်ခြင်း (MITRE ATT&CK T1140: Deobfuscate/Decode Files or Information, T1027)။** Malware တွေက သူတို့ရဲ့ အဓိက code ဒါမှမဟုတ် နောက်အဆင့် payload ကို encrypt လုပ်ထားပြီး run ချိန်ကျမှ `BCryptDecrypt` နဲ့ ပြန်ဖွင့်တတ်တယ်။ ဒီလိုလုပ်ရင် disk ပေါ်က ဖိုင်ကို scan လုပ်တဲ့ antivirus က အထဲက code အစစ်ကို မမြင်ရဘူး။ Ransomware ဘက်မှာလည်း ငွေပေးပြီးရင် decryptor က ဒီ API နဲ့ပဲ ဖိုင်တွေ ပြန်ဖွင့်ပေးတာ ဖြစ်နိုင်တယ်။ Conceptual chain က — ဖုံးထားတဲ့ data ကို memory ထဲမှာ ဖွင့်တယ်၊ ပြီးမှ အဲဒီ code ကို execute လုပ်တယ် ဆိုတဲ့ ပုံစံပါ။

**Defender view** — Disk ပေါ်မှာ သံသယဖြစ်စရာ နည်းပေမယ့် memory ထဲမှာ code အသစ် ပေါ်လာတာ၊ Sysmon Event ID 7 (ImageLoad) မှာ ပုံမှန်မဟုတ်တဲ့ DLL load တွေ၊ Event ID 10 (ProcessAccess) နဲ့ တခြား process ထဲ ရေးတာတွေ တွဲတွေ့ရရင် သတိထားရမယ်။ EDR ရဲ့ memory scan က decrypt ပြီးသား payload ကို ဖမ်းဖို့ အကောင်းဆုံးနည်းပါ။

Defense — behavior-based EDR နဲ့ memory scanning ကို ဖွင့်ထားပြီး၊ မသိတဲ့ binary တွေကို sandbox မှာ run ကြည့်ပြီးမှ ခွင့်ပြုပါ။
