# Chapter 13: Infrastructure Development
# Environment-Based Terraform Configuration Pattern
#
# This pattern uses a locals map to define different resource sizing
# per environment (dev, staging, prod). A single variable selects the
# active configuration, avoiding conditional logic throughout the codebase.

variable "environment" {
  description = "Deployment environment"
  type        = string
  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "Environment must be dev, staging, or prod."
  }
}

locals {
  env_config = {
    dev = {
      instance_type = "t3.micro"
      min_capacity  = 1
      max_capacity  = 2
    }
    staging = {
      instance_type = "t3.small"
      min_capacity  = 2
      max_capacity  = 4
    }
    prod = {
      instance_type = "t3.medium"
      min_capacity  = 3
      max_capacity  = 10
    }
  }

  config = local.env_config[var.environment]
}
