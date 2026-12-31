---
name: FILE_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryInformationFile/NtSetInformationFile asks for.
related: [NtQueryInformationFile, NtSetInformationFile, NtQueryDirectoryFile]
last_updated: "2026-12-31"
---

Ask a file handle for size, name, rename/delete disposition, and more. NtQueryDirectoryFile uses the same enum for directory listings.

## Values

| Value | Name | Meaning |
|---|---|---|
| `1` | `FileDirectoryInformation` | Directory entry (name, size, times) |
| `2` | `FileFullDirectoryInformation` | Directory entry plus EA size |
| `3` | `FileBothDirectoryInformation` | Directory entry plus short name |
| `4` | `FileBasicInformation` | Times and attributes |
| `5` | `FileStandardInformation` | Size, link count, is-directory |
| `6` | `FileInternalInformation` | File ID (index number) |
| `7` | `FileEaInformation` | EA size |
| `8` | `FileAccessInformation` | Access mask |
| `9` | `FileNameInformation` | File name (volume-relative path) |
| `10` | `FileRenameInformation` | Rename (set) |
| `11` | `FileLinkInformation` | Create hard link (set) |
| `12` | `FileNamesInformation` | Directory names only |
| `13` | `FileDispositionInformation` | Delete on close (set) |
| `14` | `FilePositionInformation` | Current file position |
| `15` | `FileFullEaInformation` | Full EA information |
| `16` | `FileModeInformation` | File mode flags |
| `17` | `FileAlignmentInformation` | Alignment requirement |
| `18` | `FileAllInformation` | Everything combined (basic+standard+name…) |
| `19` | `FileAllocationInformation` | Set allocation size |
| `20` | `FileEndOfFileInformation` | Set end-of-file (truncate/extend) |
| `21` | `FileAlternateNameInformation` | 8.3 short name |
| `22` | `FileStreamInformation` | Alternate data stream list |
| `23` | `FilePipeInformation` | Pipe information |
| `24` | `FilePipeLocalInformation` | Pipe local information |
| `25` | `FilePipeRemoteInformation` | Pipe remote information |
| `26` | `FileMailslotQueryInformation` | Mailslot query information |
| `27` | `FileMailslotSetInformation` | Mailslot set information |
| `28` | `FileCompressionInformation` | Compression information |
| `29` | `FileObjectIdInformation` | Object ID information |
| `30` | `FileCompletionInformation` | Completion information |
| `31` | `FileMoveClusterInformation` | Move cluster information |
| `32` | `FileQuotaInformation` | Quota information |
| `33` | `FileReparsePointInformation` | Reparse point (symlink/junction) |
| `34` | `FileNetworkOpenInformation` | Network open information |
| `35` | `FileAttributeTagInformation` | Attributes and reparse tag |
| `36` | `FileTrackingInformation` | Tracking information |
| `37` | `FileIdBothDirectoryInformation` | Directory entry with file ID and short name |
| `38` | `FileIdFullDirectoryInformation` | Directory entry with file ID |
| `39` | `FileValidDataLengthInformation` | Valid data length |
| `40` | `FileShortNameInformation` | Set short name |
| `41` | `FileIoCompletionNotificationInformation` | I/O completion notification |
| `42` | `FileIoStatusBlockRangeInformation` | I/O status block range |
| `43` | `FileIoPriorityHintInformation` | I/O priority hint |
| `44` | `FileSfioReserveInformation` | Sfio reserve information |
| `45` | `FileSfioVolumeInformation` | Sfio volume information |
| `46` | `FileHardLinkInformation` | Hard link list |
| `47` | `FileProcessIdsUsingFileInformation` | PIDs using the file |
| `48` | `FileNormalizedNameInformation` | Normalized name |
| `49` | `FileNetworkPhysicalNameInformation` | Network physical name |
| `50` | `FileIdGlobalTxDirectoryInformation` | Global Tx directory information |
| `51` | `FileIsRemoteDeviceInformation` | Is remote device |
| `52` | `FileUnusedInformation` | Unused |
| `53` | `FileNumaNodeInformation` | NUMA node information |
| `54` | `FileStandardLinkInformation` | Standard link information |
| `55` | `FileRemoteProtocolInformation` | Remote protocol information |
| `56` | `FileRenameInformationBypassAccessCheck` | Rename bypassing access check (kernel) |
| `57` | `FileLinkInformationBypassAccessCheck` | Link bypassing access check (kernel) |
| `58` | `FileVolumeNameInformation` | Volume name |
| `59` | `FileIdInformation` | File ID and volume serial |
| `60` | `FileIdExtdDirectoryInformation` | Directory entry with extended ID |
| `61` | `FileReplaceCompletionInformation` | Replace completion information |
| `62` | `FileHardLinkFullIdInformation` | Hard link full ID list |
| `63` | `FileIdExtdBothDirectoryInformation` | Directory entry with extended ID and short name |
| `64` | `FileDispositionInformationEx` | Delete disposition with Ex flags |
| `65` | `FileRenameInformationEx` | Rename (Ex) |
| `66` | `FileRenameInformationExBypassAccessCheck` | Rename Ex bypassing access check |
| `67` | `FileDesiredStorageClassInformation` | Desired storage class |
| `68` | `FileStatInformation` | Stat information |
| `69` | `FileMemoryPartitionInformation` | Memory partition information |
| `70` | `FileStatLxInformation` | Stat Lx (WSL) |
| `71` | `FileCaseSensitiveInformation` | Case-sensitive directory |
| `72` | `FileLinkInformationEx` | Link (Ex) |
| `73` | `FileLinkInformationExBypassAccessCheck` | Link Ex bypassing access check |
| `74` | `FileStorageReserveIdInformation` | Storage reserve ID |
| `75` | `FileCaseSensitiveInformationForceAccessCheck` | Case sensitivity force access check |
| `76` | `FileKnownFolderInformation` | Known folder information |
| `77` | `MaxFileInformationClass` | End marker |

## Pitfalls

- Delete-on-close via FileDispositionInformation is the NT way to delete — Win32 DeleteFile uses it internally.
- In directory listings each entry chains to the next via NextEntryOffset.
