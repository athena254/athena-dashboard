---
name: git-helper
description: Git workflow assistant for commits, branches, merges, and conflict resolution. Use when working with git repos, creating commits, managing branches, or resolving conflicts. Triggers on "commit this", "create branch", "merge", "resolve conflicts", or git questions.
license: MIT
metadata:
  author: athena
  version: "1.0.0"
---

# Git Helper

Smart git workflow assistant for cleaner commits and smoother collaboration.

## When to Apply

- Creating meaningful commit messages
- Branch management strategies
- Merge conflict resolution
- Git history cleanup
- Interactive rebase assistance
- PR/merge request preparation

## Commit Message Standards

### Format
```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, no code change
- `refactor`: Code change without fix/feature
- `test`: Adding tests
- `chore`: Build, config, dependencies
- `perf`: Performance improvement
- `ci`: CI/CD changes

### Examples
```
feat(auth): add OAuth2 login support

- Implement Google OAuth provider
- Add session management
- Update user model for OAuth IDs

Closes #123
```

## Branch Strategies

### Git Flow
- `main` - Production releases
- `develop` - Integration branch
- `feature/*` - New features
- `release/*` - Release prep
- `hotfix/*` - Emergency fixes

### GitHub Flow (simpler)
- `main` - Always deployable
- Feature branches → PR → merge

### Trunk-Based
- `main` - All development
- Short-lived feature branches (< 1 day)

## Common Workflows

### Start New Feature
```bash
git checkout main && git pull
git checkout -b feature/my-feature
# ... work ...
git add -p  # Stage changes interactively
git commit
```

### Clean Up Before Push
```bash
git rebase -i HEAD~3  # Squash last 3 commits
git push -f origin feature/my-feature
```

### Resolve Merge Conflict
1. `git status` to see conflicted files
2. Edit files to resolve conflicts
3. Remove conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`)
4. `git add <resolved-files>`
5. `git commit` (or `git rebase --continue`)

## Useful Commands

```bash
# See what changed
git diff --stat
git log --oneline --graph --all

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Amend last commit message
git commit --amend

# Stage parts of a file
git add -p <file>

# Find who changed a line
git blame <file>

# Search commit messages
git log --grep="keyword"

# Cherry-pick a commit
git cherry-pick <commit-hash>
```

## Conflict Resolution Tips

1. **Understand both sides** - Read both versions before deciding
2. **Preserve intent** - Keep the logic from both branches if possible
3. **Test after** - Run tests after resolving
4. **Communicate** - Ask the other author if unsure

## PR/MR Checklist

- [ ] Descriptive title
- [ ] Clear description of changes
- [ ] Tests pass
- [ ] No merge conflicts
- [ ] Linked to issue (if applicable)
- [ ] Reviewers assigned
- [ ] Labels added

---

_Making git workflows smoother, one commit at a time._
