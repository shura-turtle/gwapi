---
name: QUERY_SERVICE_CONFIGW
header: winsvc.h
summary: >-
  A service's config (binary path, start type, account) — filled by QueryServiceConfigW.
related: [QueryServiceConfigW, OpenServiceW, ChangeServiceConfigW]
last_updated: "2026-12-31"
---

The string fields point into the buffer after the struct — ask the size first with the two-call pattern.

## Definition

```c
typedef struct _QUERY_SERVICE_CONFIGW {
  DWORD  dwServiceType;
  DWORD  dwStartType;
  DWORD  dwErrorControl;
  LPWSTR lpBinaryPathName;
  LPWSTR lpLoadOrderGroup;
  DWORD  dwTagId;
  LPWSTR lpDependencies;
  LPWSTR lpServiceStartName;
  LPWSTR lpDisplayName;
} QUERY_SERVICE_CONFIGW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwStartType` | DWORD | SERVICE_AUTO_START (2) / DEMAND_START (3) / DISABLED (4) |
| `lpBinaryPathName` | LPWSTR | Exe path plus arguments |
| `lpDependencies` | LPWSTR | Double-null-terminated name list |
| `lpServiceStartName` | LPWSTR | Account it runs as — LocalSystem, etc. |
| `lpDisplayName` | LPWSTR | Name shown in Services.msc |

## Pitfalls

- An unquoted path with spaces in lpBinaryPathName is a security issue (unquoted service path).
- For the description, query QueryServiceConfig2W (SERVICE_CONFIG_DESCRIPTION) separately.
