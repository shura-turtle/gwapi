---
title: "NtQueryVolumeInformationFile values"
api: "NtQueryVolumeInformationFile"
slug_ref: "ntqueryvolumeinformationfile"
---

All the values used on this page are collected here — no need to look anywhere else.

## FsInformationClass — all of them (starting from 1)

| Name | Hex | Meaning |
|---|---|---|
| `FileFsVolumeInformation` | `1` | Volume label, serial number, creation time |
| `FileFsLabelInformation` | `2` | Set the volume label (set only) |
| `FileFsSizeInformation` | `3` | Free space (in allocation units) |
| `FileFsDeviceInformation` | `4` | Device type + characteristics |
| `FileFsAttributeInformation` | `5` | File system name (NTFS, etc.) + attributes |
| `FileFsControlInformation` | `6` | Control information such as quota |
| `FileFsFullSizeInformation` | `7` | Full free space (split by quota) |
| `FileFsObjectIdInformation` | `8` | Volume object ID |
| `FileFsDriverPathInformation` | `9` | Whether it is in the driver path |
| `FileFsVolumeFlagsInformation` | `10` | Volume flags |
| `FileFsSectorSizeInformation` | `11` | Sector size (physical/logical) |
| `FileFsDataCopyInformation` | `12` | Data copy information |
| `FileFsMetadataSizeInformation` | `13` | Metadata size |
| `FileFsFullSizeInformationEx` | `14` | Free space (Ex) |
| `FileFsGuidInformation` | `15` | Volume GUID |
