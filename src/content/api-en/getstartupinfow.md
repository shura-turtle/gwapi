---
name: GetStartupInfoW
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Retrieves the STARTUPINFO the process was started with (window visibility, standard handles, and so on).
why_use: >-
  When you need to know how you were started — for example whether the window was hidden or handles were redirected.
related: [CreateProcessW, GetCommandLineW, GetStdHandle]
pitfalls:
  - "Set the `cb` field to the struct size before calling."
  - "The returned handles are not yours to close."
keywords: [startup info, STARTUPINFO, GetStartupInfoA]
last_updated: "2026-12-31"
---

## Prototype

```c
VOID GetStartupInfoW(
  LPSTARTUPINFOW lpStartupInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpStartupInfo | <span class="sal sal-out">[out]</span> | LPSTARTUPINFOW | Address of a `STARTUPINFOW` receiving the answer (set `cb` first) |

## Values

**[dwFlags, wShowWindow Values →](/gwapi/en/api/getstartupinfow/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPSTARTUPINFOW` | Address of a STARTUPINFOW struct receiving startup details |

## Return value

Returns nothing (`VOID`) — the answer is in the struct.

## Example

```c
STARTUPINFOW si = { sizeof(si) };
GetStartupInfoW(&si);
if (si.dwFlags & STARTF_USESHOWWINDOW) printf("show: %u\n", si.wShowWindow);
```

## Malicious usage

**Attacker view** — A process started hidden (SW_HIDE) can be a suspicious sign — malware often starts that way — though services and helpers do it legitimately too.

**Defender view** — Defense — do not judge on hidden windows alone; look at the parent process and command line together.
