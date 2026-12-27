variable "ami_id" {
  description = "Ubuntu AMI ID in eu-north-1"
  type        = string
}

variable "ssh_allowed_cidr" {
  description = "Private IP of the control server in CIDR format"
  type        = string
}

variable "key_name" {
  description = "Existing EC2 key pair in eu-north-1"
  type        = string
  default     = "cloudops-ansible-key"
}

resource "aws_security_group" "web_sg" {
  name        = "cloudops-web-sg"
  description = "Security group for CloudOps web server"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = [var.ssh_allowed_cidr]
  }

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "web_server" {
  ami                         = var.ami_id
  instance_type               = "t3.micro"
  key_name                    = var.key_name
  vpc_security_group_ids      = [aws_security_group.web_sg.id]
  associate_public_ip_address = true

  tags = {
    Name = "CloudOps-Web-Server"
  }
}
