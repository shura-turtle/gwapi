---
name: OpenThreadToken
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Opens a thread's <b>impersonation token</b>. Normally a thread
  just uses the process's token. But if the thread is impersonating another user,
  it has a separate token of its own —
  this is the API that gets it.
why_use: >-
  Server programs work by impersonating the client.
  If you want to check who that thread is currently running as, use this API.
related: [OpenProcessToken, ImpersonateLoggedOnUser, RevertToSelf, GetTokenInformation]
pitfalls:
  - "If the thread is not impersonating, you get ERROR_NO_TOKEN (1008). This is not a real error — it means 'there is no separate token; it is just using the process token'."
  - "If you leave OpenAsSelf FALSE without understanding it, it opens with the impersonated rights, so it often fails."
keywords: [thread token, impersonation token, ERROR_NO_TOKEN, OpenThreadToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL OpenThreadToken(
  HANDLE  ThreadHandle,
  DWORD   DesiredAccess,
  BOOL    OpenAsSelf,
  PHANDLE TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread whose token you want. For your own thread, `GetCurrentThread()` |
| DesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Token access rights such as `TOKEN_QUERY`. The same as OpenProcessToken |
| OpenAsSelf | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = open with the process's rights, `FALSE` = open with the rights of the user the thread is impersonating. Normally `TRUE` is safer |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | Address of the variable the token handle will be returned in |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/en/api/openthreadtoken/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ThreadHandle`** — a thread handle. Where it comes from: CreateThread / OpenThread (NtOpenThread for NT). Required rights: only within the THREAD_* access requested.
- **`TokenHandle`** — a token handle. Where it comes from: OpenProcessToken / LogonUserW. Required rights: only within the requested access such as TOKEN_QUERY / TOKEN_DUPLICATE.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `PHANDLE` | The address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **Token** | A user's identity plus their rights, collected together. It decides who you are running as |

## Return value

`TRUE` on success, `FALSE` on failure. The most important error is `ERROR_NO_TOKEN` (1008) — the thread has no impersonation token. In that case, get the process token with `OpenProcessToken` and use that.

## Example

```c
HANDLE hToken;
if (!OpenThreadToken(GetCurrentThread(), TOKEN_QUERY, TRUE, &hToken)) {
    if (GetLastError() == ERROR_NO_TOKEN) {
        /* not impersonating — use the process token */
        OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);
    } else {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
}
CloseHandle(hToken);
```
