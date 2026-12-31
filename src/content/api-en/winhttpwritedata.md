---
name: WinHttpWriteData
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Sends the request body in chunks — the total length must be declared up front in SendRequest.
why_use: >-
  For sending a large POST/PUT body (file upload) without loading it all into memory.
related: [WinHttpSendRequest, WinHttpReadData]
pitfalls:
  - "Sending more than dwTotalLength is an error — compute the total size correctly up front."
  - "After writing, call WinHttpReceiveResponse to get the response."
keywords: [winhttp, upload, body ပို့]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpWriteData(
  HINTERNET hRequest,
  LPCVOID   lpBuffer,
  DWORD     dwNumberOfBytesToWrite,
  LPDWORD   lpdwNumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle; SendRequest done but body not yet complete |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Buffer holding the data to send |
| dwNumberOfBytesToWrite | <span class="sal sal-in">[in]</span> | DWORD | Number of bytes to send this time |
| lpdwNumberOfBytesWritten | <span class="sal sal-out">[out]</span> | LPDWORD | Address of a DWORD that receives how many bytes were actually written |

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API writes the value there (an out parameter) |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD written = 0;
WinHttpWriteData(req, data, dataLen, &written);
```

## Malicious usage

**Attacker view** — **Technique — Exfiltration Over C2 Channel (MITRE ATT&CK T1041).** Stolen data is uploaded in chunks over HTTPS POST through this function.

**Defender view** — Large bytes-out in proxy logs and out-of-hours uploads.

Defense — egress DLP / proxy inspection and alerts on upload volume.
