---
name: WinHttpReceiveResponse
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Starts receiving the server response headers after sending a request. You cannot read the body without calling this.
why_use: >-
  The key difference from WinINet — in WinHTTP, send and receive are two separate steps.
related: [WinHttpSendRequest, WinHttpQueryHeaders, WinHttpReadData]
pitfalls:
  - "Redirects / auth challenges (401/407) surface at this stage — check the status code with WinHttpQueryHeaders before reading the body."
  - "In async mode this returns immediately and a callback fires when headers arrive."
keywords: [winhttp, response လက်ခံ, header]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpReceiveResponse(
  HINTERNET hRequest,
  LPVOID    lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle from WinHttpOpenRequest; the request must already be sent |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | LPVOID | Always pass NULL (reserved) |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WinHttpSendRequest(req, WINHTTP_NO_ADDITIONAL_HEADERS, 0,
    WINHTTP_NO_REQUEST_DATA, 0, 0, 0);
if (!WinHttpReceiveResponse(req, NULL))
    printf("recv fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — **Technique — C2 response / payload staging (MITRE ATT&CK T1071.001).** Commands and next-stage payloads from the C2 server start arriving at this step. Checking the status code and only reading the body on 200 is a common beacon pattern.

**Defender view** — Processes that receive a response from an unknown host and immediately execute from memory or write a file.

Defense — check destination reputation in proxy logs and watch download-to-execute chains with EDR.
