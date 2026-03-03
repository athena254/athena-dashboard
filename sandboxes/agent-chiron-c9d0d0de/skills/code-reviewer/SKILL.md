---
name: code-reviewer
description: Automated code review for quality, security, and best practices. Use when reviewing code, checking PRs, or auditing code quality. Triggers on "review this code", "check for issues", "audit my code", or "code review".
license: MIT
metadata:
  author: athena
  version: "1.0.0"
---

# Code Reviewer

Comprehensive code review skill for quality, security, and best practices analysis.

## When to Apply

- Reviewing pull requests
- Checking code before commit
- Auditing existing codebases
- Security vulnerability scanning
- Performance optimization suggestions

## Review Categories

### 1. Code Quality
- Readability and maintainability
- Naming conventions
- Code organization and structure
- DRY principle adherence
- Function/method complexity

### 2. Security
- Input validation
- SQL injection risks
- XSS vulnerabilities
- Authentication/authorization issues
- Sensitive data exposure
- Dependency vulnerabilities

### 3. Performance
- Algorithm efficiency
- Memory leaks
- Unnecessary computations
- Caching opportunities
- Database query optimization

### 4. Best Practices
- Language-specific idioms
- Design patterns
- Error handling
- Logging practices
- Documentation completeness

### 5. Testing
- Test coverage gaps
- Test quality
- Edge case handling
- Mock/stub appropriateness

## Usage

```
# Review a specific file
review <file-path>

# Review multiple files
review <file-pattern>

# Full project review
review --project

# Security-focused review
review --security <file-path>

# Performance-focused review
review --performance <file-path>
```

## Output Format

For each issue found:
1. **Severity**: Critical | High | Medium | Low | Info
2. **Category**: Security | Performance | Quality | Best Practice | Testing
3. **Location**: file:line
4. **Issue**: Description of the problem
5. **Suggestion**: How to fix it
6. **Example**: Code snippet showing the fix (when applicable)

## Supported Languages

- JavaScript/TypeScript
- Python
- Rust
- Go
- Java
- C/C++
- Ruby
- PHP

## Integration with Other Skills

Works well with:
- `react-best-practices` for React/Next.js code
- `react-native-skills` for mobile code
- `web-design-guidelines` for frontend code

---

_This skill enhances code quality through systematic review and actionable feedback._
