# AWS Infrastructure Baseline

This Terraform baseline provisions the core primitives for MVP phase 1:

- VPC with public/private subnets across 2 AZs
- ECS cluster (for API, bot-engine, market-data workloads)
- RDS PostgreSQL 16 Multi-AZ
- ElastiCache Redis (primary + replica)
- ALB for API ingress
- S3 bucket for exports/reports
- CloudWatch log groups

## Not Yet Included (intentionally deferred)

- ECS services/task definitions/ASGs (deploy from CI once images are published)
- WAF and CloudFront distribution wiring
- NATS 3-node cluster provisioning (to be added in phase 2 module)
- Route53 + ACM cert automation

## Usage

```bash
cd infra/aws/terraform
terraform init
terraform plan -var-file=terraform.tfvars
terraform apply -var-file=terraform.tfvars
```

## Cost Notes

For `< 3000 USD/month`, keep EC2 instance classes conservative in staging and scale ECS task counts gradually during cohort rollout.
