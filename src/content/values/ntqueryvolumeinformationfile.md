---
title: "NtQueryVolumeInformationFile တန်ဖိုးများ"
api: "NtQueryVolumeInformationFile"
slug_ref: "ntqueryvolumeinformationfile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FsInformationClass — အကုန် (1 ကနေ စတယ်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FileFsVolumeInformation` | `1` | Volume label၊ serial number၊ ဆောက်တဲ့အချိန် |
| `FileFsLabelInformation` | `2` | Volume label သတ်မှတ် (set အတွက်သာ) |
| `FileFsSizeInformation` | `3` | နေရာလွတ် (allocation unit နဲ့) |
| `FileFsDeviceInformation` | `4` | Device အမျိုးအစား + characteristic |
| `FileFsAttributeInformation` | `5` | File system နာမည် (NTFS စသည်) + attribute |
| `FileFsControlInformation` | `6` | Quota စတဲ့ control အချက်အလက် |
| `FileFsFullSizeInformation` | `7` | နေရာလွတ် အပြည့်အစုံ (quota ခွဲပြီး) |
| `FileFsObjectIdInformation` | `8` | Volume object ID |
| `FileFsDriverPathInformation` | `9` | Driver လမ်းကြောင်းထဲ ရှိလား |
| `FileFsVolumeFlagsInformation` | `10` | Volume flag တွေ |
| `FileFsSectorSizeInformation` | `11` | Sector အရွယ် (physical/logical) |
| `FileFsDataCopyInformation` | `12` | Data copy အချက်အလက် |
| `FileFsMetadataSizeInformation` | `13` | Metadata အရွယ် |
| `FileFsFullSizeInformationEx` | `14` | နေရာလွတ် Ex |
| `FileFsGuidInformation` | `15` | Volume GUID |
