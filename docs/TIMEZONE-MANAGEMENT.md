# Timezone management

The configured `wedding.dateTime` is the authoritative absolute instant and `wedding.timezone` controls official date presentation and wedding-day status. Countdown arithmetic uses the absolute timestamp, so a visitor's local timezone does not change the event instant.

The countdown cannot correct an incorrect visitor device clock because this is a static frontend with no trusted time service. No visitor timezone is collected or sent anywhere.
