---
title: "What is a Service"
description: "A service runs in the background, no window, can start before login."
---

**A service runs in the background, no window**, can start before login. E.g. antivirus, update service, print spooler.

| Item | Meaning |
|---|---|
| SCM | Windows component managing services |
| Start type | Auto / Manual / Disabled |
| SYSTEM account | Highest-privilege account most services run as |
| SC_HANDLE | A service's handle |

- OpenSCManagerW opens the SCM; OpenServiceW gets a service.
- Often SYSTEM → malware likes services for persistence.
- Full list: services.msc.

## Related APIs

[OpenSCManagerW](/gwapi/en/api/openscmanagerw/) · [OpenServiceW](/gwapi/en/api/openservicew/)
