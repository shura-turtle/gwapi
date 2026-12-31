---
name: CreateEnvironmentBlock
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Builds a user's full set of environment variables (PATH, TEMP,
  USERPROFILE, etc.) as a single block. When starting a process as another
  user, build that user's environment with this — not your own — and pass
  it to CreateProcessAsUserW / CreateProcessWithTokenW.
why_use: >-
  When a SYSTEM service launches a program as a user without supplying an
  environment, the program gets SYSTEM's PATH/TEMP and goes wrong. Use
  this to get the user's real profile environment.
related: [DestroyEnvironmentBlock, CreateProcessAsUserW, CreateProcessWithTokenW]
pitfalls:
  - "The returned block is Unicode (UTF-16), so when starting the process you must include CREATE_UNICODE_ENVIRONMENT (0x00000400) in dwCreationFlags. Without it the environment strings get corrupted."
  - "Free it with DestroyEnvironmentBlock when done. Do not free() it."
  - "Passing NULL for hToken gives the current user's environment. For another user, pass that user's token (TOKEN_QUERY access needed)."
keywords: [environment block, env, userenv, environment variable, CreateEnvironmentBlock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateEnvironmentBlock(
  LPVOID *lpEnvironment,
  HANDLE  hToken,
  BOOL    bInherit
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnvironment | <span class="sal sal-out">[out]</span> | LPVOID* | [out] Variable that receives the address of the built environment block. Declare `LPVOID env = NULL;` and pass `&env` |
| hToken | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Handle to the token of the user whose environment to build. `NULL` means the current user |
| bInherit | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` also merges in the current process's environment as a base. Normally `FALSE` (only the user's own environment) |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Shape of the block

An environment block is one chunk of memory with strings laid out back to back.

```text
PATH=C:\Windows\system32\0
TEMP=C:\Users\broo\AppData\Local\Temp\0
USERPROFILE=C:\Users\broo\0
\0
```

- Each variable is in `name=value` form, ending with a `\0` (null).
- The whole block ends with one more `\0` — that is, it is closed by two nulls in a row (double-null).
- The block this API returns is Unicode (2 bytes per character).

### Flag to use when starting the process

| Name | Hex | Meaning |
|---|---|---|
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | Tells Windows the lpEnvironment block is Unicode. Mandatory when using a block from this API |

### Access needed on hToken

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Permission to read token information. hToken must have been opened with this access |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the token itself — a number saying "I will use this". Obtained from: OpenProcessToken / LogonUserW. Close it with CloseHandle when done. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPVOID*` | Address of the variable that receives an address. The API builds the block and writes its address there |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Environment variable** | name=value pairs programs read and use. For example `PATH` = the list of folders searched for programs, `TEMP` = the temporary-file folder |
| **Token** | A user's identity + rights bundled together. It decides whose environment gets built |
| **NULL** | The value 0, meaning "nothing / not supplied" |

## Return value

`TRUE` on success, with the block address in lpEnvironment. `FALSE` on failure; check the reason with `GetLastError()`. Free the block with `DestroyEnvironmentBlock` when done.

## Example

```c
LPVOID env = NULL;
if (!CreateEnvironmentBlock(&env, hToken, FALSE)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";
CreateProcessAsUserW(hToken, NULL, cmd, NULL, NULL, FALSE,
                     CREATE_UNICODE_ENVIRONMENT, env, NULL, &si, &pi);
DestroyEnvironmentBlock(env);
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Part of the chain for opening a new process with a token (T1134.002 Create Process with Token). Conceptually, when an attacker opens a process with a stolen token of another user, building that user's environment (paths like USERPROFILE and APPDATA) with this API makes the process run more naturally as if it were that real user — better camouflage.

**Defender view** — There is no direct log for this API. Look at the resulting Sysmon 1 (ProcessCreate) for processes whose user does not match the parent, and Security 4624 Type 9 logons.

Defense — the main thing is stopping token theft itself: restrict admin accounts, enable LSA Protection, and limit SeImpersonatePrivilege.
