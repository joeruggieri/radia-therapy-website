# GitHub CLI Commands for Account Switching and Repo Creation

## 1. Switch to a Different GitHub Account (Project Only)

### First, authenticate with your other GitHub account:

```bash
gh auth login
```

- Choose "GitHub.com"
- Choose "HTTPS" (or SSH if you prefer)
- Choose "Login with a web browser"
- Follow the prompts to authenticate with your other account

### Verify you're logged in as the correct account:

```bash
gh auth status
```

### Set local git config to match the new account:

```bash
git config user.name "Your Other Account Name"
git config user.email "your-other-account@example.com"
```

## 2. Push This Repo as a New Project to GitHub

### Initialize git repository (if not already done):

```bash
git init
```

### Add and commit all files:

```bash
git add .
git commit -m "Initial commit: Radia Ruggieri therapy website"
```

### Create a new repository on GitHub and push:

```bash
gh repo create radia-therapy-website --public --source=. --remote=origin --push
```

**Command breakdown:**

- `radia-therapy-website` - Repository name (change as desired)
- `--public` - Make repository public (use `--private` for private)
- `--source=.` - Use current directory as source
- `--remote=origin` - Set up origin remote
- `--push` - Push local commits to GitHub

### Alternative: Create repo interactively:

```bash
gh repo create
```

This will prompt you for repository name, visibility, etc.

## Verify Everything

### Check remote repository:

```bash
git remote -v
```

### Check which account you're authenticated as:

```bash
gh auth status
```

### Check local git configuration:

```bash
git config user.name
git config user.email
```
