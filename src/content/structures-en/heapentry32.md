---
name: HEAPENTRY32
header: tlhelp32.h
summary: >-
  One block in a process heap — filled by Heap32First/Next.
related: [CreateToolhelp32Snapshot, Heap32First, Heap32Next]
last_updated: "2026-12-31"
---

From a TH32CS_SNAPHEAPLIST snapshot, Heap32ListFirst lists heaps, then you walk each heap's blocks. Mainly a debug/leak-hunting tool.

## Definition

```c
typedef struct tagHEAPENTRY32 {
  SIZE_T    dwSize;
  HANDLE    hHandle;
  ULONG_PTR dwAddress;
  SIZE_T    dwBlockSize;
  DWORD     dwFlags;
  DWORD     dwLockCount;
  DWORD     dwResvd;
  DWORD     th32ProcessID;
  ULONG_PTR th32HeapID;
} HEAPENTRY32;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | SIZE_T | Caller sets sizeof |
| `dwAddress` | ULONG_PTR | Address where the block starts |
| `dwBlockSize` | SIZE_T | Block size in bytes |
| `dwFlags` | DWORD | LF32_FIXED / LF32_FREE / LF32_MOVEABLE |
| `th32ProcessID / th32HeapID` | DWORD / ULONG_PTR | Owning PID / heap ID |

## Pitfalls

- For another process's heap the addresses belong to that process.
- Modern segment heaps may report incomplete data here.
