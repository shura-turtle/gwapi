---
title: "FindFirstFileExW Values"
api: "FindFirstFileExW"
slug_ref: "findfirstfileexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## fInfoLevelId — FINDEX_INFO_LEVELS

| Name | Hex | Meaning |
|---|---|---|
| `FindExInfoStandard` | `0` | Full data, including short name |
| `FindExInfoBasic` | `1` | No short name — faster |
| `FindExInfoMaxInfoLevel` | `2` | Upper-bound marker — never pass it |

## fSearchOp — FINDEX_SEARCH_OPS

| Name | Hex | Meaning |
|---|---|---|
| `FindExSearchNameMatch` | `0` | Match the name pattern |
| `FindExSearchLimitToDirectories` | `1` | Directories only |
| `FindExSearchLimitToDevices` | `2` | Devices only |

## dwAdditionalFlags — FIND_FIRST_EX_*

| Name | Hex | Meaning |
|---|---|---|
| `FIND_FIRST_EX_CASE_SENSITIVE` | `0x00000001` | Case-sensitive search |
| `FIND_FIRST_EX_LARGE_FETCH` | `0x00000002` | Fetch in large batches — faster |
| `FIND_FIRST_EX_ON_DISK_ENTRIES_ONLY` | `0x00000004` | On-disk entries only |
