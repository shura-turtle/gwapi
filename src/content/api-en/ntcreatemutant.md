---
name: NtCreateMutant
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Creates a mutex (called a mutant in NT) — like a room key that only one thread at a time may hold. The NT function underneath CreateMutexW."
why_use: "When you want to create it with an NT namespace name / go through the NT layer."
related: [NtReleaseMutant, NtCreateEvent, NtWaitForSingleObject]
pitfalls:
  - "Documented alternative: CreateMutexW — documented; normally just use that."
  - "A mutex has an owner thread — only the owner can release it; another thread releasing it gets STATUS_MUTANT_NOT_OWNED. This is how it differs from an event/semaphore."
  - "If the owner thread dies without releasing, a waiter wakes with STATUS_ABANDONED_WAIT_0 (0x80) — beware, the data may be corrupted."
  - "If the same thread waits again, the count goes up — it must also release that many times."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateMutant is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, mutant, mutex, lock]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateMutant(
  PHANDLE            MutantHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  BOOLEAN            InitialOwner
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| MutantHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The created mutex's handle is put here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Requested rights — MUTANT_ALL_ACCESS or SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | Name and attributes; NULL if no name is needed |
| InitialOwner | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, the creating thread immediately becomes the owner |

## Values

**[DesiredAccess (MUTANT_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/en/api/ntcreatemutant/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PHANDLE` | Address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `ACCESS_MASK` | An integer bundling bits for the rights you request. Combine them with OR (\|) |
| `POBJECT_ATTRIBUTES` | Address of the struct that bundles an object's name and attributes in NT APIs. Prepare it with InitializeObjectAttributes(). If no name is needed, NULL / ObjectName NULL |
| `BOOLEAN` | 1-byte yes/no. Different from Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Created |
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | Same name already exists (OBJ_OPENIF) — InitialOwner has no effect |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | Same name already exists |

## Example

```c
HANDLE hMutex;
NTSTATUS st = NtCreateMutant(&hMutex, MUTANT_ALL_ACCESS, NULL, FALSE);
// to use it, NtWaitForSingleObject(hMutex, FALSE, NULL)
// when done, NtReleaseMutant(hMutex, NULL)
```
