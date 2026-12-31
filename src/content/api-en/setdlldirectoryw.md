---
name: SetDllDirectoryW
dll: kernel32.dll
header: winbase.h
category: dll-loader
status: documented
min_windows: Windows XP SP1+
summary: >-
  Adds/removes a folder in the DLL search path. In particular, it is used to remove the current folder (current directory) from the search list.
why_use: >-
  Mainly to prevent DLL planting attacks. If a program loads by DLL name only, Windows searches folders in order — if a fake DLL is placed in the current folder, the fake may be loaded first. Calling SetDllDirectoryW(L"") stops the current folder being searched.
related: [AddDllDirectory, LoadLibraryW, LoadLibraryExW, GetModuleHandleW]
pitfalls:
  - "Passing the empty string L\"\" removes the current folder from the search list. Passing NULL restores the default — the two are different, do not mix them up."
  - "This affects the whole process, not just one thread. DLL searching that other code expects may break."
  - "Only one folder can be added; calling again replaces the old one. If many folders are needed, use AddDllDirectory."
  - "The modern approach is the SetDefaultDllDirectories + AddDllDirectory pair. This is now the old approach."
keywords: [SetDllDirectoryA, DLL search, DLL planting, search path]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetDllDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Folder path to add. `L""` = remove the current folder, `NULL` = restore the default |

## Values

**[DLL search location flags Values →](/gwapi/en/api/setdlldirectoryw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". If the type differs, they cannot be mixed even if the number is the same. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |
| **Current directory** | The folder you are in when the program is run. It can differ from the folder containing the .exe |

## Return value

`TRUE` on success. On failure, `FALSE` + `GetLastError()`.

## Example

```c
/* remove it so a fake DLL in the current folder is not loaded */
SetDllDirectoryW(L"");
HMODULE h = LoadLibraryW(L"mylib.dll");
if (!h) printf("fail: %lu\n", GetLastError());
```


## Malicious usage

**Attacker view** — Related to DLL Search Order Hijacking (T1574.001). Because this API can change the DLL search path, if an attacker manages to call it inside a program, they can redirect later DLL loads to be searched first in a folder they control. In concept, this is the step that pulls the search order to their side.

**Defender view** — There is no direct log, but the consequence can be seen in Sysmon Event ID 7 (ImageLoad) — if a legitimate program loads a DLL from a user folder / Temp, be suspicious. An EDR's API monitoring can also record calls to this function.

Defense — in your own program, set the search directory with this API only to a safe place, and never point it at a folder users can write to. Better still, restrict the location exactly with LoadLibraryExW flags.
