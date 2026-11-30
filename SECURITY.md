# Security policy

## Status and scope

ELARA is at the v0.0 documentation stage in this repository. No runtime, hosted service, supported release, or security patch process exists yet. The controls below are engineering requirements for future implementation, not claims about current protection.

## Reporting a vulnerability

Please do not post exploit details, secrets, or personal data in a public issue. Contact the repository maintainers through a private security advisory or another private channel published with the repository. If no private channel is available, open a public issue containing only a request for a secure reporting route, without vulnerability details. Include affected version/commit, impact, reproduction steps, and any safe proof of concept once a private channel is established.

There is no published response-time commitment yet. Maintainers should acknowledge reports, assess scope, coordinate a fix, and disclose after users have a reasonable opportunity to update.

## Security invariants for contributors

- Treat model output, web pages, retrieved documents, tools, and memory as untrusted data.
- Make the action gateway deny by default. Check the actual resolved target, capability, user scope, and approval at execution time, including paths affected by symlinks or Windows junctions.
- Gate writes, privileged actions, and outbound transfers; provide a reviewable preview and audit decision where appropriate.
- Keep secrets out of prompts, logs, test fixtures, and Git. Use platform credential storage or a suitable secret manager for distributed use.
- Make environment collection opt-in and scoped. No unsolicited screen, microphone, camera, or keyboard capture.
- Preserve memory provenance, correction, expiry, deletion, and derived-index cleanup.
- Evaluate learning against frozen baselines; never allow the learning loop to rewrite constitutional rules, permission policy, credentials, or audit integrity.
- Bind any local API to loopback by default and authenticate sensitive operations. Loopback alone is not authorization.

Threat modeling and tests should cover prompt injection, memory poisoning, path escape, unintended outbound data, runaway tool/cost use, malicious skills and dependencies, and audit tampering. See the portal architecture and security-boundary diagram for the design rationale.
