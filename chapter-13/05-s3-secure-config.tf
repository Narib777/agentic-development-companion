# Chapter 13: Infrastructure Development
# Secure S3 Bucket Configuration
#
# Demonstrates the difference between an insecure S3 bucket (missing
# public access block, encryption, versioning) and a properly secured
# configuration following AWS best practices.

# INSECURE: Public access possible, missing protections
# resource "aws_s3_bucket" "bad" {
#   bucket = "my-bucket"
#   # Missing: block_public_access, encryption, versioning
# }

# SECURE: AI-recommended configuration
resource "aws_s3_bucket" "good" {
  bucket = "my-bucket"
}

resource "aws_s3_bucket_public_access_block" "good" {
  bucket = aws_s3_bucket.good.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "good" {
  bucket = aws_s3_bucket.good.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}
