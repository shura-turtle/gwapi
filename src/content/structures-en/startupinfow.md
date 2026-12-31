---
name: STARTUPINFOW
header: processthreadsapi.h (Windows.h)
summary: >-
  Struct describing how a new process starts — window, console, standard handles.
related: [CreateProcessW, CreateProcessAsUserW]
last_updated: "2026-12-31"
---

Passed to CreateProcessW. Set cb to sizeof(STARTUPINFOW) first; most other fields can stay 0/NULL.

## Definition

```c
typedef struct _STARTUPINFOW {
  DWORD  cb;
  LPWSTR lpReserved;
  LPWSTR lpDesktop;
  LPWSTR lpTitle;
  DWORD  dwX, dwY, dwXSize, dwYSize;
  DWORD  dwXCountChars, dwYCountChars;
  DWORD  dwFillAttribute;
  DWORD  dwFlags;
  WORD   wShowWindow;
  WORD   cbReserved2;
  LPBYTE lpReserved2;
  HANDLE hStdInput;
  HANDLE hStdOutput;
  HANDLE hStdError;
} STARTUPINFOW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `cb` | DWORD | Size of the struct — must be `sizeof(STARTUPINFOW)` |
| `lpReserved` | LPWSTR | Always NULL |
| `lpDesktop` | LPWSTR | Desktop name (e.g. `WinSta0\Default`). NULL = current desktop |
| `lpTitle` | LPWSTR | Console window title |
| `dwX / dwY / dwXSize / dwYSize` | DWORD | Window position/size (only with STARTF_USEPOSITION / STARTF_USESIZE) |
| `dwXCountChars / dwYCountChars` | DWORD | Console size in characters (STARTF_USECOUNTCHARS) |
| `dwFillAttribute` | DWORD | Console text/background colors (STARTF_USEFILLATTRIBUTE) |
| `dwFlags` | DWORD | `STARTF_*` flags — which fields take effect |
| `wShowWindow` | WORD | Show state SW_* (STARTF_USESHOWWINDOW), e.g. SW_HIDE |
| `cbReserved2 / lpReserved2` | WORD / LPBYTE | Reserved — leave 0/NULL (the C runtime may use it) |
| `hStdInput / hStdOutput / hStdError` | HANDLE | Standard handles (STARTF_USESTDHANDLES) — for pipe redirection |

## Pitfalls

- Forgetting cb makes CreateProcessW fail — the most common mistake.
- Using hStd* needs STARTF_USESTDHANDLES and inheritable handles.
- SW_HIDE + pipe redirection is a reverse-shell pattern — defenders watch this combination.
