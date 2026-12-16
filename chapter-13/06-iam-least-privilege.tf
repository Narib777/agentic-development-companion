# Chapter 13: Infrastructure Development
# IAM Policy - Least Privilege Pattern
#
# Demonstrates the difference between an overly broad IAM policy
# (Action: *, Resource: *) and a properly scoped policy that grants
# only the specific permissions needed.

# INSECURE: Overly broad - grants full access to everything
# resource "aws_iam_policy" "bad" {
#   policy = jsonencode({
#     Statement = [{
#       Effect   = "Allow"
#       Action   = "*"
#       Resource = "*"
#     }]
#   })
# }

# SECURE: Least privilege - only specific S3 actions on specific bucket
resource "aws_iam_policy" "good" {
  policy = jsonencode({
    Statement = [{
      Effect   = "Allow"
      Action   = ["s3:GetObject", "s3:PutObject"]
      Resource = "arn:aws:s3:::my-bucket/*"
    }]
  })
}
