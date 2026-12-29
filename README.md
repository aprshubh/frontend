# NAVYAROOP frontend

[Public repository](https://github.com/aprshubh/frontend) · TypeScript and Vite

Install Git, Node.js 24 with npm, and VS Code. Open **Terminal → New Terminal** in VS Code. Check your tools with `git --version`, `node -v`, and `npm -v`.

## First setup

Choose just one option. The repository already contains package.json, index.html and src at its root.

### A. You are in a parent folder such as Projects

```sh
git clone https://github.com/aprshubh/frontend.git
cd frontend
code .
```

This creates one frontend folder. If the code command is unavailable, use **File → Open Folder** and select the cloned frontend folder.

### B. You already opened an empty frontend folder in VS Code

```sh
git clone https://github.com/aprshubh/frontend.git .
```

The final dot means the current directory. Skip cd frontend. If this folder already has project files, do not clone over them. Use the existing checkout or choose a new empty folder.

## Install and run

In the folder containing package.json, run these commands in the VS Code terminal.

```sh
npm ci
npm run dev
```

npm ci installs the locked dependencies into node_modules. Keep the terminal open and Ctrl+click the Local URL printed by Vite. The port can vary. Stop with Ctrl+C. If PowerShell blocks npm.ps1, use npm.cmd ci and npm.cmd run dev.

No Python or environment file is needed for the main site. Student accounts are local to your browser. For the optional admin demo, create .env.local beside package.json with `VITE_DEMO_ADMIN_PASSWORD=choose-a-demo-only-value` and restart Vite. Sign in as admin@navyaroop.com with that value. Vite exposes client variables to browsers. Never use a real password here. The demo provides no server-side access control.

## Next time

Open the folder containing package.json and run `npm run dev`. To get team updates, save your changes, stop the server and run the following on a clean checkout.

```sh
git switch main
git pull --ff-only origin main
npm ci
npm run dev
```

You can skip npm ci if dependencies have not changed and node_modules is present.

## Contribute

With write access, start from updated main and use a separate branch. Replace the example branch name, file and commit message as needed.

```sh
git switch -c feature/update-home
git status
git add src/main.ts
git diff --cached
git commit -m "Update home page"
git push -u origin feature/update-home
```

Open a pull request to main on GitHub. Without write access, fork the repository and push to your fork instead.

## Build

`npm run build` checks TypeScript and builds the homepage. The current Vite production configuration only includes index.html. Use the development server for the other HTML pages, including /academy.html and /auth.html.
