# CloudOps — Automated Cloud Deployment

CloudOps demonstrates infrastructure provisioning, remote configuration and frontend deployment using Terraform, Ansible and AWS EC2. This repository is a sanitized, reproducible portfolio reconstruction of the project architecture; it includes a demonstration React frontend rather than live cloud telemetry.

## Technologies

| Technology | Purpose |
|---|---|
| AWS EC2 | Cloud compute |
| Terraform | Infrastructure provisioning |
| Ansible | Remote configuration and deployment |
| Nginx | HTTP web server |
| React + Vite | Frontend and build tooling |
| Ubuntu + SSH | Linux administration and remote access |

## Architecture

```mermaid
flowchart LR
    A[EC2 Control Server] --> B[Terraform]
    B -->|Provision| C[EC2 Web Server]
    A --> D[Ansible]
    D -->|SSH| C
    C --> E[Nginx]
    E --> F[React Application]
    G[Browser] -->|HTTP| E
```

Two EC2 instances are used: an existing control node and a managed web node. Terraform creates the web node in the default VPC, and Ansible configures Nginx and deploys the built frontend.

## Repository structure

```text
terraform/       AWS provider, EC2/security group and outputs
ansible/         Inventory and configuration playbook
frontend/        React architecture dashboard (static demo)
screenshots/     Authentic implementation evidence
```

## Run the frontend locally

With Node.js 22.12+ (or a compatible newer version):

```bash
cd frontend
npm install
npm run dev
```

For a production build, run `npm run build`. The generated `dist/` directory is excluded from version control.

## AWS deployment workflow (optional)

**Do not run Terraform apply merely to publish this repository.** Provisioning creates billable AWS resources. Only reproduce this workflow in an authorized AWS environment. Use an existing Ubuntu EC2 control server with appropriate AWS permissions, Terraform, Ansible and Node.js. The template assumes the default VPC in Stockholm, a publicly routable web subnet, an existing key pair, and private connectivity from the control node to the web node.

1. In `terraform/`, run `terraform init` and `terraform plan`. Provide the valid Ubuntu AMI ID and the control node private IP as a /32 CIDR when prompted. Check the plan before applying.
2. If you intend to create resources and have reviewed costs, run `terraform apply` and inspect `terraform output`.
3. Replace `WEB_SERVER_PRIVATE_IP` in `ansible/inventory.ini` with the actual private IP and verify the local SSH key path.
4. Build the frontend using `npm install` and `npm run build` from `frontend/`.
5. From the repository root, run `ansible -i ansible/inventory.ini webservers -m ping`. If successful, run `ansible-playbook -i ansible/inventory.ini ansible/playbook.yml`.
6. Inspect the website URL from Terraform output. The example enables HTTP; production deployments should use HTTPS and appropriate security controls.

Never commit private keys, access tokens, state files, or credentials. SSH ingress is limited to the configured control node CIDR. The public HTTP endpoint is intentional for the educational web server.

## Project evidence

See [screenshots](screenshots/README.md) for the screenshots to capture and add from the real environment.

## Learning outcomes

- Provision infrastructure as code.
- Manage Linux web servers through SSH and Ansible.
- Build and deploy a static React frontend.
- Understand the relationship between cloud resources, configuration and application delivery.

## Author

Nikita Devi — B.Tech Computer Science and Engineering, Lovely Professional University.
