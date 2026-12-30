---
title: "GetTextMetricsW values"
api: "GetTextMetricsW"
slug_ref: "gettextmetricsw"
---

All the values used on this page are collected here — no need to look anywhere else.

## Important TEXTMETRICW fields

| Field | Meaning |
|---|---|
| `tmHeight` | Character height (ascent+descent) |
| `tmAscent` | Height above the baseline |
| `tmDescent` | Height below the baseline |
| `tmInternalLeading` | Spacing already included in tmHeight |
| `tmExternalLeading` | Extra spacing to add between lines |
| `tmAveCharWidth` | Average character width |
| `tmMaxCharWidth` | Width of the widest character |
| `tmWeight` | Font weight (FW_* 100-900) |
| `tmItalic / tmUnderlined / tmStruckOut` | Whether italic / underlined / struck out |
| `tmCharSet` | Charset (DEFAULT_CHARSET and so on) |
| `tmPitchAndFamily` | Pitch + family flag |
