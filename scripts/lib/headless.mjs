// A headless Chromium page driven over the DevTools protocol, with no
// dependencies: Node's own fetch and WebSocket talk to Playwright's headless
// shell. Shared by shoot.mjs (screenshots) and make-og.mjs (the share image).
import { spawn } from 'node:child_process';
import { join } from 'node:path';

// Playwright's headless shell: the desktop Chrome and Edge on the studio machine
// hand the URL to their running window and never write a file.
const CHROME = join(
  process.env.LOCALAPPDATA ?? '',
  'ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe',
);

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Starts the browser and opens one blank page. Returns:
 *   send(method, params)   a DevTools command
 *   evaluate(js)           run in the page; a returned promise is awaited
 *   once(event)            resolves the next time that DevTools event fires
 *   errors                 console errors, uncaught exceptions and CSP refusals so far
 *   close()                shuts the browser down
 */
export async function openPage() {
  const chrome = spawn(
    CHROME,
    [
      '--remote-debugging-port=0',
      '--disable-gpu',
      '--hide-scrollbars',
      // Lets a scripted tap start audio, so the playing state can be photographed.
      '--autoplay-policy=no-user-gesture-required',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );

  // The shell announces its debugging address on stderr.
  const browserWs = await new Promise((resolve, reject) => {
    let seen = '';
    const timer = setTimeout(() => reject(new Error('headless shell did not start')), 20000);
    chrome.stderr.on('data', (chunk) => {
      seen += chunk;
      const match = seen.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
  });

  try {
    const port = new URL(browserWs).port;
    const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve);
      socket.addEventListener('error', reject);
    });

    const errors = [];
    let nextId = 0;
    const pending = new Map();
    const waiters = new Map();
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const { resolve, reject } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
        return;
      }
      if (message.method === 'Runtime.exceptionThrown') {
        errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
      }
      if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
        errors.push(`${message.params.entry.text} ${message.params.entry.url ?? ''}`.trim());
      }
      if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
        errors.push(message.params.args.map((a) => a.value ?? a.description).join(' '));
      }
      waiters.get(message.method)?.();
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
      });
    const once = (method) => new Promise((resolve) => waiters.set(method, resolve));
    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? 'page script failed');
      return result.result.value;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Log.enable');
    return {
      send,
      once,
      evaluate,
      errors,
      close() {
        socket.close();
        chrome.kill();
      },
    };
  } catch (error) {
    chrome.kill();
    throw error;
  }
}
