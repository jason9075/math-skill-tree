# Math Skill Tree

An interactive, game-inspired map of the mathematics behind robotics, physics simulation, computer vision, and SLAM. Explore the prerequisite relationships between mathematical concepts rather than following a single linear syllabus.

**[Open the interactive skill tree](https://jason9075.github.io/math-skill-tree/)**

## Features

- 64 skills organized across 15 mathematics courses, from precalculus to differential geometry and stochastic processes.
- Bottom-up progression: select any node to highlight its prerequisites and subsequent skills.
- Compact formula cards with a relevant Wikipedia article for every skill, course filters, bilingual search, and adjustable zoom.
- Symbol legends on formula cards that say what each symbol stands for, such as position versus velocity.
- On phones, browse skills by course or switch to the interactive tree. Formula cards open as readable bottom sheets.
- Nord-inspired dark theme with emoji-based skill icons.
- English by default, with a Traditional Chinese language toggle.
- Mark skills as mastered; progress is saved locally in your browser.

## Learning scope

The tree covers precalculus, linear algebra, single- and multivariable calculus, analytic geometry, differential equations, numerical analysis, optimization, calculus of variations, probability and statistics, stochastic processes, abstract algebra, differential geometry, projective geometry, and engineering mathematics.

It includes Fourier analysis, Lie groups and algebras (SO(3), SE(3)), Bayesian filtering, Kalman filtering, nonlinear least squares, and the mathematical foundations of SLAM. The relationships are a learning guide, not a strict or exhaustive curriculum.

## Run locally

No package manager, build step, server-side code, or API key is required.

```sh
git clone https://github.com/jason9075/math-skill-tree.git
cd math-skill-tree
just dev
```

Open [http://localhost:8080](http://localhost:8080) in a modern browser. Without [just](https://github.com/casey/just), run `python3 -m http.server 8080` instead.

## Project structure

- `index.html` — application shell and controls
- `style.css` — Nord theme and responsive layout
- `app.js` — skill definitions, prerequisite graph, layout algorithm, translations, and interactions
- `Justfile` — local development command (`just dev`)
- `.nojekyll` — serves the static files as-is on GitHub Pages

All data and interactions run client-side. Mastery and language preferences use browser local storage; they do not sync between devices or different website origins.

## Deploy your own copy

Fork the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub Pages serves the static files directly.

## Contributing

Corrections to formulas, prerequisite relationships, course classifications, translations, and accessibility are welcome. When adding a skill, use a unique, stable ID, list its direct prerequisite IDs, and avoid cycles in the graph. Existing skill IDs should remain stable to preserve saved progress.

## License

Released under the [MIT License](LICENSE).
