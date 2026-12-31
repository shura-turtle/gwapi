---
title: "EvtQuery values"
api: "EvtQuery"
slug_ref: "evtquery"
---

All the values used on this page are collected here — no need to look elsewhere.

## Flags values

| Name | Hex | Meaning |
|---|---|---|
| `EvtQueryChannelPath` | `0x00000001` | Path is a channel name (the usual case) |
| `EvtQueryFilePath` | `0x00000002` | Path is a .evtx file path |
| `EvtQueryForwardDirection` | `0x00000100` | Oldest to newest (default) |
| `EvtQueryReverseDirection` | `0x00000200` | Newest to oldest |
| `EvtQueryTolerateQueryErrors` | `0x00001000` | Keep reading even if part of the query errors |

One of ChannelPath/FilePath is required. Example, Security log newest first — `EvtQueryChannelPath | EvtQueryReverseDirection`.
