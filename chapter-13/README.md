# Chapter 13: Infrastructure Development - Companion Code

Code examples extracted from Chapter 13 of *Agentic Development: The Complete Guide to AI-Assisted Coding* (Second Edition).

## Files

| File | Description | Language |
|------|-------------|----------|
| `01-terraform-environment-config.tf` | Environment-based Terraform configuration using a locals map pattern to define dev/staging/prod resource sizing | HCL (Terraform) |
| `02-cloudflare-worker-proxy.ts` | Cloudflare Worker that proxies API requests with per-IP rate limiting via KV and CORS header injection | TypeScript |
| `03-wrangler-config.toml` | Multi-environment Wrangler configuration for the Cloudflare Worker, including KV namespace bindings | TOML |
| `04-runpod-handler.py` | RunPod serverless handler for Stable Diffusion XL image generation with lazy model loading | Python |
| `05-s3-secure-config.tf` | Secure S3 bucket configuration with public access block and server-side encryption (contrasted with insecure default) | HCL (Terraform) |
| `06-iam-least-privilege.tf` | IAM policy demonstrating least-privilege access vs. overly broad wildcard permissions | HCL (Terraform) |

## Prerequisites

- **Terraform files (01, 05, 06):** Terraform CLI installed, AWS credentials configured
- **Cloudflare Worker (02, 03):** Wrangler CLI installed, Cloudflare account configured
- **RunPod handler (04):** RunPod account, Python 3.10+, `diffusers` and `torch` packages

## Usage Notes

These files are teaching examples. Before using in production:

1. Replace placeholder values (bucket names, namespace IDs, ARNs) with your own
2. Review security configurations against your organization's requirements
3. Test in a non-production environment first
4. Run `terraform plan` to review changes before applying

## Related Chapters

- **Chapter 12:** Multi-Project Workflows (cross-project infrastructure coordination)
- **Chapter 14:** GitHub CI/CD Integration (deploying infrastructure through pipelines)
- **Chapter 15:** Security Considerations (deeper security patterns)
