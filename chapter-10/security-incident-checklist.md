# AI Security Incident Response Checklist

## 1. Immediate Containment
- [ ] Revoke API keys that may have been exposed
- [ ] Review session logs for scope of exposure
- [ ] Identify all files AI accessed during the session
- [ ] Check git history for committed secrets

## 2. Assessment
- [ ] What sensitive data was potentially exposed?
- [ ] Was data sent to external services (via MCP, API calls)?
- [ ] Were any credentials used in AI-executed commands?
- [ ] What's the blast radius of the exposure?

## 3. Remediation
- [ ] Rotate any potentially exposed credentials
- [ ] Update permission configurations to prevent recurrence
- [ ] Add new deny patterns for discovered exposure vectors
- [ ] Update CLAUDE.md with lessons learned

## 4. Post-Incident
- [ ] Document the incident and response
- [ ] Update team training materials
- [ ] Review and strengthen security configurations
- [ ] Consider additional monitoring or alerting
