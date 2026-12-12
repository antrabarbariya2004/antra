# antra

Personal portfolio of **Antra Kumari**, MBA student at Chandigarh University, data analyst and product builder.

The look is calm and editorial: warm paper and ink, soft rose, butter, sky and sage accents, and a
serif display face with an italic for emphasis. Chandigarh's Open Hand appears in the hero as a quiet
nod to home. Every section opens with its own motion, built to feel smooth and deliberate rather than
busy.

## Highlights

- **Opening sequence:** four soft squares count the page in, fill the screen and slide apart.
- **Hero poster:** the name rises letter by letter while the Open Hand draws itself and sways.
- **Smooth scrolling** with Lenis, synced frame by frame with GSAP ScrollTrigger.
- **Work gallery** that pins and travels sideways on wide screens, with cards that tilt toward the
  pointer and grow into full-screen case views through shared layout animation.
- **Section curtains:** two-colour panels sweep away as each section arrives.
- **Scroll storytelling:** text that lights up word by word, skill rows that react to scroll speed
  and a timeline that draws itself.
- **Accessible by default:** reduced-motion support throughout, keyboard focus styles, a skip link,
  semantic landmarks and screen-reader text for every animated element.

## Stack

| Area      | Choice                                                                     |
| --------- | -------------------------------------------------------------------------- |
| Framework | [React](https://react.dev) 19, TypeScript (strict)                         |
| Build     | [Vite](https://vite.dev)                                                   |
| Styling   | [Tailwind CSS](https://tailwindcss.com) 4 with design tokens               |
| Motion    | [GSAP](https://gsap.com) (ScrollTrigger, SplitText, DrawSVG, ScrambleText) |
| Layout FX | [Motion](https://motion.dev) for shared layout and exit animations         |
| Scrolling | [Lenis](https://lenis.darkroom.engineering)                                |
| Fonts     | Fraunces and Instrument Sans, self-hosted via Fontsource                   |
| Quality   | ESLint, Prettier, GitHub Actions CI                                        |

## Project structure

```text
src/
├── app/                 App shell, smooth scroll and intro providers
├── components/
│   ├── layout/          Header, footer, preloader, progress bar
│   ├── sections/        One folder per page section (hero, work, about, …)
│   └── ui/              Reusable motion primitives and controls
├── content/             All copy and project data, typed
├── hooks/               Shared React hooks
├── lib/                 GSAP setup and motion helpers
└── styles/              Design tokens and global styles
```

Content lives apart from components, so updating a project or the bio never means touching layout
code. Edit the files in `src/content/` and the whole site follows.

## Getting started

Requires Node 20.19 or newer (see `.nvmrc`).

```bash
npm install
npm run dev
```

| Script                 | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Starts the dev server               |
| `npm run build`        | Type-checks and builds to `dist/`   |
| `npm run preview`      | Serves the production build locally |
| `npm run lint`         | Lints with ESLint                   |
| `npm run format`       | Formats with Prettier               |
| `npm run format:check` | Checks formatting without writing   |

## Deployment

The site is a static build. On [Vercel](https://vercel.com), import the repository and keep the
defaults: `vercel.json` sets the framework, build command, output folder and long-term caching for
hashed assets. Any static host works the same way with the contents of `dist/`.

## Credits

Designed and built by Antra Kumari. Inspired by the architecture of Chandigarh.
