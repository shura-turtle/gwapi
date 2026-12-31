---
name: NtCreateEvent
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Creates an event object — like a flag threads use to signal each other \"done / you may start\". The NT function underneath CreateEventW."
why_use: "When you want to go through the NT layer, or specify the object name directly in the NT namespace (\\\\BaseNamedObjects\\\\...)."
related: [NtSetEvent, NtWaitForSingleObject, NtCreateMutant]
pitfalls:
  - "Documented alternative: CreateEventW — documented; normally just use that. Manual-reset = NotificationEvent, auto-reset = SynchronizationEvent."
  - "Choosing the wrong event type can leave threads never waking / all waking at once — Notification (manual) wakes everyone and must be reset by you."
  - "If an event with the same name already exists and OBJ_OPENIF is absent, you get STATUS_OBJECT_NAME_COLLISION."
  - "Without SYNCHRONIZE access you cannot wait on it."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwCreateEvent is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, event, synchronization, signal]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateEvent(
  PHANDLE            EventHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  EVENT_TYPE         EventType,
  BOOLEAN            InitialState
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| EventHandle | <span class="sal sal-out">[out]</span> | PHANDLE | The created event's handle is put here (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Requested rights — EVENT_ALL_ACCESS or EVENT_MODIFY_STATE \| SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | Name and attributes — can pass NULL if no name is needed |
| EventType | <span class="sal sal-in">[in]</span> | EVENT_TYPE | Manual-reset or auto-reset — see the values below |
| InitialState | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, signaled from the start (a waiter passes through immediately) |

## Values

**[EventType, DesiredAccess (EVENT_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/en/api/ntcreateevent/values/)**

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
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | Same name already exists (opened with OBJ_OPENIF) — the handle is usable |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | Same name already exists (no OBJ_OPENIF) |
| 0xC0000022 STATUS_ACCESS_DENIED | No right to open the existing event with the requested access |

## Example

```c
HANDLE hEvent;
NTSTATUS st = NtCreateEvent(&hEvent, EVENT_ALL_ACCESS, NULL,
    NotificationEvent, FALSE); // manual-reset, not signaled at start
// another thread waits with NtWaitForSingleObject(hEvent, ...)
// when the work is done, NtSetEvent(hEvent, NULL)
```
