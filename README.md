# Bayya Reddy Danduri · Portfolio

The [portfolio](https://d-bayyareddy.github.io/) documents work across fitness software, web applications, Android TV, Wear OS, and interface experiments. Browse the [project index](https://d-bayyareddy.github.io/projects/) for case studies, design decisions, and source links.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` for lint checks and `npm run build` to generate the production site. Preview the static build by serving the `out/` directory, for example with `python -m http.server 3000 --directory out` after stopping the development server.

## GitHub Pages

The [deployment workflow](.github/workflows/deploy.yml) installs the locked dependencies, builds the static `out/` directory, and deploys it on pushes to `main`. The Pages publishing source is **GitHub Actions** under **Settings → Pages**. Use **Actions → Deploy portfolio to GitHub Pages** to monitor deployments or start one manually.
