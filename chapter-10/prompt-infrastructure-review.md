# Infrastructure Security Review Prompt Template

Review our Terraform/CloudFormation files for security issues:

1. Overly permissive IAM policies
2. Public exposure of private resources
3. Missing encryption at rest or in transit
4. Hardcoded secrets (even placeholders)
5. Missing security groups or NACLs
6. Non-compliant resource configurations

For each issue, show the current code and the secure alternative.
