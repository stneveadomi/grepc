// Installs, tests and builds the webview for `npm run build:spa` (used by vscode:prepublish).
import { spawnSync } from 'node:child_process';

// `npm run` exports the user's npm config to child processes as npm_config_* variables.
// npm treats an inherited npm_config_allow_scripts like the --allow-scripts flag and rejects
// it in a project install (EALLOWSCRIPTS), so a user-level allow-scripts setting would break
// the nested `npm ci`. Dropping the variable is safe: npm still reads the setting from .npmrc.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => name.toLowerCase() !== 'npm_config_allow_scripts'));

for (const command of ['npm ci', 'npm run test:coverage', 'npm run build:production']) {
    const result = spawnSync(command, { cwd: 'webview-ui/grepc-webview', env, stdio: 'inherit', shell: true });
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}
