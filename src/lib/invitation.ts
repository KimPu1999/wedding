import type { InvitationState } from "@/types/invitation";
const transitions: Record<
  InvitationState,
  Partial<
    Record<
      "OPEN" | "SEAL_RELEASED" | "FLAP_OPEN" | "CARD_REVEALED" | "CONTINUE" | "SKIP" | "REPLAY",
      InvitationState
    >
  >
> = {
  initializing: { SKIP: "completed" },
  closed: { OPEN: "releasing-seal", SKIP: "completed", REPLAY: "closed" },
  "releasing-seal": { SEAL_RELEASED: "opening-flap", SKIP: "completed" },
  "opening-flap": { FLAP_OPEN: "revealing-card", SKIP: "completed" },
  "revealing-card": { CARD_REVEALED: "card-revealed", SKIP: "completed" },
  "card-revealed": { CONTINUE: "transitioning", SKIP: "completed" },
  transitioning: { CONTINUE: "completed", SKIP: "completed" },
  completed: { REPLAY: "closed" },
};
export function transitionInvitation(
  state: InvitationState,
  action: keyof NonNullable<(typeof transitions)[InvitationState]>,
): InvitationState {
  return transitions[state][action] ?? state;
}
