---
name: CreateRemoteThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Starts a new thread inside another process. That thread runs the code
  at the address you point to. The final step of classic DLL injection.
why_use: >-
  To run code written into the target, or LoadLibraryW. Access needed:
  <code>PROCESS_CREATE_THREAD | PROCESS_VM_OPERATION | PROCESS_VM_WRITE</code>.
related: [OpenProcess, VirtualAllocEx, process-access]
pitfalls:
  - "The full chain: OpenProcess → VirtualAllocEx (take space) → WriteProcessMemory (write the DLL path) → CreateRemoteThread (run LoadLibraryW) → CloseHandles. That is classic DLL injection."
keywords: [thread, injection, remote thread, dll injection]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateRemoteThread(
  HANDLE                 hProcess,
  LPSECURITY_ATTRIBUTES  lpThreadAttributes,
  SIZE_T                 dwStackSize,
  LPTHREAD_START_ROUTINE lpStartAddress,
  LPVOID                 lpParameter,
  DWORD                  dwCreationFlags,
  LPDWORD                lpThreadId
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | Handle to the target process — from OpenProcess |
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | Normally NULL |
| dwStackSize | <span class="sal sal-in">[in]</span> | 0 means default |
| lpStartAddress | <span class="sal sal-in">[in]</span> | Address where the thread starts — must be an address inside the target process. In DLL injection, the LoadLibraryW address |
| lpParameter | <span class="sal sal-in">[in]</span> | Argument to give the thread function — for example the memory address where the DLL path was written |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | 0 = run immediately, CREATE_SUSPENDED = paused, ResumeThread later |
| lpThreadId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Receives the thread ID. NULL if not needed |

## Values

All values used on this page are collected here — no need to look elsewhere.

### dwCreationFlags — thread creation flags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Runs immediately |
| `CREATE_SUSPENDED` | `0x00000004` | Starts paused — runs only after ResumeThread |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize is the reserve size (not commit) |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — for the API to write the answer number there |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |

## Return value

A thread handle on success — you can wait for it to finish with WaitForSingleObject. NULL + GetLastError() on failure.

## Malicious usage

**Attacker view** — The final step of classic DLL injection (T1055.001) — opening a new thread in the target process and having it run written code / LoadLibrary. Legitimate software rarely uses this API to open a thread in another process, so the signal is quite clear.

**Defender view** — Sysmon Event ID 8 (CreateRemoteThread) records the source process, target process, and StartAddress. A StartAddress of LoadLibraryA/W, or pointing into private RWX memory, is a sign of injection. ETW Threat Intelligence can also see remote thread creation.

Defense — alert on Sysmon Event 8 by default, and pay special attention when the StartAddress is private memory rather than a module.
