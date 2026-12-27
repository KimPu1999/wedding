# Invitation opening

`InvitationOpening` is a static frontend overlay over the existing homepage. The invitation appears according to `src/config/invitation.config.ts`, locks background scrolling while open, and exits through skip or continue. Replay dispatches a browser event so the footer can reopen the same experience without a page reload.
