---
name: LIST_ENTRY
header: winnt.h (Windows.h)
summary: >-
  Doubly-linked list node — embedded all over kernel and user structs.
related: [InitializeListHead, InsertTailList, RemoveEntryList]
last_updated: "2026-12-31"
---

Lists like the PEB loader list chain LIST_ENTRYs together. CONTAINING_RECORD recovers the owning struct from a node.

## Definition

```c
typedef struct _LIST_ENTRY {
  struct _LIST_ENTRY *Flink;  // next
  struct _LIST_ENTRY *Blink;  // previous
} LIST_ENTRY;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Flink` | LIST_ENTRY* | Next node |
| `Blink` | LIST_ENTRY* | Previous node |

## Pitfalls

- The list head is a node with no data — reaching it again means the list ended.
- CONTAINING_RECORD(ptr, TYPE, field) gets the full struct back.
