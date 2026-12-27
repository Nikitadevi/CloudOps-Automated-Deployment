output "instance_id" {
  description = "EC2 web server instance ID"
  value       = aws_instance.web_server.id
}

output "public_ip" {
  description = "Public IP of the web server"
  value       = aws_instance.web_server.public_ip
}

output "private_ip" {
  description = "Private IP of the web server"
  value       = aws_instance.web_server.private_ip
}

output "website_url" {
  description = "URL of the deployed web application"
  value       = "http://${aws_instance.web_server.public_ip}"
}
