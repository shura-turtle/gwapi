---
name: GetNativeSystemInfo
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  The same as GetSystemInfo, but it gives the real machine's
  information even under WOW64. If a 32-bit program is running on 64-bit Windows,
  it truthfully reports the CPU as AMD64.
why_use: >-
  Used when your program is 32-bit but you want to know whether Windows is 64-bit,
  or when an installer decides which version to install.
related: [GetSystemInfo, IsWow64Process]
pitfalls:
  - "If what you want to know is whether your own process is under WOW64, IsWow64Process gives a direct answer. This API talks about the machine."
keywords: [native system info, wow64, check 64-bit, real machine]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetNativeSystemInfo(
  LPSYSTEM_INFO lpSystemInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemInfo | <span class="sal sal-out">[out]</span> | LPSYSTEM_INFO | Address of the `SYSTEM_INFO` struct that receives the information |

The fields are the same as `GetSystemInfo`. The difference is that fields like `wProcessorArchitecture` get the native (real) value, not the emulated one.

## Values

**[wProcessorArchitecture Values →](/gwapi/en/api/getnativesysteminfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Pointer** | The address of a place in memory. Not the data itself, the place where the data is. Like a sheet of paper with a house address — the paper is not the house |
| **Struct** | A shape that groups related pieces of information together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value

Returns nothing (`VOID`). There is no failure.

## Example

```c
SYSTEM_INFO si;
GetNativeSystemInfo(&si);
if (si.wProcessorArchitecture == PROCESSOR_ARCHITECTURE_AMD64)
    printf("64-bit Windows\n");
else
    printf("arch = %u\n", si.wProcessorArchitecture);
```
