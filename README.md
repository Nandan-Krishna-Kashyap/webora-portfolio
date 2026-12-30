# WEBORA Portfolio

A responsive, static portfolio website for WEBORA, a web development business serving local businesses in Tinsukia, Assam, India.

## Pages

- `index.html` — homepage, services, skills, and selected projects
- `about.html` — about WEBORA and its AI-assisted workflow
- `projects.html` — four demonstration website concepts
- `contact.html` — email and WhatsApp links with a contact form that opens a prefilled email

All projects shown are demonstration concepts, not completed client projects.

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- SVG project artwork and favicon

No build tools or JavaScript frameworks are required.

## Preview locally

You can open `index.html` directly in a browser. For a local web server, open PowerShell in this folder and run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C` in PowerShell.

## Project folders

```text
.
├── css/style.css
├── demos/                 # Standalone demo concept pages
├── images/                # SVG project artwork and favicon
├── js/main.js
├── about.html
├── contact.html
├── index.html
└── projects.html
```

## Contact form

The contact form uses a `mailto:` link to prepare a message in the visitor's email app. It does not submit to a server. A hosted form service can be connected later if server-side delivery is needed.
