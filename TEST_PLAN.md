# Manual Test Plan

Record Pass/Fail and evidence after executing each test on an Android device or emulator.

| ID | Test | Expected result | Result |
|---|---|---|---|
| T01 | Launch app with no saved preferences | Home opens with default 18 sp and normal contrast | Not run |
| T02 | Open Settings | Settings screen and controls are visible | Not run |
| T03 | Select Small, Medium, Large and Extra large | Custom size field reflects 14, 18, 22 and 28 respectively | Not run |
| T04 | Enter custom size 24 | Preview updates to 24 sp | Not run |
| T05 | Enter 11, 33, decimal, alphabetic or blank input | Validation message appears and Save is disabled | Not run |
| T06 | Select High contrast | Preview switches to high-contrast palette | Not run |
| T07 | Save valid preferences | Returns Home and saved values are displayed | Not run |
| T08 | Force close and relaunch app | Previously saved values are restored | Not run |
| T09 | Change settings and choose Cancel, then Discard | Previous saved settings remain unchanged | Not run |
| T10 | Change settings and choose Keep editing | Settings screen remains open | Not run |
| T11 | Navigate Home, Settings and About | Each screen opens correctly | Not run |
| T12 | Test on a narrow/small screen | Content can scroll; actions remain reachable | Not run |
| T13 | Inspect app permissions | No unnecessary runtime permission is requested | Not run |

Do not mark a test as Pass until it has been executed on the target device/emulator.
