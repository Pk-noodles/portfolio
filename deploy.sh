#!/bin/bash
set -euo pipefail

REPO_NAME="${1:-portfolio}"
GITHUB_USER="${2:-phahkawn}"

cd "$(dirname "$0")"

if ! command -v git >/dev/null 2>&1; then
  echo "Git is not available. Install Xcode Command Line Tools first:"
  echo "  xcode-select --install"
  exit 1
fi

if [ ! -d .git ]; then
  git init -b main
fi

git add .
git commit -m "Deploy personal portfolio website" || true

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
fi

echo ""
echo "Next steps:"
echo "1. Create an empty repo at: https://github.com/new"
echo "   Name: ${REPO_NAME}"
echo "   Do NOT add README, .gitignore, or license"
echo ""
echo "2. Push your code:"
echo "   git push -u origin main"
echo ""
echo "3. Enable GitHub Pages:"
echo "   Repo Settings -> Pages -> Source: GitHub Actions"
echo ""
echo "Live URL: https://${GITHUB_USER}.github.io/${REPO_NAME}/"
