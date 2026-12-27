# CloudOps - Automated Cloud Deployment

## Project Overview

CloudOps is a DevOps-based project designed to automate cloud infrastructure provisioning, server configuration, and web application deployment using AWS, Terraform, and Ansible.

The project uses two AWS EC2 instances: a control server for infrastructure management and a web server for hosting a React-based application through Nginx.

## Technologies Used

| Technology | Purpose |
|---|---|
| AWS EC2 | Cloud infrastructure |
| Terraform | Infrastructure provisioning |
| Ansible | Configuration management |
| Nginx | Web server |
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| Ubuntu | Server operating system |
| SSH | Secure remote connectivity |

## Project Architecture

```mermaid
flowchart TD
    A[Developer] --> B[AWS EC2 Control Server]
    B --> C[Terraform]
    C --> D[Provision EC2 and Security Group]
    D --> E[AWS EC2 Web Server]
    B --> F[Ansible]
    F -->|SSH| E
    E --> G[Nginx Web Server]
    G --> H[React Application]
    I[User Browser] -->|HTTP| G
```

## Project Objectives

- Automate cloud infrastructure provisioning.
- Configure remote servers using Ansible.
- Deploy a React-based web application using Nginx.
- Reduce manual configuration through automation.
- Understand Infrastructure as Code and DevOps practices.

## Project Workflow

1. Configure an AWS EC2 instance as the control server.
2. Use Terraform to provision the web server and security group.
3. Establish SSH connectivity between the two instances.
4. Verify connectivity using Ansible.
5. Configure Nginx using an Ansible playbook.
6. Build the React frontend using Vite.
7. Deploy the application on the web server.
8. Access the application through a web browser.

## Repository Structure

```text
CloudOps-Automated-Deployment/
├── README.md
├── terraform/
├── ansible/
├── frontend/
└── screenshots/
```

## My Contribution

- Configured the AWS EC2 control environment.
- Created Terraform configuration files for infrastructure provisioning.
- Established secure SSH connectivity between AWS instances.
- Configured and tested Ansible for remote server management.
- Worked on React frontend development and application deployment.
- Verified infrastructure outputs and documented the project workflow.

## Learning Outcomes

- Infrastructure as Code (IaC)
- Cloud infrastructure management
- Configuration management
- Linux server administration
- SSH connectivity and remote execution
- Frontend application deployment
- DevOps automation practices

## Project Screenshots

Implementation screenshots will be added to the screenshots directory.

## Author

Nikita Devi

B.Tech Computer Science and Engineering

Lovely Professional University
