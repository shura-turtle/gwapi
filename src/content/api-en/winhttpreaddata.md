---
name: WinHttpReadData
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Reads the response body into a buffer. One call rarely gets everything, so loop until done.
why_use: >-
  The main function for getting a download / API response body.
related: [WinHttpReceiveResponse, WinHttpQueryDataAvailable, WinHttpReadDataEx]
pitfalls:
  - "A byte count of 0 means the body is finished — that is not an error."
  - "It never reads more than the buffer size — the rest comes on the next call."
keywords: [winhttp, body ဖတ်, download]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpReadData(
  HINTERNET hRequest,
  LPVOID    lpBuffer,
  DWORD     dwNumberOfBytesToRead,
  LPDWORD   lpdwNumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; ReceiveResponse must have completed |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the data — the API writes body bytes into it |
| dwNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Size of the buffer in bytes |
| lpdwNumberOfBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | Address of a DWORD that receives how many bytes were actually read |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success (0 bytes = body finished), `FALSE` + `GetLastError()` on failure.

## Example

```c
char buf[8192]; DWORD got = 0;
while (WinHttpReadData(req, buf, sizeof(buf), &got) && got > 0) {
    fwrite(buf, 1, got, stdout);
}
```

## Malicious usage

**Attacker view** — **Technique — Ingress Tool Transfer (MITRE ATT&CK T1105).** Next-stage payloads/tools are commonly pulled down with this loop — read into a buffer and executed in memory, leaving no file on disk.

**Defender view** — A VirtualAlloc + execute pattern after a network read; look for PE headers in process memory.

Defense — route downloads through proxy/AV scanning and watch in-memory execution with EDR.
