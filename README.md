# Arjanit Gojani · Developer portfolio

[Portfolio](https://arjanyy.github.io/) · [Work](https://arjanyy.github.io/#projects) · [CV](https://arjanyy.github.io/CV-Arjanit_Gojani.pdf) · [Katalogu në shqip](https://arjanyy.github.io/projects/)

I study Computer Science at the University of Prishtina. My projects range from a Java voting server to a home services platform for Kosovo. I’ve been accepted for an Erasmus+ exchange at HWR Berlin for Summer Semester 2027.

[![Arjanit Gojani’s portfolio](media/share.jpg)](https://arjanyy.github.io/)

## Explore

- Use **Ctrl + K** or **⌘ K** to jump to a project or section. The arrow keys move through results, Enter opens one and Escape closes the dialog.
- Filter the project gallery by technology or use the search box. Each entry links to its source. The detail view explains team contributions and which features require a local setup.
- Try the [Steffensen calculator](https://arjanyy.github.io/#demo) with a different number or starting guess.
- The contact form validates the fields and opens an email draft. The visitor sends the message from their mail app. The site has no form backend.
- Theme preferences stay in the browser. The layout supports keyboard navigation and reduced motion.

The English gallery lists 21 entries. The [Albanian directory](projects/) groups 19 projects and the WWW course collection. The gallery also features Museum of Objects from that collection and this portfolio. The collection includes early versions of some projects and should not be added to the project count.

## Develop locally

Use Node.js 22.12 or later and npm. The site uses React, TypeScript, Vite, CSS and Lucide. GitHub Pages can serve the checked-in output directly.

```sh
npm ci
npm run dev
```

The editable page is at `http://localhost:5173/src/`. To preview the generated homepage, run the following and open `http://localhost:5173/` after stopping the development server.

```sh
npm run build
npm run serve
```

- Edit project descriptions, tags, credits, links and contact details in [src/data.ts](src/data.ts).
- [src/Hero.tsx](src/Hero.tsx), [src/Story.tsx](src/Story.tsx), [src/Projects.tsx](src/Projects.tsx) and [src/Contact.tsx](src/Contact.tsx) hold the page sections. [src/App.tsx](src/App.tsx) connects navigation, dialogs and keyboard shortcuts.
- The template lives in [src/index.html](src/index.html). [scripts/render.tsx](scripts/render.tsx) pre-renders the React page with the compiled CSS. Edit the source and rebuild to update the generated root page and `bundle/`.
- [media/](media/) contains the supplied portrait, responsive WebP copies, project screenshots, the link preview and icon assets. For the CV, edit [scripts/cv.html](scripts/cv.html) and run `npm run cv` with Chrome installed.
- [projects/](projects/) retains the Albanian directory, four source projects, ZIP archives and two embedded web demos. Its index is maintained independently so existing links and downloads remain available.

## Check and publish

```sh
npm run build
npm test
```

The tests use Playwright Core with an installed Google Chrome and axe-core. They start a temporary local server and exercise ten viewport sizes, both themes, keyboard controls, search, project details, the calculator, contact validation and the directory. To check the deployed version, run `PORTFOLIO_URL=https://arjanyy.github.io/ npm test`.

Commit the updated source, public assets, root `index.html`, and the complete generated `bundle/` together. Push to `main`. GitHub Pages publishes the branch root. Check the Pages deployment in GitHub Actions and test the public URL after it finishes.

Geist, Instrument Serif and Mrs Saint Delafield are served locally via Fontsource. The signature is a typographic treatment of my name. Technology marks come from Devicon. The remaining icons are from Lucide. See [the license notices](media/licenses/).

## Skills in practice

- **Java and networking** — TCP, RMI, TLS, multithreading, JavaFX and Swing in Task Battle, Distributed Chat and the faculty meetings system.
- **Web and APIs** — React, JavaScript, TypeScript, Next.js, Express, NestJS, FastAPI, Python and Socket.IO in MjeshtriKS, GhostMode AI and No Child Missed.
- **Data** — relational modelling, MySQL, triggers, stored procedures, JSON, XML, DTD and XQuery in Online Library.
- **Algorithms** — BFS, DFS, numerical methods and concurrent programming. The Steffensen and concurrency examples are reconstructed learning exercises.
- **Design** — user journeys, personas, wireframes and interactive prototypes in the TEB Mobile case study.

## Projects

| Project | Technologies | Preview |
| --- | --- | --- |
| [MjeshtriKS](https://github.com/arjanyy/MjeshtriKS) | React · Express · MySQL · Socket.IO | [Open](https://arjanyy.github.io/MjeshtriKS/) |
| [Mbledhjet e fakultetit](https://github.com/arjanyy/Projekti-09-Arjanit-Gojani) | JavaFX · TCP/TLS · MySQL | [Open](https://arjanyy.github.io/Projekti-09-Arjanit-Gojani/) |
| [TEB Mobile](https://github.com/arjanyy/TEB-Mobile-UX) | UX/UI · Wireframes · HTML · CSS | [Open](https://arjanyy.github.io/TEB-Mobile-UX/) |
| [Distributed Task Battle](https://github.com/arjanyy/Projekt-Arjanit-Gojani) | Swing · TCP · RMI · JSON | Local |
| [Online Library](https://github.com/arjanyy/Online-Library) | SQL · MySQL · XML · JSON · XQuery | Local |
| [GhostMode AI](https://github.com/arjanyy/GhostMode-AI) | Python · FastAPI · Next.js · TypeScript | Local |
| [No Child Missed](https://github.com/arjanyy/No-Child-Missed) | NestJS · Next.js · TypeScript · REST | Local |
| [BFS dhe DFS](https://github.com/arjanyy/Arjanit-Gojani-BFS-DFS) | Java · Swing · Grafe · Algoritme | Local |
| [Planifikuesi i studimeve](https://github.com/arjanyy/Study-Planner) | React · Vite · localStorage | [Open](https://arjanyy.github.io/Study-Planner/) |
| [Katalogu i punëtorive](https://github.com/arjanyy/Workshop-Catalog) | JavaScript · Fetch · JSON · DOM | [Open](https://arjanyy.github.io/Workshop-Catalog/) |
| [Expense Manager](https://github.com/arjanyy/Expense-Manager) | React · JavaScript · Vite | [Open](https://arjanyy.github.io/Expense-Manager/) |
| [Katalogu i lëndëve](https://github.com/arjanyy/JavaVIII-Katalogu-i-Lendeve) | JavaScript · JSON · ECTS | [Open](https://arjanyy.github.io/JavaVIII-Katalogu-i-Lendeve/) |
| [Pasaporta digjitale](https://github.com/arjanyy/Digital-Passport) | HTML · CSS · SVG | [Open](https://arjanyy.github.io/Digital-Passport/) |
| [Distributed Chat](https://github.com/arjanyy/arjanyy.github.io/tree/main/projects/Distributed-Chat) | JavaFX · TCP · Threads | Local |
| [Serveri AES](https://github.com/arjanyy/arjanyy.github.io/tree/main/projects/AES-Server) | Java · TCP · AES-GCM · Semaphore | Local |
| [Metoda Steffensen](https://github.com/arjanyy/Steffensen-Method-Java) | Java · Analizë numerike | [Open](https://arjanyy.github.io/#demo) |
| [Java Concurrency](https://github.com/arjanyy/Java-Concurrency-Multithreading) | Threads · AtomicInteger · Fork/Join | Local |
| [Kalkulatori i zbritjeve](https://github.com/arjanyy/arjanyy.github.io/tree/main/projects/Discount-Calculator) | React · Vite | [Open](https://arjanyy.github.io/projects/Discount-Calculator/docs/) |
| [Punëtori për dy](https://github.com/arjanyy/arjanyy.github.io/tree/main/projects/Workshop-Booking) | React · Filtrim | [Open](https://arjanyy.github.io/projects/Workshop-Booking/docs/) |
| [Programimi në WWW](https://github.com/arjanyy/fshmn-programinewww-arjanitgojani) | HTML · CSS · SVG · JavaScript · React | [Open](https://arjanyy.github.io/fshmn-programinewww-arjanitgojani/) |
