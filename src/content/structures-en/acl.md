---
name: ACL
header: winnt.h (Windows.h)
summary: >-
  Access Control List — the list of who may do what (a row of ACEs).
related: [SetEntriesInAclW, GetSecurityInfo, SetSecurityInfo, InitializeAcl]
last_updated: "2026-12-31"
---

A security descriptor holds a DACL (permissions) and a SACL (auditing). Each ACE inside an ACL allows or denies one SID.

## Definition

```c
typedef struct _ACL {
  BYTE AclRevision;
  BYTE Sbz1;
  WORD AclSize;
  WORD AceCount;
  WORD Sbz2;
} ACL;
// followed by AceCount ACEs, each starting with ACE_HEADER
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `AclRevision` | BYTE | ACL_REVISION (2), etc. |
| `AclSize` | WORD | Total size including all ACEs |
| `AceCount` | WORD | Number of ACEs |

## Pitfalls

- A NULL DACL means everyone has full access; an empty DACL (0 ACEs) means nobody does. Totally different.
- ACE order matters — deny ACEs must come before allow ACEs.
- Prefer SetEntriesInAclW / AddAccessAllowedAce over hand-building one.
