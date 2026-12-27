# Invitation animation

The state machine in `src/lib/invitation.ts` permits only valid transitions: closed → releasing seal → opening flap → revealing card → card revealed → transitioning → completed. Skip cancels timers and completes immediately; reduced-motion users receive the readable card without large transforms. Timers are cleared on unmount and replay.
