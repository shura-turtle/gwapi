---
title: "CopyFileExW Values"
api: "CopyFileExW"
slug_ref: "copyfileexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwCopyFlags — all COPY_FILE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `COPY_FILE_FAIL_IF_EXISTS` | `0x00000001` | Fail if the file exists (no overwrite) |
| `COPY_FILE_RESTARTABLE` | `0x00000002` | Track progress so a stopped copy can resume |
| `COPY_FILE_OPEN_SOURCE_FOR_WRITE` | `0x00000004` | Open the source for write too |
| `COPY_FILE_ALLOW_DECRYPTED_DESTINATION` | `0x00000008` | Allow copying an encrypted file to a decrypted destination |
| `COPY_FILE_COPY_SYMLINK` | `0x00000800` | Copy the symlink itself, not its target |
| `COPY_FILE_NO_BUFFERING` | `0x00001000` | Copy without buffering (can be faster for large files) |
