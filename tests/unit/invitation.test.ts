import { describe, expect, it } from "vitest";
import { getGuestName } from "@/lib/guest-name";
import { transitionInvitation } from "@/lib/invitation";
describe("invitation opening", () => {
  it("parses and clamps personalized guest names safely", () => {
    expect(getGuestName("?guest=  A%20%20Name  ")).toBe("A Name");
    expect(getGuestName("?guest=%3Cscript%3Ealert(1)%3C%2Fscript%3E", "guest", 8)).toBe("<script>");
    expect(getGuestName("", "guest", 100)).toBeNull();
  });
  it("allows only valid opening transitions", () => {
    expect(transitionInvitation("closed", "OPEN")).toBe("releasing-seal");
    expect(transitionInvitation("closed", "CONTINUE")).toBe("closed");
    expect(transitionInvitation("completed", "REPLAY")).toBe("closed");
  });
});
