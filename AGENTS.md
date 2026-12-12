# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep the health check a port check.** Stash serves the UI before its models load, so a model-readiness probe would report a working service unhealthy for the length of a large download.
- **Don't add a cloud inference provider or API-key setting.** On-device inference with no outbound dependency is what this package offers.
