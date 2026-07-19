/**
 * Frontend AI Capstone — Developer Dashboard CLI
 * A cyberpunk-themed terminal dashboard built with Node.js.
 */

import chalk from 'chalk';
import boxen from 'boxen';
import figlet from 'figlet';
import gradient from 'gradient-string';
import ora from 'ora';
import os from 'os';
import { execSync } from 'child_process';

// ─── Figlet Wrapper ─────────────────────────────────────────────────────────
const renderFiglet = (text, options) =>
  new Promise((resolve, reject) => {
    figlet.text(text, options, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });

// ─── Neon Color Palette ───────────────────────────────────────────────────────
const neon = {
  cyan: chalk.cyan,
  blue: chalk.blueBright,
  magenta: chalk.magenta,
  purple: chalk.hex('#BF00FF'),
  pink: chalk.hex('#FF10F0'),
  green: chalk.greenBright,
  dim: chalk.dim,
};

// Cyberpunk gradient for titles and accents
const cyberGradient = gradient(['#00F5FF', '#0066FF', '#BF00FF', '#FF00AA']);

// ─── Motivational Developer Quotes ────────────────────────────────────────────
const QUOTES = [
  'Code is like humor. When you have to explain it, it\'s bad. — Cory House',
  'First, solve the problem. Then, write the code. — John Johnson',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand. — Martin Fowler',
  'The best error message is the one that never shows up. — Thomas Fuchs',
  'Simplicity is the soul of efficiency. — Austin Freeman',
  'Make it work, make it right, make it fast. — Kent Beck',
  'Programs must be written for people to read, and only incidentally for machines to execute. — Harold Abelson',
  'The only way to go fast is to go well. — Robert C. Martin',
];

// ─── Utility Functions ────────────────────────────────────────────────────────

/** Pause execution for a given number of milliseconds. */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Format bytes into a human-readable string (KB, MB, GB). */
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** index).toFixed(2)} ${units[index]}`;
};

/** Return the current git branch name, or null if not in a repository. */
const getGitBranch = () => {
  try {
    return execSync('git branch --show-current', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    }).trim();
  } catch {
    return null;
  }
};

/** Pick a random item from an array. */
const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

/** Word-wrap text to a max line width for clean panel display. */
const wrapText = (text, maxWidth) => {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxWidth) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines.join('\n');
};

/** Estimate visible terminal width (accounts for wide emoji). */
const visualLength = (text) => {
  let width = 0;

  for (const symbol of text.replace(/\uFE0F/g, '')) {
    const code = symbol.codePointAt(0);
    if (code >= 0x1F300 && code <= 0x1FAFF) width += 2;
    else width += 1;
  }

  return width;
};

/** Build a labeled info line with values aligned to a fixed column. */
const infoLine = (icon, label, value) => {
  const VALUE_COLUMN = 28;
  const coloredValue = typeof value === 'string' ? neon.green(value) : value;
  const rawPrefix = `${icon}  ${label}`;
  const padding = VALUE_COLUMN - visualLength(rawPrefix);

  return `${neon.cyan(icon)}  ${neon.dim(label)}${' '.repeat(Math.max(1, padding))}${coloredValue}`;
};

/** Truncate long paths so they fit cleanly inside panels. */
const formatPath = (dirPath, maxLength = 48) =>
  dirPath.length <= maxLength ? dirPath : `...${dirPath.slice(-(maxLength - 3))}`;

/** Wrap content in a styled boxen panel. */
const createPanel = (title, content, borderColor = 'cyan') => {
  const header = cyberGradient.multiline(`  ${title}`);
  return boxen(`${header}\n\n${content}`, {
    padding: 1,
    margin: { top: 0, bottom: 1, left: 0, right: 0 },
    borderStyle: 'round',
    borderColor,
    titleAlignment: 'center',
  });
};

// ─── Data Collectors ──────────────────────────────────────────────────────────

/** Gather all system and environment data asynchronously. */
const collectDashboardData = async () => {
  const memUsage = process.memoryUsage();
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;

  return {
    developerName: os.userInfo().username,
    dateTime: new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    nodeVersion: process.version,
    osType: `${os.type()} ${os.release()}`,
    cpuArch: os.arch(),
    platform: os.platform(),
    memoryUsage: `${formatBytes(usedMem)} / ${formatBytes(totalMem)} (${((usedMem / totalMem) * 100).toFixed(1)}%)`,
    heapUsage: formatBytes(memUsage.heapUsed),
    cwd: formatPath(process.cwd()),
    gitBranch: getGitBranch(),
    quote: randomItem(QUOTES),
  };
};

// ─── Display Functions ──────────────────────────────────────────────────────────

/** Render the large ASCII title using figlet and a neon gradient. */
const displayTitle = async () => {
  const ascii = await renderFiglet('Frontend AI Capstone', {
    font: 'Slant',
    horizontalLayout: 'default',
  });
  console.log(cyberGradient.multiline(ascii));
  console.log(neon.dim('  ──────────────────────────────────────────────────────────────────────────────────────────────────────\n'));
};

/** Run the animated startup sequence with ora spinners. */
const runStartupSequence = async () => {
  const steps = [
    { text: 'Initializing neural interface...', duration: 600 },
    { text: 'Loading environment modules...', duration: 700 },
    { text: 'Scanning system architecture...', duration: 500 },
    { text: 'Syncing git repository...', duration: 600 },
    { text: 'Calibrating dashboard matrix...', duration: 500 },
  ];

  for (const step of steps) {
    const spinner = ora({
      text: neon.cyan(step.text),
      color: 'cyan',
    }).start();

    await delay(step.duration);
    spinner.succeed(neon.green(step.text.replace('...', ' ✓')));
  }

  console.log('');
};

/** Display developer profile information. */
const displayDeveloperPanel = (data) => {
  const content = [
    infoLine('👤', 'Developer', data.developerName),
    infoLine('🕐', 'Date & Time', data.dateTime),
  ].join('\n');

  console.log(createPanel('⚡  DEVELOPER PROFILE', content, 'magenta'));
};

/** Display system and runtime information. */
const displaySystemPanel = (data) => {
  const content = [
    infoLine('🟢', 'Node.js Version', data.nodeVersion),
    infoLine('💻', 'Operating System', data.osType),
    infoLine('🔧', 'CPU Architecture', data.cpuArch),
    infoLine('🌐', 'Platform', data.platform),
    infoLine('🧠', 'System Memory', data.memoryUsage),
    infoLine('📦', 'Heap Used', data.heapUsage),
    infoLine('📁', 'Working Directory', data.cwd),
    infoLine('🌿', 'Git Branch', data.gitBranch ?? neon.dim('Not a git repository')),
  ].join('\n');

  console.log(createPanel('🖥️  SYSTEM METRICS', content, 'blue'));
};

/** Display a random motivational developer quote. */
const displayQuotePanel = (quote) => {
  const wrapped = wrapText(`"${quote}"`, 58);
  const coloredQuote = wrapped
    .split('\n')
    .map((line, index) => neon.pink(`${index === 0 ? '  ' : '    '}${line}`))
    .join('\n');

  console.log(createPanel('💡  DAILY INSPIRATION', coloredQuote, 'magenta'));
};

/** Display the final "Environment Ready" status panel. */
const displayStatusPanel = () => {
  const statusText = [
    neon.green(' ✦  All systems operational'),
    neon.cyan(' ✦  Development environment ready'),
    neon.magenta(' ✦  Happy coding, developer!'),
  ].join('\n');

  console.log(
    boxen(statusText, {
      padding: 1,
      margin: 1,
      borderStyle: 'double',
      borderColor: 'green',
      title: neon.green('🚀  ENVIRONMENT READY'),
      titleAlignment: 'center',
      backgroundColor: '#0a0a0a',
    })
  );
};

// ─── Main Entry Point ─────────────────────────────────────────────────────────

const main = async () => {
  try {
    console.clear();
    await displayTitle();
    await runStartupSequence();

    const data = await collectDashboardData();

    displayDeveloperPanel(data);
    displaySystemPanel(data);
    displayQuotePanel(data.quote);
    displayStatusPanel();
  } catch (error) {
    console.error(neon.pink(`\n  ✖ Dashboard failed: ${error.message}\n`));
    process.exit(1);
  }
};

main();
