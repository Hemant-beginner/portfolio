# HEMANT Portfolio — V1 Decision Log

This file records decisions that affect the portfolio foundation. Add entries whenever a foundational choice changes.

## Decision format

```text
### YYYY-MM-DD — Decision title
Status: Proposed / Accepted / Superseded
Decision:
Reason:
Impact:
Affected documents:
```

## Existing decisions

### 2026-10-06 — Start with a documented V1 foundation
Status: Accepted

**Decision:** Create the core project documentation before implementation.

**Reason:** The portfolio is intended to become a long-term personal asset. Documentation reduces random design/code decisions and makes future versions easier to build.

**Impact:** V1 implementation follows the requirements and architecture documents in this folder.

**Affected documents:** All.

### 2026-10-06 — V1 is a complete foundation, not the final portfolio
Status: Accepted

**Decision:** V1 should be polished and deployable but intentionally leave room for later experimentation.

**Reason:** Trying to build the ultimate portfolio immediately encourages overengineering and premature visual effects.

**Impact:** Advanced 3D, elaborate transitions, CMS functionality, and other expensive features are not automatically part of V1.

### 2026-10-06 — Light-first visual identity
Status: Accepted

**Decision:** The primary visual direction is light, soothing, editorial, and technological rather than dark/neon developer-template styling.

**Reason:** This better matches the established visual direction and gives the portfolio a more distinctive identity.

### 2026-10-06 — Builder over certificate showcase
Status: Accepted

**Decision:** Projects and evidence of building are the primary proof of capability. Certificates are supporting material.

**Reason:** The portfolio should demonstrate what Hemant can make and how he thinks.

### 2026-10-06 — Purposeful 3D only
Status: Accepted

**Decision:** 3D may be used for storytelling but will not be used merely as decoration.

**Reason:** Visual complexity has a cost in performance, accessibility, and development time.

### 2026-10-06 — Single-page narrative for V1
Status: Accepted

**Decision:** V1 should primarily use a single scrolling narrative page, with project detail routes only where justified.

**Reason:** This creates a clear first version while preserving room for deeper project case studies later.

## Open questions

1. Final domain name.
2. Exact typography pairing.
3. Final color palette from shortlisted references.
4. Exact hero composition.
5. Final project shortlist.
6. Which projects deserve dedicated case-study pages.
7. Whether V1 requires 3D at all.
8. Hosting provider.
9. Whether analytics are needed.
10. Final contact method.

## Change-control rule

If a new idea affects more than one of the following, record it here before implementation:
- page structure;
- visual identity;
- technology stack;
- content model;
- performance assumptions;
- accessibility behavior.
