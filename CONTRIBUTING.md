# Contributing to Sikkim-monastery 🌄

Thank you for your interest in contributing to **Sikkim-monastery**!  
We appreciate every contribution, whether it’s fixing bugs, improving the UI, adding features, enhancing documentation, or suggesting ideas.

This document will guide you through the contribution process and help maintain a smooth workflow for everyone involved.

---

# Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Project Setup](#project-setup)
- [Forking the Repository](#forking-the-repository)
- [Cloning the Repository](#cloning-the-repository)
- [Installing Dependencies](#installing-dependencies)
- [Running the Project](#running-the-project)
- [Creating a New Branch](#creating-a-new-branch)
- [Making Changes](#making-changes)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pushing Changes](#pushing-changes)
- [Creating a Pull Request](#creating-a-pull-request)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Need Help?](#need-help)

---

# Code of Conduct

Please be respectful and professional while interacting with maintainers and contributors.

We aim to create a welcoming and positive environment for everyone.

---

# Ways to Contribute

You can contribute in many ways:

- Fixing bugs
- Improving UI/UX
- Optimizing performance
- Adding new features
- Improving documentation
- Refactoring code
- Writing cleaner code
- Fixing responsive issues
- Enhancing accessibility

---

# Project Setup

Follow these steps to set up the project locally.

---

# Forking the Repository

1. Open the repository on GitHub.
2. Click the **Fork** button at the top-right corner.
3. This creates your own copy of the repository.

---

# Cloning the Repository

Clone your forked repository using Git:

```bash
git clone https://github.com/YOUR_USERNAME/Sikkim-monastery.git
```

Move into the project directory:

```bash
cd Sikkim-monastery
```

---

# Installing Dependencies

Install all required dependencies:

```bash
npm install
```

or if the project uses yarn:

```bash
yarn install
```

---

# Running the Project

Start the development server:

```bash
npm run dev
```

or

```bash
yarn dev
```

The project should now run locally.

---

# Creating a New Branch

Before making changes, create a separate branch.

```bash
git checkout -b feature/your-feature-name
```

Example:

```bash
git checkout -b feature/navbar-redesign
```

For bug fixes:

```bash
git checkout -b fix/footer-overflow
```

---

# Making Changes

While contributing:

- Follow the existing folder structure.
- Keep code readable and maintainable.
- Use meaningful variable and function names.
- Avoid unnecessary changes.
- Test your changes before submitting.
- Ensure responsive design works properly.

---

# Commit Message Guidelines

Write clear and meaningful commit messages.

## Good Examples

```bash
git commit -m "Added responsive navbar"
```

```bash
git commit -m "Fixed image loading issue"
```

```bash
git commit -m "Improved monastery card layout"
```

## Avoid

```bash
git commit -m "update"
```

```bash
git commit -m "changes"
```

---

# Pushing Changes

Push your branch to GitHub:

```bash
git push origin feature/your-feature-name
```

Example:

```bash
git push origin feature/navbar-redesign
```

---

# Creating a Pull Request

After pushing your changes:

1. Open your forked repository on GitHub.
2. Click on **Compare & Pull Request**.
3. Add a proper title and detailed description.
4. Explain:
   - What changes were made
   - Why the changes were needed
   - Screenshots (if UI changes)
5. Submit the Pull Request.

---

# Pull Request Guidelines

Before submitting a PR, ensure that:

- The project builds successfully.
- No existing functionality is broken.
- Your code follows project conventions.
- PR focuses on a single issue or feature.
- Unnecessary files are removed.
- Merge conflicts are resolved.

---

# Reporting Bugs

Found a bug?

Please create an issue and include:

- Bug description
- Steps to reproduce
- Expected behavior
- Screenshots (if possible)
- Device/browser information

---

# Suggesting Features

Have an idea to improve the project?

Open an issue and describe:

- The feature idea
- Why it would be useful
- Possible implementation approach

---

# Best Practices

- Pull latest changes before starting work.
- Keep PRs small and focused.
- Avoid pushing directly to the main branch.
- Communicate clearly in issues and PRs.

---

# Keeping Your Fork Updated

Sync your fork with the original repository:

```bash
git remote add upstream https://github.com/GHostSr-afk/Sikkim-monastery.git
```

Fetch latest updates:

```bash
git fetch upstream
```

Merge updates:

```bash
git checkout main
git merge upstream/main
```

---

# Need Help?

If you have any questions:

- Open an issue
- Start a discussion
- Reach out to the maintainers

We’re happy to help contributors get started 🚀

---

# Thank You ❤️

Your contributions help improve this project and are greatly appreciated.

Happy Coding! 🚀