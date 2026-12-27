# Wedding status

The countdown engine exposes `unconfigured`, `upcoming`, `wedding-day-before-start`, `celebrating`, and `completed` states. The current implementation uses the configured start timestamp for the celebration boundary and keeps the display non-negative. An end timestamp, marriage duration, and anniversary mode are typed configuration extension points but remain disabled until explicitly configured.
