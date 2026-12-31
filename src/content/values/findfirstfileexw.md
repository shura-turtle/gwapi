---
title: "FindFirstFileExW တန်ဖိုးများ"
api: "FindFirstFileExW"
slug_ref: "findfirstfileexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## fInfoLevelId — FINDEX_INFO_LEVELS

| Name | Hex | Meaning |
|---|---|---|
| `FindExInfoStandard` | `0` | အချက်အလက် အကုန် (short name ပါ) |
| `FindExInfoBasic` | `1` | Short name မပါ — ပိုမြန်တယ် |
| `FindExInfoMaxInfoLevel` | `2` | အကန့်အသတ် ပြတဲ့ တန်ဖိုး — မသုံးရ |

## fSearchOp — FINDEX_SEARCH_OPS

| Name | Hex | Meaning |
|---|---|---|
| `FindExSearchNameMatch` | `0` | နာမည် pattern နဲ့ ရှာ |
| `FindExSearchLimitToDirectories` | `1` | Folder တွေပဲ |
| `FindExSearchLimitToDevices` | `2` | Device တွေပဲ |

## dwAdditionalFlags — FIND_FIRST_EX_*

| Name | Hex | Meaning |
|---|---|---|
| `FIND_FIRST_EX_CASE_SENSITIVE` | `0x00000001` | အကြီးအသေး ခွဲရှာ |
| `FIND_FIRST_EX_LARGE_FETCH` | `0x00000002` | တစ်ခါတည်း အများကြီး ယူ — ပိုမြန် |
| `FIND_FIRST_EX_ON_DISK_ENTRIES_ONLY` | `0x00000004` | Disk ပေါ်က entry တွေပဲ |
