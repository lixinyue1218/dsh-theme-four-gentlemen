/**
 * 生成插件索引 index.json（DSH 插件市场格式 1）。
 *
 * 用法：
 *   node tools/make-index.mjs                 # 从 Git 提交装（默认）
 *   node tools/make-index.mjs --source npm    # 从 npm 包装（发布到 npm 之后用这个）
 *
 * 可选：
 *   --commit <40位小写 sha>   指定提交（默认读 .git 里的 HEAD）
 *   --timestamp <Unix 秒>     指定发布时间（默认当前时间；npm 包建议用
 *                             npm view <包名> time.<版本> 得到的秒数）
 *
 * 说明：不调用 git 命令，直接读 .git 里的引用文件，任何环境都能跑。
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const at = argv.indexOf(`--${name}`);
  return at === -1 ? fallback : (argv[at + 1] ?? fallback);
};

const source = flag('source', 'git');
if (source !== 'git' && source !== 'npm') {
  console.error('--source 只能是 git 或 npm');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const repoUrl = 'https://github.com/lixinyue1218/dsh-theme-four-gentlemen';

/** 读 .git 里的 HEAD，得到当前提交；兼容 refs 与 packed-refs。 */
function headCommit() {
  const gitDir = path.join(root, '.git');
  const head = fs.readFileSync(path.join(gitDir, 'HEAD'), 'utf8').trim();
  const ref = /^ref:\s*(.+)$/u.exec(head)?.[1];
  if (ref === undefined) return head;
  const loose = path.join(gitDir, ref);
  if (fs.existsSync(loose)) return fs.readFileSync(loose, 'utf8').trim();
  const packed = path.join(gitDir, 'packed-refs');
  if (fs.existsSync(packed)) {
    for (const line of fs.readFileSync(packed, 'utf8').split('\n')) {
      const [sha, name] = line.trim().split(' ');
      if (name === ref) return sha;
    }
  }
  throw new Error(`找不到 ${ref} 对应的提交，先提交一次再生成索引`);
}

const commit = flag('commit', undefined) ?? headCommit();
if (!/^[0-9a-f]{40}$/u.test(commit)) {
  throw new Error(`提交必须是 40 位小写 sha，拿到的是 ${commit}`);
}

const timestamp = Number(flag('timestamp', String(Math.floor(Date.now() / 1000))));
if (!Number.isInteger(timestamp) || timestamp < 0) {
  throw new Error('--timestamp 必须是 Unix 秒（整数）');
}

const icon = `data:image/svg+xml;base64,${fs.readFileSync(path.join(root, 'icon.svg')).toString('base64')}`;

const index = {
  format: 1,
  title: { en: 'Four gentlemen themes', 'zh-cn': '四君子主题' },
  description: {
    en: 'Chinese ink themes for the DeepSeek Harness Web UI.',
    'zh-cn': 'DeepSeek Harness 的中式主题：梅、兰、竹、菊。',
  },
  metadata: {
    categories: { 'ui-theme': { title: { en: 'Themes', 'zh-cn': '主题' } } },
  },
  plugins: [
    {
      name: manifest.name,
      title: { en: 'Four gentlemen', 'zh-cn': '四君子' },
      description: {
        en: 'Plum, orchid, bamboo and chrysanthemum themes: per-theme palette, ground, background art, type pairing, lunar colophon and spare seal, with dark-mode accents.',
        'zh-cn': '梅兰竹菊四款中式皮肤：配色、纹样、背景图、字体搭配、竖排题款与闲章，深浅两套。',
      },
      icon,
      author: 'lixinyue1218',
      homepage: repoUrl,
      repository: { url: repoUrl },
      metadata: {
        category: 'ui-theme',
        keywords: ['theme', 'chinese', 'ink', '四君子', 'plum', 'orchid', 'bamboo', 'chrysanthemum'],
      },
      versions: [
        {
          version: manifest.version,
          publishTimestamp: timestamp,
          source: source === 'npm'
            ? { type: 'npm' }
            : { type: 'git', url: repoUrl, commit },
          engines: { dsh: manifest.engines.dsh },
        },
      ],
    },
  ],
};

const out = path.join(root, 'index.json');
fs.writeFileSync(out, `${JSON.stringify(index, null, 2)}\n`, 'utf8');
console.log(`已写入 ${out}`);
console.log(`  ${manifest.name}@${manifest.version}  来源=${source}${source === 'git' ? `  提交=${commit.slice(0, 7)}` : ''}`);
console.log(`  图标 ${(icon.length / 1024).toFixed(1)}KB（上限 32KiB）`);
