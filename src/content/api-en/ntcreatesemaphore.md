---
name: NtCreateSemaphore
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Creates a semaphore — like a ticket counter limiting how many may enter at once (for example, only 4 at a time). The NT function underneath CreateSemaphoreW."
why_use: "When you want to create it with an NT namespace name / go through the NT layer."
related: [NtReleaseSemaphore, NtCreateEvent, NtCreateMutant]
pitfalls:
  - "Documented alternative: CreateSemaphoreW — documented; normally just use that."
  - "InitialCount cannot be larger than MaximumCount — you get STATUS_INVALID_PARAMETER."
  - "Unlike a mutex there is no owner; any thread can release it. That makes count mistakes easy."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateSemaphore is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, semaphore, count, limit]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateSemaphore(
  PHANDLE            SemaphoreHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  LONG               InitialCount,
  LONG               MaximumCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SemaphoreHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The created semaphore's handle is put here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Requested rights — SEMAPHORE_ALL_ACCESS or SEMAPHORE_MODIFY_STATE \| SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | Name and attributes; NULL if no name is needed |
| InitialCount | <span class="sal sal-in">[in]</span> | LONG | Starting ticket count — how many times it can be waited on |
| MaximumCount | <span class="sal sal-in">[in]</span> | LONG | Maximum ticket count |

## Values

**[DesiredAccess (SEMAPHORE_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/en/api/ntcreatesemaphore/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine them with OR (\|) |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes(). If no name is needed, NULL / ObjectName NULL |
| `LONG` | 32-bit signed integer |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Created |
| 0xC000000D STATUS_INVALID_PARAMETER | InitialCount > MaximumCount / a negative number |
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | Same name already exists (OBJ_OPENIF) |

## Example

```c
HANDLE hSem;
NTSTATUS st = NtCreateSemaphore(&hSem, SEMAPHORE_ALL_ACCESS, NULL,
    4, 4); // only 4 may enter at once
```
