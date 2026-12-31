---
name: DeleteCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Cleans up a critical section when you will never use it again.
  It releases the resources Windows took behind the scenes.
why_use: >-
  If a critical section comes along with an object, you have to call this
  too when destroying the object. If you do not, there can be a resource leak.
related: [InitializeCriticalSection, EnterCriticalSection, LeaveCriticalSection]
pitfalls:
  - "If you delete it while some thread still holds it (or is waiting), it will crash / cause undefined behavior. Only delete it once nobody is using it anymore."
  - "After deleting, you can no longer Enter that structure. If you want to use it again, you have to Initialize it again."
keywords: [critical section, delete, cleanup, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void DeleteCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | A pointer to the `CRITICAL_SECTION` to delete |






## Terms

| Term | Explanation |
|---|---|
| `LPCRITICAL_SECTION` | The address of a critical section struct (only one thread may enter at a time) |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |

## Return value

There is no return value (`void`).

## Example

```c
/* all threads have stopped, nobody is using cs anymore */
DeleteCriticalSection(&cs);
```
