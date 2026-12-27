# RSVP and guestbook

The RSVP and guestbook are frontend-only, privacy-conscious experiences. Drafts and submitted responses use versioned `localStorage` keys. A saved RSVP can be edited or shared through the browser's Web Share API, with clipboard fallback. Guestbook messages are labeled as saved on this device only.

The implementation intentionally does not imply that the couple has received a response. A production RSVP workflow needs an approved server or form provider and a clear data-retention policy before remote submission is enabled.
