---
name: KEY_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryKey မှာ registry key ရဲ့ ဘာအချက်အလက် မေးလဲ ရွေးတဲ့ enum။
related: [NtQueryKey, NtEnumerateKey, NtEnumerateValueKey]
last_updated: "2026-12-31"
---

Registry key ရဲ့ subkey/value အရေအတွက်၊ နာမည်၊ အချိန် စတာ မေးဖို့ သုံးတယ်။ Value တွေအတွက် KEY_VALUE_INFORMATION_CLASS သပ်သပ် ရှိတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `KeyBasicInformation` | နောက်ဆုံး ပြင်ချိန်, title index, နာမည် |
| `1` | `KeyNodeInformation` | Basic + class နာမည် |
| `2` | `KeyFullInformation` | Subkey/value အရေအတွက်, အရွယ်တွေ, class |
| `3` | `KeyNameInformation` | Key နာမည် အပြည့် (NT path) |
| `4` | `KeyCachedInformation` | Cached အချက်အလက် (full ရဲ့ cache) |
| `5` | `KeyFlagsInformation` | Key flag တွေ |
| `6` | `KeyVirtualizationInformation` | Virtualization အခြေအနေ |
| `7` | `KeyHandleTagsInformation` | Handle tag တွေ |
| `8` | `KeyTrustInformation` | Trusted key လား |
| `9` | `KeyLayerInformation` | Layer အချက်အလက် |
| `10` | `MaxKeyInfoClass` | အဆုံးမှတ် |

## Pitfalls (သတိထားစရာ)

- KeyNameInformation က handle ကနေ registry path အပြည့်ကို ပြန်ရဖို့ အသုံးဝင်တယ်။
