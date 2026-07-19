# Frontend AI Capstone — Developer Dashboard CLI

A cyberpunk-themed developer dashboard that runs in your terminal. Built with Node.js and styled with neon colors, ASCII art, animated spinners, and bordered panels.

## Features

- Large ASCII title rendered with **figlet**
- Animated startup sequence with **ora** spinners
- Developer profile and live system metrics
- Git branch detection
- Random motivational developer quotes
- Colorful bordered panels powered by **boxen**, **chalk**, and **gradient-string**

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

## Installation

```bash
cd frontend-ai-capstone
npm install
```

## Usage

Launch the dashboard:

```bash
npm start
```

## Tech Stack

| Package           | Purpose                          |
| ----------------- | -------------------------------- |
| `chalk`           | Neon terminal colors             |
| `boxen`           | Styled bordered panels           |
| `figlet`          | Large ASCII title                |
| `gradient-string` | Cyberpunk gradient effects       |
| `ora`             | Animated loading spinners        |

## Project Structure

```
frontend-ai-capstone/
├── package.json    # Dependencies and npm scripts
├── index.js        # Dashboard entry point
└── README.md       # Project documentation
```

## License

MIT
