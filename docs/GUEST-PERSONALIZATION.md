# Guest personalization

`getGuestName` reads the optional `guest` query parameter with `URLSearchParams`, normalizes whitespace, truncates to the configured maximum, and renders it as text. It is not identity verification. Guest names can appear in browser history, shared URLs, referrer data, and hosting logs; do not place sensitive information in the parameter.
