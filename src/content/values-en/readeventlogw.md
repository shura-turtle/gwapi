---
title: "ReadEventLogW values"
api: "ReadEventLogW"
slug_ref: "readeventlogw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwReadFlags values

| Name | Hex | Meaning |
|---|---|---|
| `EVENTLOG_SEQUENTIAL_READ` | `0x0001` | Read sequentially (continuing from the last position) |
| `EVENTLOG_SEEK_READ` | `0x0002` | Start at the record given by dwRecordOffset |
| `EVENTLOG_FORWARDS_READ` | `0x0004` | Read oldest to newest |
| `EVENTLOG_BACKWARDS_READ` | `0x0008` | Read newest to oldest |

## Main EVENTLOGRECORD fields

| Name | Hex | Meaning |
|---|---|---|
| `Length` | `DWORD` | Size of this whole record in bytes — to jump to the next |
| `RecordNumber` | `DWORD` | Record number |
| `TimeGenerated` | `DWORD` | When the event happened (Unix time) |
| `EventID` | `DWORD` | Event ID (low 16 bits are the main number) |
| `EventType` | `WORD` | Type — error/warning/information etc. |
| `NumStrings` | `WORD` | Number of strings included |
| `StringOffset` | `DWORD` | Where the strings start (offset from record start) |
| `UserSidOffset / UserSidLength` | `DWORD` | Position/size of the SID showing which user |
| `DataOffset / DataLength` | `DWORD` | Position/size of raw data |

Typical combination — newest first: `EVENTLOG_BACKWARDS_READ | EVENTLOG_SEQUENTIAL_READ`. You must pick one of SEQUENTIAL/SEEK and one of FORWARDS/BACKWARDS.
