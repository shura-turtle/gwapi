---
name: TOKEN_USER
header: winnt.h (Windows.h)
summary: >-
  Wraps the SID of the token's user — returned by GetTokenInformation(TokenUser).
related: [GetTokenInformation, OpenProcessToken, LookupAccountSidW]
last_updated: "2026-12-31"
---

Ask for this to learn who a process/thread token runs as. The SID sits right after the struct — the pointer aims at it.

## Definition

```c
typedef struct _TOKEN_USER {
  SID_AND_ATTRIBUTES User;
} TOKEN_USER;

typedef struct _SID_AND_ATTRIBUTES {
  PSID  Sid;
  DWORD Attributes;
} SID_AND_ATTRIBUTES;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `User.Sid` | PSID | Pointer to the user's SID |
| `User.Attributes` | DWORD | Usually 0 for TokenUser |

## Pitfalls

- Use the two-call pattern — ask the size first, allocate, call again.
- CopySid it if you need the SID after freeing the buffer.
