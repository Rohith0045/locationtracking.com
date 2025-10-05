// Simple cross-platform runner to start server and client in parallel without 'concurrently'
const { spawn } = require('child_process');

function run(command, args) {
  const proc = spawn(command, args, {
    shell: true,           // Use shell for Windows compat
    stdio: 'inherit',      // Inherit stdio for readable logs
    env: process.env,
  });
  proc.on('exit', (code) => {
    // Preserve the first non-zero exit code
    if (code && code !== 0 && process.exitCode === undefined) {
      process.exitCode = code;
    }
  });
  return proc;
}

run('npm', ['run', 'server']);
run('npm', ['run', 'client']);