---
title: "What is a Service"
description: "A service is a program that runs quietly in the background, with no window, and can start before any user logs in."
---

**A service is a program that runs quietly in the background.** It has no window, and it can start before a user logs in. Antivirus tools, update services, and the print spooler are all services.

## Think of it this way

Like a hotel security guard — always on duty whether guests are there or not, and never dealing with guests directly.

## Key points

| Item | Meaning |
|---|---|
| SCM | The Windows component that manages services |
| Start type | Auto / Manual / Disabled |
| SYSTEM account | The highest-privilege account that most services run as |
| SC_HANDLE | A service's handle |

## Good to know

- Use OpenSCManagerW to open the SCM, and OpenServiceW to get hold of a specific service.
- Because services often run with SYSTEM privileges, malware likes them for persistence.
- You can see the full list in services.msc.

## Related APIs

[OpenSCManagerW](/gwapi/en/api/openscmanagerw/) · [OpenServiceW](/gwapi/en/api/openservicew/)
