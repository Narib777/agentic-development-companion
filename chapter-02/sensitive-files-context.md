# Template: Sensitive Files Section for CLAUDE.md

Add this section to your project's CLAUDE.md to prevent AI from
reading files containing secrets or credentials.

---

## Sensitive Files - Never Read

These files contain sensitive information and should never be included
in AI context or conversations:

- .env, .env.*, *.env files
- credentials/, secrets/, keys/ directories
- *.pem, *.key, *_rsa, *_ed25519 files
- terraform.tfvars, *.tfvars
- Any file containing "secret", "password", or "credential"
