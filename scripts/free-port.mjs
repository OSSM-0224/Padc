import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const PORT = Number(process.env.PORT || 3000);
const LOCK_FILE = path.join(process.cwd(), '.next', 'dev', 'lock');

function isPortInUse(port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host: '127.0.0.1' });
    const done = (inUse) => {
      socket.removeAllListeners();
      socket.destroy();
      resolve(inUse);
    };
    socket.setTimeout(300);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', (err) => {
      resolve(err && err.code !== 'ECONNREFUSED');
    });
  });
}

function findStaleNextPids() {
  const pids = [];
  const skipPids = new Set([process.pid, process.ppid]);

  if (process.platform === 'win32') {
    try {
      const script =
        "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'next-server|next dev|next start|start-server' } | Select-Object -ExpandProperty ProcessId";
      const output = execFileSync(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-Command', script],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      );
      for (const line of output.split(/\r?\n/)) {
        const pid = Number(line.trim());
        if (Number.isInteger(pid) && pid > 0 && !skipPids.has(pid)) {
          pids.push(pid);
        }
      }
    } catch {
      // PowerShell unavailable or no matching process
    }
    return pids;
  }

  try {
    for (const entry of fs.readdirSync('/proc', { withFileTypes: true })) {
      if (!entry.isDirectory() || !/^\d+$/.test(entry.name)) continue;
      const pid = Number(entry.name);
      if (skipPids.has(pid)) continue;

      try {
        const raw = fs.readFileSync(`/proc/${pid}/cmdline`);
        const cmd = raw.toString('utf8').replace(/\0/g, ' ').trim();
        if (
          cmd.includes('next-server') ||
          cmd.includes('next dev') ||
          cmd.includes('next start')
        ) {
          pids.push(pid);
        }
      } catch {
        // Process exited while reading /proc
      }
    }
  } catch {
    // /proc unavailable
  }

  return pids;
}

function safeKill(pid, signal) {
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
        stdio: 'ignore',
      });
      return;
    }
    process.kill(pid, signal);
  } catch {
    // Process already exited
  }
}

async function main() {
  if (await isPortInUse(PORT)) {
    const stalePids = findStaleNextPids();
    for (const pid of stalePids) safeKill(pid, 'SIGTERM');

    const deadline = Date.now() + 2500;
    while (Date.now() < deadline && (await isPortInUse(PORT))) {
      await new Promise((r) => setTimeout(r, 150));
    }

    if (await isPortInUse(PORT)) {
      for (const pid of findStaleNextPids()) safeKill(pid, 'SIGKILL');
      const hardDeadline = Date.now() + 1500;
      while (Date.now() < hardDeadline && (await isPortInUse(PORT))) {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
  }

  try {
    fs.rmSync(LOCK_FILE, { force: true });
  } catch {
    // Ignore missing lock file
  }
}

main().catch(() => process.exit(0));
