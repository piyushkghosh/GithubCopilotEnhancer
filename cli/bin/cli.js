#!/usr/bin/env node
'use strict';

const { execSync, spawnSync } = require('child_process');
const { existsSync, mkdirSync } = require('fs');
const path = require('path');
const os = require('os');

// ── Terminal colors ─────────────────────────────────────────────────────────
const c = {
    reset: '\x1b[0m',
    bold: '\x1b[1m',
    dim: '\x1b[2m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    white: '\x1b[97m',
};

const REPO = 'piyushkghosh/GithubCopilotEnhancer';
const BRANCH = 'main';
const TARGET = '.github'; // folder inside the repo to download

// ── Helpers ─────────────────────────────────────────────────────────────────
function log(msg) { process.stdout.write(msg + '\n'); }
function info(msg) { log(`${c.cyan}  ℹ${c.reset}  ${msg}`); }
function ok(msg) { log(`${c.green}  ✔${c.reset}  ${msg}`); }
function warn(msg) { log(`${c.yellow}  ⚠${c.reset}  ${msg}`); }
function err(msg) { log(`${c.red}  ✖${c.reset}  ${msg}`); }

function has(cmd) {
    try { execSync(`command -v ${cmd}`, { stdio: 'ignore' }); return true; }
    catch { return false; }
}

// ── Banner ───────────────────────────────────────────────────────────────────
function banner() {
    log('');
    log(`${c.bold}${c.white}  ● GitHub Copilot Enhancer${c.reset}`);
    log(`${c.dim}  AI Agent templates for GitHub Copilot in VS Code${c.reset}`);
    log('');
}

// ── Help ─────────────────────────────────────────────────────────────────────
function help() {
    banner();
    log(`${c.bold}  USAGE${c.reset}`);
    log(`    npx @piyushkghosh/copilot-enhancer init   ${c.dim}Install into current project${c.reset}`);
    log(`    npx @piyushkghosh/copilot-enhancer --help  ${c.dim}Show this help${c.reset}`);
    log('');
    log(`${c.bold}  WHAT GETS INSTALLED${c.reset}`);
    log(`    .github/`);
    log(`    ├── copilot-instructions.md  ${c.dim}(auto-loaded by Copilot)${c.reset}`);
    log(`    ├── agents/                  ${c.dim}20 specialist agents${c.reset}`);
    log(`    ├── skills/                  ${c.dim}36 domain skills${c.reset}`);
    log(`    ├── prompts/                 ${c.dim}11 prompt files${c.reset}`);
    log(`    └── scripts/                 ${c.dim}validation scripts${c.reset}`);
    log('');
}

// ── Install via git sparse-checkout ──────────────────────────────────────────
function installWithGit(cwd) {
    const tmp = path.join(os.tmpdir(), `copilot-enhancer-${Date.now()}`);
    mkdirSync(tmp, { recursive: true });

    info('Cloning repository (sparse) …');
    run('git', [
        'clone', '--depth', '1',
        '--filter=blob:none',
        '--sparse',
        `https://github.com/${REPO}.git`,
        tmp,
    ]);

    run('git', ['-C', tmp, 'sparse-checkout', 'set', TARGET]);

    info('Copying .github into your project …');
    const src = path.join(tmp, TARGET);
    const dest = path.join(cwd, '.github');

    if (existsSync(dest)) {
        warn('.github already exists — merging (existing files are kept)');
    }

    // Use cp -r to merge
    runShell(`cp -rn "${src}/." "${dest}/"`);

    // Clean up temp dir
    runShell(`rm -rf "${tmp}"`);
}

// ── Install via curl + tar (fallback) ────────────────────────────────────────
function installWithCurl(cwd) {
    const dest = path.join(cwd, '.github');
    if (!existsSync(dest)) mkdirSync(dest, { recursive: true });

    info('Downloading via curl …');
    const url = `https://api.github.com/repos/${REPO}/tarball/${BRANCH}`;
    // Extract only the copilot-kit/.github subtree, strip path prefix
    runShell(
        `curl -sL "${url}" | tar -xz --strip-components=2 -C "${dest}" --wildcards "*/copilot-kit/.github/*"`
    );
}

// ── Runner helpers ───────────────────────────────────────────────────────────
function run(cmd, args, opts = {}) {
    const r = spawnSync(cmd, args, { stdio: 'inherit', ...opts });
    if (r.status !== 0) {
        err(`Command failed: ${cmd} ${args.join(' ')}`);
        process.exit(1);
    }
}

function runShell(cmd) {
    const r = spawnSync('/bin/sh', ['-c', cmd], { stdio: 'inherit' });
    if (r.status !== 0) {
        err(`Shell command failed: ${cmd}`);
        process.exit(1);
    }
}

// ── Main ─────────────────────────────────────────────────────────────────────
function main() {
    const args = process.argv.slice(2);

    if (args.includes('--help') || args.includes('-h')) {
        help();
        process.exit(0);
    }

    if (!args[0] || args[0] !== 'init') {
        help();
        process.exit(0);
    }

    banner();
    const cwd = process.cwd();
    log(`${c.dim}  Target: ${cwd}${c.reset}`);
    log('');

    if (has('git')) {
        installWithGit(cwd);
    } else if (has('curl') && has('tar')) {
        installWithCurl(cwd);
    } else {
        err('Neither git nor curl+tar found. Please install git and try again.');
        process.exit(1);
    }

    log('');
    ok(`${c.bold}.github installed successfully!${c.reset}`);
    log('');
    log(`${c.dim}  Next steps:${c.reset}`);
    log(`  ${c.cyan}1.${c.reset} Open your project in VS Code`);
    log(`  ${c.cyan}2.${c.reset} Use ${c.bold}@orchestrator${c.reset} in Copilot Chat to start`);
    log(`  ${c.cyan}3.${c.reset} Run ${c.bold}python .github/scripts/checklist.py .${c.reset} for validation`);
    log('');
}

main();
