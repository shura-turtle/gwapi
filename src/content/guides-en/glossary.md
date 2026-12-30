---
title: "Glossary"
description: "Windows API vocabulary — handle, pointer, buffer, DWORD, LPWSTR and more, explained in plain English."
---

If you run into a word you don't know while reading an API page, come look it up here. Every page also explains the words it uses at the bottom of that page.

## Basic concepts

| Term | Explanation |
|---|---|
| Handle | A numbered ticket Windows gives you. Not the file/process itself — a number you show to say "I'm going to use this." Types can't be mixed and matched. For details, read the Handle guide |
| Pointer (address) | The address of a place in memory. Not the data itself, but where the data is. Like a sheet of paper with a home address on it |
| Buffer | A piece of memory where data is put temporarily. Its size must be set in advance; if it's too small, data gets cut off / overflows |
| Struct | A shape that groups related pieces of information together. Each field has its own meaning |
| Callback | Windows calling back a function you wrote, when the time comes |
| Flags | Options switched on/off one bit at a time. You combine them with \| (OR) |
| Access rights | The permissions you ask for when you take a handle. You can't do more than you asked for. Ask only for what you need |
| NULL | The value 0, meaning "there's nothing / I'm not giving one" |
| PID / TID | Process ID / Thread ID — the number of each program/thread |
| Socket | The number for a network connection. Not a handle; close it with closesocket |
| Token | A bundle holding a user's identity + rights |
| Registry key | A folder-like thing in the registry (Windows' settings store); values live inside it |
| Section | A thing for sharing a piece of memory — mapping a file like memory is done with this |
| APC | Putting a function into a thread's work queue. It only runs when the thread reaches an alertable wait |
| Context | All of a thread's CPU register values, gathered together |
| Process / Thread | Process = a program that is running. Thread = a line of work inside a program — one process can have many threads |
| DLL | Dynamic Link Library — a file of code shared by many programs (kernel32.dll, etc.) |
| Unicode / ANSI (W / A) | W = Unicode text (2 bytes per character), A = ASCII (1 byte). For new code, use W only |

## Number types

| Term | Explanation |
|---|---|
| DWORD / ULONG / UINT | A 32-bit positive number (0 – 4,294,967,295) |
| BOOL | TRUE (not 0) = success, FALSE (0) = failure |
| SIZE_T | A memory-size number — 64-bit on 64-bit Windows |
| LARGE_INTEGER | A 64-bit number — file sizes, times, etc. |
| NTSTATUS | An NT API status code. 0 = success, negative = error |
| ACCESS_MASK | A number holding the requested permission bits together |

## Text and address types

| Term | Explanation |
|---|---|
| LPCWSTR | The address of Unicode text; the API only reads it. It must end with a `\0` |
| LPWSTR | The address of a buffer Unicode text will be put into — give it enough room in advance |
| LPCSTR / LPSTR | The address of ASCII text (for reading / for writing) |
| LPVOID / PVOID | An address that can point at any type — where you pass a data buffer |
| LPDWORD / PULONG / PSIZE_T | The address of a number variable — for the API to write its answer into |
| PHANDLE | The address of a variable a handle number will be put into (OUT) |

## Handle types — they can't be mixed and matched

| Term | Explanation |
|---|---|
| HANDLE | A general handle — file/process/thread/mutex/event, etc. Every page states which type it is |
| HWND | A window's handle |
| HMODULE / HINSTANCE | The handle of a loaded DLL/exe |
| HKEY | A registry key's handle — close with RegCloseKey |
| SC_HANDLE | A service's handle — close with CloseServiceHandle |
| HINTERNET | A WinINet/WinHTTP session/connection/request handle |
| SOCKET | A network number — not a handle; close with closesocket |
| BCRYPT_*_HANDLE | A BCrypt algorithm/key/hash handle |

## Struct addresses

| Term | Explanation |
|---|---|
| LPSECURITY_ATTRIBUTES | Security + whether the handle gets passed on. Normally NULL |
| LPOVERLAPPED | An async I/O struct — the pattern where it returns before the work is done. Normally NULL |
| POBJECT_ATTRIBUTES | A struct that passes a name and attributes together in NT APIs |
| PIO_STATUS_BLOCK | A struct NT I/O writes its status and byte count back into |
| LPFILETIME | A time struct — a count of 100-nanosecond units since 1601 |

For a detailed look at handles, read the [What is a Handle](/gwapi/en/guides/what-is-a-handle/) guide.
