---
title: "NtFsControlFile values"
api: "NtFsControlFile"
slug_ref: "ntfscontrolfile"
---

All the values used on this page are collected here — no need to look elsewhere.

## FsControlCode — common FSCTLs

| Name | Hex | Meaning |
|---|---|---|
| `FSCTL_GET_REPARSE_POINT` | `0x000900A8` | Read reparse point data (symlink/junction target) |
| `FSCTL_SET_REPARSE_POINT` | `0x000900A4` | Set a reparse point |
| `FSCTL_DELETE_REPARSE_POINT` | `0x000900AC` | Delete a reparse point |
| `FSCTL_SET_SPARSE` | `0x000900C4` | Whether the file is sparse |
| `FSCTL_SET_ZERO_DATA` | `0x000980C8` | Zero a range (sparse hole) |
| `FSCTL_QUERY_ALLOCATED_RANGES` | `0x000940CF` | Query the actually allocated ranges |
| `FSCTL_GET_COMPRESSION` | `0x0009003C` | Query the compression state |
| `FSCTL_SET_COMPRESSION` | `0x0009C040` | Set compression |
| `FSCTL_REQUEST_OPLOCK_LEVEL_1` | `0x00090000` | Request an oplock |
| `FSCTL_LOCK_VOLUME` | `0x00090018` | Lock the volume |
| `FSCTL_DISMOUNT_VOLUME` | `0x00090020` | Dismount the volume |
| `FSCTL_IS_VOLUME_MOUNTED` | `0x00090028` | Whether the volume is mounted |
| `FSCTL_GET_NTFS_VOLUME_DATA` | `0x00090064` | NTFS volume data |
| `FSCTL_GET_RETRIEVAL_POINTERS` | `0x00090073` | Map of the file's disk clusters |
| `FSCTL_ENUM_USN_DATA` | `0x000900B3` | USN journal list |
| `FSCTL_READ_USN_JOURNAL` | `0x000900BB` | Read the USN journal |
| `FSCTL_QUERY_USN_JOURNAL` | `0x000900F4` | Query the USN journal state |
| `FSCTL_SET_OBJECT_ID` | `0x00090098` | Set the object ID |
| `FSCTL_GET_OBJECT_ID` | `0x0009009C` | Read the object ID |
