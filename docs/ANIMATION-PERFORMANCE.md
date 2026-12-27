# Animation performance notes

The system uses one viewport canvas, a hard ambient budget, a 1.5 device-pixel-ratio cap, no React state updates per frame, and a 50ms delta clamp. Page visibility resets the clock reference. Reduced motion and the guest pause control remove the continuous layer; the SVG border stays as static decoration.

The current implementation does not claim Lighthouse, battery, memory, or real-device frame-rate results. Those measurements require the target browsers and devices. The existing Playwright regression suite verifies that controls and layout remain usable; it is not a substitute for performance profiling.
