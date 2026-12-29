---
name: performance-optimization
description: Diagnose rendering, bundle size, and large-list performance regressions.
---

# Performance Optimization

Measure the affected path first. Check repeated computations, tracking identity, subscriptions and secondary-entry bundle boundaries. Retest the original workload and capture a before/after metric. Common mistake is using global registrations that expand every consumer bundle.

Read [the repository guidance](../../../docs/development/quality-gates.md) and [the relevant ADR](../../../docs/architecture/decisions/README.md) before changing contracts.
