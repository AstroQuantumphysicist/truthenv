# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| 0.1.x | Yes |

## Reporting a Vulnerability

If you discover a security vulnerability in truthenv, please report it responsibly.

**Do not open a public issue.** Instead, email [linobrendler@linoia.net](mailto:linobrendler@linoia.net) with:

- A description of the vulnerability
- Steps to reproduce
- Potential impact

You should receive a response within 48 hours. If the issue is confirmed, a fix will be released as a patch version.

## Scope

truthenv is a tiny utility for reading boolean environment variables. It does not:

- Make network requests
- Access the filesystem
- Handle user input in a security-critical context
- Process untrusted data in production systems

The most realistic attack vector would be an environment variable injection that causes `envFlag` to throw unexpectedly in strict mode, which could crash a process if not caught. This is not considered a security vulnerability — it is documented behavior.

## Dependency Security

truthenv has zero dependencies. There are no supply-chain risks from third-party packages.
