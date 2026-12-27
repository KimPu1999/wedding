# Event status

`getEventStatus` derives status from explicit owner state and configured timestamps. It never claims to verify what is happening at the venue. Tentative, postponed, and cancelled are explicit overrides; a confirmed event without an end time becomes `start-time-passed` after its start rather than being marked completed.
