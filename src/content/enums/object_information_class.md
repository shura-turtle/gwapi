---
name: OBJECT_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryObject မှာ kernel object ရဲ့ ဘာအချက်အလက် မေးလဲ ရွေးတဲ့ enum။
related: [NtQueryObject, NtDuplicateObject]
last_updated: "2026-12-31"
---

Handle type, နာမည်, reference count — handle leak ရှာ။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `ObjectBasicInformation` | Attributes, access mask, handle/reference count |
| `1` | `ObjectNameInformation` | Object နာမည် (\Device\… စသည်) |
| `2` | `ObjectTypeInformation` | Type နာမည် (File/Process/Key စသည်) + count တွေ |
| `3` | `ObjectTypesInformation` | Object type အားလုံး စာရင်း |
| `4` | `ObjectHandleFlagInformation` | Inherit/protect flag တွေ |
| `5` | `ObjectSessionInformation` | Session အချက်အလက် |
| `6` | `ObjectSessionObjectInformation` | Session object |
| `7` | `ObjectSetRefTraceInformation` | Reference trace သတ်မှတ် |
| `8` | `ObjectSetHandleCheckState` | Handle check state သတ်မှတ် |
| `9` | `MaxObjectInfoClass` | အဆုံးမှတ် |

## Pitfalls (သတိထားစရာ)

- ObjectNameInformation: file handle ကနေ path ပြန်ရ — pipe/device handle မှာ hang ဖြစ်နိုင်။
