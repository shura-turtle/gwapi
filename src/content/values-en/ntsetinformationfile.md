---
title: "NtSetInformationFile values"
api: "NtSetInformationFile"
slug_ref: "ntsetinformationfile"
---

All the values used on this page are collected here — no need to look anywhere else.

## FileInformationClass — all of them (settable ones are noted in the meaning)

| Name | Hex | Meaning |
|---|---|---|
| `FileDirectoryInformation` | `1` | File list in the folder (basic) |
| `FileFullDirectoryInformation` | `2` | File list + EA size |
| `FileBothDirectoryInformation` | `3` | File list + short name (8.3) |
| `FileBasicInformation` | `4` | Times + attributes (both query and set) |
| `FileStandardInformation` | `5` | Size, link count, whether it is a folder |
| `FileInternalInformation` | `6` | File ID (index number) |
| `FileEaInformation` | `7` | EA size |
| `FileAccessInformation` | `8` | Access obtained when opened |
| `FileNameInformation` | `9` | File path name |
| `FileRenameInformation` | `10` | Rename/move (set) |
| `FileLinkInformation` | `11` | Create a new hard link (set) |
| `FileNamesInformation` | `12` | List of names only |
| `FileDispositionInformation` | `13` | Delete-on-close flag (set) |
| `FilePositionInformation` | `14` | Current file pointer position (query/set) |
| `FileFullEaInformation` | `15` | Full EA |
| `FileModeInformation` | `16` | Mode flags it was opened with |
| `FileAlignmentInformation` | `17` | Alignment requirement |
| `FileAllInformation` | `18` | Many of the above collected at once |
| `FileAllocationInformation` | `19` | Size allocated on disk (set) |
| `FileEndOfFileInformation` | `20` | Set/truncate the file size (set) |
| `FileAlternateNameInformation` | `21` | Short name (8.3) |
| `FileStreamInformation` | `22` | Alternate data stream list |
| `FilePipeInformation` | `23` | Pipe mode |
| `FilePipeLocalInformation` | `24` | Pipe local information |
| `FilePipeRemoteInformation` | `25` | Pipe remote information |
| `FileMailslotQueryInformation` | `26` | Query mailslot |
| `FileMailslotSetInformation` | `27` | Set mailslot (set) |
| `FileCompressionInformation` | `28` | Compression state |
| `FileObjectIdInformation` | `29` | Object ID (GUID) |
| `FileCompletionInformation` | `30` | Attached I/O completion port |
| `FileMoveClusterInformation` | `31` | Move cluster |
| `FileQuotaInformation` | `32` | Quota |
| `FileReparsePointInformation` | `33` | Reparse point tag |
| `FileNetworkOpenInformation` | `34` | Collected network-open information |
| `FileAttributeTagInformation` | `35` | Attribute + reparse tag |
| `FileTrackingInformation` | `36` | Link tracking |
| `FileIdBothDirectoryInformation` | `37` | File list + file ID + short name |
| `FileIdFullDirectoryInformation` | `38` | File list + file ID |
| `FileValidDataLengthInformation` | `39` | Valid data length (set) |
| `FileShortNameInformation` | `40` | Set the short name (set) |
| `FileIoCompletionNotificationInformation` | `41` | Completion notification mode (set) |
| `FileIoStatusBlockRangeInformation` | `42` | Status block range (set) |
| `FileIoPriorityHintInformation` | `43` | I/O priority hint (query/set) |
| `FileSfioReserveInformation` | `44` | Sfio reserve |
| `FileSfioVolumeInformation` | `45` | Sfio volume |
| `FileHardLinkInformation` | `46` | Hard link list |
| `FileProcessIdsUsingFileInformation` | `47` | Processes using this file |
| `FileNormalizedNameInformation` | `48` | Normalized path |
| `FileNetworkPhysicalNameInformation` | `49` | Network physical name |
| `FileIdGlobalTxDirectoryInformation` | `50` | Global Tx directory |
| `FileIsRemoteDeviceInformation` | `51` | Whether it is a remote device |
| `FileUnusedInformation` | `52` | No longer used |
| `FileNumaNodeInformation` | `53` | NUMA node |
| `FileStandardLinkInformation` | `54` | Link information |
| `FileRemoteProtocolInformation` | `55` | Remote protocol |
| `FileRenameInformationBypassAccessCheck` | `56` | Rename (bypassing the access check, Win10+) |
| `FileLinkInformationBypassAccessCheck` | `57` | Hard link (bypassing the access check) |
| `FileVolumeNameInformation` | `58` | Volume name |
| `FileIdInformation` | `59` | Volume serial + file ID (128-bit) |
| `FileIdExtdDirectoryInformation` | `60` | File list + full ID |
| `FileReplaceCompletionInformation` | `61` | Replace the completion port (set) |
| `FileHardLinkFullIdInformation` | `62` | Full hard link ID |
| `FileIdExtdBothDirectoryInformation` | `63` | File list + full ID + short name |
| `FileDispositionInformationEx` | `64` | Detailed deletion mode (set, Win10+) |
| `FileRenameInformationEx` | `65` | Detailed rename (set) |
| `FileRenameInformationExBypassAccessCheck` | `66` | Rename Ex (bypassing the access check) |
| `FileDesiredStorageClassInformation` | `67` | Storage class (set) |
| `FileStatInformation` | `68` | ID/time/size/attributes collected (Win10 1709+) |
| `FileMemoryPartitionInformation` | `69` | Memory partition (set) |
| `FileStatLxInformation` | `70` | Stat for WSL (Win10 1803+) |
| `FileCaseSensitiveInformation` | `71` | Whether the folder is case-sensitive (query/set) |
| `FileLinkInformationEx` | `72` | Hard link Ex (set) |
| `FileLinkInformationExBypassAccessCheck` | `73` | Hard link Ex (bypassing the access check) |
| `FileStorageReserveIdInformation` | `74` | Storage reserve ID |
| `FileCaseSensitiveInformationForceAccessCheck` | `75` | Case-sensitive (forcing the access check) |
| `FileKnownFolderInformation` | `76` | Known folder |
| `FileStatBasicInformation` | `77` | Basic stat (new in Win11) |
