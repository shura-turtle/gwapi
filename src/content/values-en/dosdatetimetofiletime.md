---
title: "DosDateTimeToFileTime values"
api: "DosDateTimeToFileTime"
slug_ref: "dosdatetimetofiletime"
---

All the values used on this page are collected here — no need to look elsewhere.

## DOS date bit layout (wFatDate)

| Bit | Meaning |
|---|---|
| 0–4 | Day (1–31) |
| 5–8 | Month (1–12) |
| 9–15 | Year - 1980 (0–127) |

## DOS time bit layout (wFatTime)

| Bit | Meaning |
|---|---|
| 0–4 | Seconds / 2 (0–29) |
| 5–10 | Minutes (0–59) |
| 11–15 | Hours (0–23) |
