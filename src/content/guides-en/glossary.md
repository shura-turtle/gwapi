---
title: "Glossary"
description: "Windows API vocabulary: handle, pointer, buffer, DWORD, LPWSTR, in plain English."
---

Unknown word on an API page? Look it up here.

## Basic concepts

| Term | Explanation |
|---|---|
| Handle | Numbered ticket from Windows, not the file/process itself. Types can't be mixed. See [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| Pointer (address) | Where data is in memory, not the data |
| Buffer | Memory for data temporarily; size set in advance, too small = cut off/overflow |
| Struct | Grouped fields, each with its own meaning |
| Callback | Windows calls your function when the time comes |
| Flags | One bit per option; combine with \| (OR) |
| Access rights | Permissions asked with a handle; can't exceed them. Ask only what you need |
| NULL | 0: "nothing / not giving one" |
| PID / TID | Process ID / Thread ID |
| Socket | Network connection number. Not a handle; closesocket |
| Token | User identity + rights |
| Registry key | Folder-like, in the registry; values inside |
| Section | Shared memory; file mapping uses this |
| APC | Function queued to a thread; runs at an alertable wait |
| Context | All of a thread's CPU register values |
| Process / Thread | Running program / line of work inside it; many threads per process |
| DLL | Shared code file (kernel32.dll, etc.) |
| Unicode / ANSI (W / A) | W = Unicode, 2 bytes/char. A = ASCII, 1 byte. New code: W only |

## Number types

| Term | Explanation |
|---|---|
| DWORD / ULONG / UINT | 32-bit unsigned (0 – 4,294,967,295) |
| BOOL | TRUE (non-zero) = success, FALSE (0) = failure |
| SIZE_T | Memory-size number; 64-bit on 64-bit Windows |
| LARGE_INTEGER | 64-bit number: file sizes, times |
| NTSTATUS | NT status code. 0 = success, negative = error |
| ACCESS_MASK | Requested permission bits |

## Text and address types

| Term | Explanation |
|---|---|
| LPCWSTR | Unicode text address, API reads only, must end `\0` |
| LPWSTR | Buffer for Unicode text; give enough room |
| LPCSTR / LPSTR | ASCII text address (read / write) |
| LPVOID / PVOID | Address of any type; data buffer |
| LPDWORD / PULONG / PSIZE_T | Number variable address; API writes answer |
| PHANDLE | Handle variable address (OUT) |

## Handle types — can't be mixed

| Term | Explanation |
|---|---|
| HANDLE | General: file/process/thread/mutex/event. Page states the type |
| HWND | Window handle |
| HMODULE / HINSTANCE | Loaded DLL/exe handle |
| HKEY | Registry key; RegCloseKey |
| SC_HANDLE | Service; CloseServiceHandle |
| HINTERNET | WinINet/WinHTTP session/connection/request |
| SOCKET | Network number, not a handle; closesocket |
| BCRYPT_*_HANDLE | BCrypt algorithm/key/hash |

## Struct addresses

| Term | Explanation |
|---|---|
| LPSECURITY_ATTRIBUTES | Security + handle inheritance. Normally NULL |
| LPOVERLAPPED | Async I/O struct; returns before work done. Normally NULL |
| POBJECT_ATTRIBUTES | Name + attributes for NT APIs |
| PIO_STATUS_BLOCK | NT I/O status + byte count written back |
| LPFILETIME | Time: 100-nanosecond units since 1601 |
