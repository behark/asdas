# Security Policy

## Supported Versions

We actively support and provide security updates for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in the Car Dealership Website, please report it to us privately. We take security seriously and will respond promptly to security reports.

### How to Report

1. **Email**: Send details to security@yourdomain.com
2. **Include**: 
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### What to Expect

- **Acknowledgment**: Within 24 hours
- **Initial Assessment**: Within 72 hours  
- **Regular Updates**: Every 5 business days
- **Resolution Timeline**: Varies based on complexity

### Security Best Practices

When deploying this application:

1. **Change Default Credentials**
   - Update the default admin password immediately
   - Use strong, unique passwords

2. **Environment Variables**
   - Never commit `.env` files to version control
   - Use strong, random JWT secrets
   - Rotate secrets regularly

3. **Database Security**
   - Use strong database passwords
   - Restrict database access to authorized IPs
   - Enable SSL/TLS for database connections

4. **API Security**
   - Configure CORS properly for production
   - Use HTTPS only in production
   - Implement rate limiting

5. **File Upload Security**
   - Validate file types and sizes
   - Scan uploaded files for malware
   - Store uploads outside web root

6. **Regular Updates**
   - Keep all dependencies updated
   - Monitor for security advisories
   - Apply patches promptly

### Common Security Issues

1. **SQL Injection**: We use Prisma ORM which provides protection
2. **XSS**: Always sanitize user input and use React's built-in protections
3. **CSRF**: API uses JWT tokens which provide CSRF protection
4. **File Upload**: Validate file types and implement size limits

### Contact

For security-related questions or concerns:
- Email: security@yourdomain.com
- Create a private security advisory on GitHub

Thank you for helping keep our project secure!
