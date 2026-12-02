# Exploring Networking

A responsive, learning site introducing computer networking fundamentals. It uses a documentation-style layout with a searchable lesson sidebar, chapter navigation, lesson progress, and a small landing page.

[Open the web app on GitHub Pages](https://hmz98dev.github.io/exploring-networking/)

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React icons

There is no backend. Lesson content is stored in `src/data/lessons.ts`; completed lessons are saved in the browser's `localStorage`.

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The static production site is generated in `dist/` and can be deployed to GitHub Pages, Netlify, Vercel, or any static web host. For GitHub Pages, configure the Vite base path if deploying from a repository subpath.

### GitHub Pages deployment

This repository is configured to deploy automatically to GitHub Pages whenever a commit is pushed to `master`. The workflow builds the app and deploys the `dist/` directory, including a fallback for direct links to lessons. It also asks GitHub to enable Pages for the repository if it has not already been enabled.

If automatic enablement is unavailable to the workflow, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After the workflow finishes, the site is available at [https://hmz98dev.github.io/exploring-networking/](https://hmz98dev.github.io/exploring-networking/). You can monitor deployment under the repository's **Actions** tab.

## Project structure

```text
src/
  components/
    Brand.tsx
    ContentRenderer.tsx
    Sidebar.tsx
    SiteFooter.tsx
  data/
    lessons.ts
  pages/
    HomePage.tsx
    LessonPage.tsx
  App.tsx
  index.css
  main.tsx
```

## Course outline

1. What is a computer network?
2. Network types & topologies
3. Network devices
4. Cables & transmission media
5. Ethernet & MAC addresses
6. IPv4 addressing
7. Subnet masks & CIDR
8. DHCP & ARP
9. OSI & TCP/IP models
10. TCP, UDP & port numbers
11. DNS: names to IP addresses
12. What happens when you open a website?
13. Basic troubleshooting tools
14. Network security basics
15. Putting it all together

## External image sources

The lessons use remotely hosted images and link to their source pages. Image availability and licensing are controlled by the original publishers:

- [Logtech — networking services](https://logtech.in/service)
- [Wikimedia Commons — OSI model diagram](https://commons.wikimedia.org/wiki/File:Osi-model.png)
- [DEV Community — DNS resolution flow](https://dev.to/rajesh_kumar_b7a2c16a37b1/how-dns-resolution-works-17jg)
- [Ivan Salloum — Understanding TCP](https://ivansalloum.com/understanding-tcp-and-the-three-way-handshake/)
- [EServer — Ethernet cable or fibre optic](https://e-server.com.ua/uk/poradi/ethernet-kabel-abo-optika-shho-zh-vibrati)

The project does not download or redistribute these images. The browser loads them from their respective hosts.

## Author

Developed by Mohamad Hosein Hamzenejadi.
