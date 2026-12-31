---
name: gethostname
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Gets your computer's name. Not an IP address — it only returns the machine name as text.
why_use: >-
  Used to record in a log which machine is running, or to display the machine name. If you want an IP, convert this name further with getaddrinfo.
related: [WSAStartup, getaddrinfo]
pitfalls:
  - "WSAStartup() must be called first — using it without that fails."
  - "What you get back is not an IP, and it is not guaranteed to be a full domain name (FQDN) either."
  - "It fails if the buffer is too small — providing about 256 bytes is safe."
keywords: [hostname, machine name, computer name]
last_updated: "2026-12-30"
---

## Prototype

```c
int gethostname(
  char *name,
  int  namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| name | <span class="sal sal-out">[out]</span> | char* | Buffer that receives the machine name |
| namelen | <span class="sal sal-in">[in]</span> | int | Buffer size (bytes) |





## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value

`0` on success, with the null-terminated machine name in the buffer. On failure it returns `SOCKET_ERROR` and you check `WSAGetLastError()`.

## Example

```c
char name[256];
if (gethostname(name, sizeof(name)) == 0) {
    printf("host: %s\n", name);
} else {
    printf("fail: %d\n", WSAGetLastError());
}
```
