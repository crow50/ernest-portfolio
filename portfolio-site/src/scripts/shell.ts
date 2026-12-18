const shell = document.getElementById('shell') as HTMLElement;
const plain = document.getElementById('plain') as HTMLElement;
const out = document.getElementById('out') as HTMLElement;
const form = document.getElementById('prompt') as HTMLFormElement;
const input = document.getElementById('cmd') as HTMLInputElement;

const templates = new Map<string, HTMLTemplateElement>();
document.querySelectorAll<HTMLTemplateElement>('template[data-note]').forEach((t) => {
  templates.set(t.dataset.note as string, t);
});
const slugs = [...templates.keys()];

const COMMANDS = ['help', 'ls', 'cat', 'whoami', 'contact', 'resume', 'clear'];
const cmdHistory: string[] = [];
let cursor = 0;

// Output is built with textContent only. Nothing the visitor types is parsed as HTML.
function line(text: string, muted = false): void {
  const div = document.createElement('div');
  div.textContent = text;
  div.className = muted ? 'whitespace-pre-wrap text-ink-muted' : 'whitespace-pre-wrap';
  out.append(div);
}

function resolve(arg: string | undefined): string | undefined {
  if (!arg) return undefined;
  const n = Number(arg);
  if (Number.isInteger(n) && n >= 1 && n <= slugs.length) return slugs[n - 1];
  return slugs.find((s) => s === arg || s === arg.replace(/\/$/, ''));
}

const run: Record<string, (arg?: string) => void> = {
  help() {
    line('help             this list');
    line('ls               list notes');
    line('cat <name|n>     read a note');
    line('whoami           who runs this');
    line('contact          how to reach me');
    line('resume           back to the resume');
    line('clear            clear the screen (Ctrl+L)');
  },
  ls() {
    if (slugs.length === 0) return line('no notes yet');
    slugs.forEach((s, i) => {
      const t = templates.get(s) as HTMLTemplateElement;
      line(`${i + 1}  ${t.dataset.date}  ${s.padEnd(24)}${t.dataset.title}`);
    });
  },
  cat(arg) {
    if (!arg) return line('usage: cat <name|n>');
    const slug = resolve(arg);
    if (!slug) return line(`cat: ${arg}: no such note`);
    const t = templates.get(slug) as HTMLTemplateElement;
    const wrap = document.createElement('div');
    wrap.className = 'resume-copy my-2 font-serif';
    const h = document.createElement('div');
    h.className = 'font-sans font-bold';
    h.textContent = t.dataset.title ?? slug;
    wrap.append(h, t.content.cloneNode(true));
    out.append(wrap);
  },
  whoami() {
    line(`${shell.dataset.name}, ${shell.dataset.title}`);
  },
  contact() {
    line(shell.dataset.email ?? '');
  },
  resume() {
    window.location.assign('/');
  },
  clear() {
    out.replaceChildren();
  },
};

function execute(raw: string): void {
  const [cmd, ...rest] = raw.trim().split(/\s+/);
  line(`$ ${raw}`, true);
  if (!cmd) return;
  const fn = Object.hasOwn(run, cmd) ? run[cmd] : undefined;
  if (fn) fn(rest[0]);
  else line(`sh: ${cmd}: command not found. Try help.`);
}

function complete(): void {
  const parts = input.value.split(/\s+/);
  const last = parts[parts.length - 1];
  const pool = parts.length === 1 ? COMMANDS : slugs;
  const hits = pool.filter((p) => p.startsWith(last));
  if (hits.length === 1) {
    parts[parts.length - 1] = hits[0];
    input.value = parts.join(' ') + (parts.length === 1 ? ' ' : '');
  } else if (hits.length > 1) {
    line(`$ ${input.value}`, true);
    line(hits.join('  '));
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const raw = input.value;
  if (raw.trim()) {
    cmdHistory.push(raw);
    cursor = cmdHistory.length;
  }
  input.value = '';
  execute(raw);
  input.scrollIntoView({ block: 'nearest' });
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    complete();
  } else if (e.key === 'ArrowUp' && cmdHistory.length) {
    e.preventDefault();
    cursor = Math.max(0, cursor - 1);
    input.value = cmdHistory[cursor];
  } else if (e.key === 'ArrowDown' && cmdHistory.length) {
    e.preventDefault();
    cursor = Math.min(cmdHistory.length, cursor + 1);
    input.value = cmdHistory[cursor] ?? '';
  } else if (e.key === 'l' && e.ctrlKey) {
    e.preventDefault();
    run.clear();
  }
});

// Clicking the terminal focuses the prompt, unless the visitor is selecting text.
shell.addEventListener('click', () => {
  if (!window.getSelection()?.toString()) input.focus();
});

plain.hidden = true;
shell.hidden = false;
line(`${shell.dataset.name} shell. Type help.`, true);
run.ls();
input.focus();
