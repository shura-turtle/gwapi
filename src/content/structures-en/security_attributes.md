---
name: SECURITY_ATTRIBUTES
header: minwinbase.h (Windows.h)
summary: >-
  Struct giving a security descriptor and handle-inherit flag when creating an object (file/pipe/process, etc.).
related: [CreateFileW, CreateNamedPipeW, CreateProcessW, CreateMutexW]
last_updated: "2026-12-31"
---

NULL means default security. Set bInheritHandle = TRUE if a child process should inherit the handle.

## Definition

```c
typedef struct _SECURITY_ATTRIBUTES {
  DWORD  nLength;
  LPVOID lpSecurityDescriptor;
  BOOL   bInheritHandle;
} SECURITY_ATTRIBUTES;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `nLength` | DWORD | Size of the struct — `sizeof(SECURITY_ATTRIBUTES)` |
| `lpSecurityDescriptor` | LPVOID | Address of a security descriptor (DACL etc.). NULL = default |
| `bInheritHandle` | BOOL | TRUE lets a child process inherit this handle |

## Pitfalls

- Forgetting nLength often errors.
- A named pipe/mutex created with a NULL descriptor may be accessible to other users — set a DACL.
