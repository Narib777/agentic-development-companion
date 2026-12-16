## Files AI Should Never Read

These files contain sensitive information. Never read, reference, or include
content from:
- .env and .env.* files
- credentials/ directory
- secrets/ directory
- Any file with "secret", "credential", or "password" in the name
- Private keys (*.pem, *.key, *_rsa, *_ed25519)
- terraform.tfvars and *.tfvars (may contain secrets)
