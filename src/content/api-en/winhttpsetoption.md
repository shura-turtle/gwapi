---
name: WinHttpSetOption
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Sets an option on a session/connection/request handle — timeouts, proxy, TLS protocols, certificate checks, etc.
why_use: >-
  The main place to control WinHTTP behavior. Each option takes a different value type.
related: [WinHttpQueryOption, WinHttpSetTimeouts]
pitfalls:
  - "Ignoring certificate errors via `WINHTTP_OPTION_SECURITY_FLAGS` opens MITM risk — never in production."
  - "Some options only apply to a session, others only to a request — wrong handle gives `ERROR_WINHTTP_INVALID_OPTION`."
keywords: [winhttp, option သတ်မှတ်, tls, proxy, timeout]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetOption(
  HINTERNET hInternet,
  DWORD     dwOption,
  LPVOID    lpBuffer,
  DWORD     dwBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | A session / connection / request handle |
| dwOption | <span class="sal sal-in">[in]</span> | DWORD | Which option: a `WINHTTP_OPTION_*` value. See the Values page |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Buffer holding the option value — its type depends on the option (DWORD / string / struct) |
| dwBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of lpBuffer in bytes |

## Values

**[dwOption — WINHTTP_OPTION_* Values →](/gwapi/en/api/winhttpsetoption/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | A pointer to any type. Used to pass a data buffer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
DWORD protocols = WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_2 |
                  WINHTTP_FLAG_SECURE_PROTOCOL_TLS1_3;
WinHttpSetOption(session, WINHTTP_OPTION_SECURE_PROTOCOLS,
    &protocols, sizeof(protocols));
```

## Malicious usage

**Attacker view** — **Technique — Impair Defenses / certificate validation bypass.** Malware sets `SECURITY_FLAG_IGNORE_UNKNOWN_CA | SECURITY_FLAG_IGNORE_CERT_CN_INVALID` etc. via `WINHTTP_OPTION_SECURITY_FLAGS` to talk to C2 with a self-signed cert — TLS without validation.

**Defender view** — SECURITY_FLAG_IGNORE_* constants in code; processes connecting out with self-signed certs.

Defense — enforce certificate validation at the TLS inspection proxy and flag binaries using ignore flags.
