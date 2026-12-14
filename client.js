window.__ModuleLoader__.load({
  id: '@lixinyue1218/dsh-theme-four-gentlemen',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const SOURCE = '@lixinyue1218/dsh-theme-four-gentlemen';
    // 包名只在这两处出现（模块 id 与 SOURCE）；换正式 scope 时改这两行，
    // 图片路径由 assetRef 派生，不需要逐个改。
    const PKG = SOURCE;
    // 背景图走 Harness 的包资源路由：plugins/<包名>/assets/<文件名>。
    // 是文档相对路径（没有前导斜杠），子路径部署也成立；路由按包的 exports
    // 现场解析文件，所以不依赖 require.asset（手写包没有构建产物，那条路取不到）。
    // 交给浏览器加载的好处：只有当前主题那一张会真的下载，切主题才换图。
    const assetRef = (file) => `plugins/${PKG}/assets/${file}`;

    // ══ 字体（都用本机已装的，不外链） ══════════════════════════════════
    const FAMILIES = {
      noto: { name: '思源宋', stack: '"Noto Serif SC", "Source Han Serif SC", "Source Han Serif CN", serif' },
      song: { name: '宋体', stack: '"STSong", "SimSun", "宋体", "Songti SC", serif' },
      fangsong: { name: '仿宋', stack: '"FangSong", "仿宋", "STFangsong", "FangSong_GB2312", serif' },
      kai: { name: '楷体', stack: '"KaiTi", "STKaiti", "楷体", "Kaiti SC", serif' },
      li: { name: '隶书', stack: '"LiSu", "隶书", "STLiti", "SimLi", serif' },
      hei: { name: '黑体', stack: '"SimHei", "黑体", "Heiti SC", sans-serif' },
      deng: { name: '等线', stack: '"DengXian", "等线", "Microsoft YaHei", sans-serif' },
    };
    const KAI = '"KaiTi", "STKaiti", "楷体", "Kaiti SC", serif';
    const MONO = '"Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", Menlo, "Courier New", monospace';

    // ══ 配色 ══════════════════════════════════════════════════════════
    const PALETTES = {
      mei: {
        light: { base: '#FBF7EF', l1: '#FFFCF6', l2: '#F5EEE0', overlay: '#FFFDF9', side: '#F3ECDE', b1: '#E5DAC6', b2: '#D9CBB3', fg: '#302A24', muted: '#6E6355', brand: '#3F6357', ok: '#4E6B45', warn: '#8A6A1E', err: '#A33A2B', idle: '#B4A894' },
        dark: { base: '#17140F', l1: '#221D16', l2: '#1D1810', overlay: '#262019', side: '#1C1811', b1: '#332C22', b2: '#42382C', fg: '#EDE4D4', muted: '#A2977F', brand: '#8CBCA5', ok: '#9DBE93', warn: '#D3AE6A', err: '#E08066', idle: '#6B6252' },
      },
      lan: {
        light: { base: '#EFF2EA', l1: '#F9FBF5', l2: '#E4E9DA', overlay: '#FBFCF7', side: '#E8EDDF', b1: '#D2D8C4', b2: '#BEC6AE', fg: '#232A21', muted: '#5C6656', brand: '#3B5A45', ok: '#4A6B45', warn: '#7F6726', err: '#9A3E33', idle: '#A9B39B' },
        dark: { base: '#0F130F', l1: '#171C16', l2: '#131711', overlay: '#1B211A', side: '#111511', b1: '#263026', b2: '#364336', fg: '#E2EADF', muted: '#97A38F', brand: '#8FB59A', ok: '#8FBF95', warn: '#C9A96A', err: '#DC8573', idle: '#5A6454' },
      },
      zhu: {
        light: { base: '#E9F1EC', l1: '#F7FBF8', l2: '#DEE9E2', overlay: '#FAFDFB', side: '#DFEAE4', b1: '#C9D9D0', b2: '#B2C7BC', fg: '#1B2723', muted: '#53655D', brand: '#2F6B5C', ok: '#3F6B4A', warn: '#78601F', err: '#993E33', idle: '#9BB0A7' },
        dark: { base: '#0E1614', l1: '#16201D', l2: '#121A17', overlay: '#1A2522', side: '#111A17', b1: '#27352F', b2: '#35463E', fg: '#E1EDE6', muted: '#8FA298', brand: '#7FB5A4', ok: '#88B88F', warn: '#C4A163', err: '#DC8573', idle: '#566A62' },
      },
      ju: {
        light: { base: '#F2E5D2', l1: '#FBF2E3', l2: '#E9DAC2', overlay: '#FDF6EA', side: '#EBDCC4', b1: '#DCC9AC', b2: '#C9B18F', fg: '#2A1F19', muted: '#6A5748', brand: '#2C5468', ok: '#53663F', warn: '#8A6A1E', err: '#9B2B21', idle: '#B6A187' },
        dark: { base: '#100B07', l1: '#1B1410', l2: '#15100B', overlay: '#211813', side: '#13100A', b1: '#32251A', b2: '#443122', fg: '#F0E4D2', muted: '#A6927A', brand: '#C9A227', ok: '#8CA265', warn: '#D0874F', err: '#DF775F', idle: '#5C4634' },
      },
    };

    // 背景图铺满窗口，但要压在很低的浓度：图在浮层里（界面之上），浓度高了字会发灰
    const tokensFor = (name) => {
      const p = PALETTES[name] || PALETTES.mei;
      const l = p.light;
      const d = p.dark;
      return {
        '--dsw-alias-bg-base': { light: l.base, dark: d.base },
        '--dsw-alias-bg-layer-1': { light: l.l1, dark: d.l1 },
        '--dsw-alias-bg-layer-2': { light: l.l2, dark: d.l2 },
        '--dsw-alias-bg-overlay': { light: l.overlay, dark: d.overlay },
        '--dsw-specific-sidebar-fill': { light: l.side, dark: d.side },
        '--dsw-alias-border-l1': { light: l.b1, dark: d.b1 },
        '--dsw-alias-border-l2': { light: l.b2, dark: d.b2 },
        '--dsw-alias-label-primary': { light: l.fg, dark: d.fg },
        '--dsw-alias-label-secondary': { light: l.muted, dark: d.muted },
        '--dsw-alias-brand-primary': { light: l.brand, dark: d.brand },
        '--dsw-alias-state-success-primary': { light: l.ok, dark: d.ok },
        '--dsw-alias-state-warn-primary': { light: l.warn, dark: d.warn },
        '--dsw-alias-state-error-primary': { light: l.err, dark: d.err },
        '--dsw-alias-state-idle-primary': { light: l.idle, dark: d.idle },
      };
    };

    // ══ 底纹：只留帘纹洒金 ═════════════════════════════════════════════
    const GROUND =
      'repeating-linear-gradient(90deg, rgba(140, 110, 70, 0.05) 0 1px, transparent 1px 39px),' +
      'radial-gradient(1px 1px at 26px 38px, rgba(176, 134, 66, 0.42), transparent 1.6px),' +
      'radial-gradient(1.4px 1.4px at 104px 126px, rgba(176, 134, 66, 0.36), transparent 2px),' +
      'radial-gradient(1px 1px at 170px 74px, rgba(176, 134, 66, 0.40), transparent 1.6px)';
    const GROUND_SIZE = 'auto, 232px 196px, 232px 196px, 232px 196px';

    // ══ 朱墨双色：侧栏与头部 ═══════════════════════════════════════════
    // CSS-modules 的类名是 <hash>_<local>，hash 每次构建都变，所以按局部名匹配：
    // 以它结尾，或它后面跟一个空格（多类名的情况）。
    // :is() 保证整段是一个复合选择器，挂在前面的前缀才不会被逗号切断
    const pick = (local) => `:is([class$="${local}"], [class*="${local} "])`;
    // 朱墨常驻，不再挂开关；INK 留空即可让规则无条件生效
    const INK = '';

    // 背景图直接内联成 data URI：不依赖资源路由，链接安装也能生效。
    // 暖纸＝梅花（assets/plum.jpg，压到 1600 宽 JPEG），青瓷＝竹子（assets/bamboo.webp，2048×1152）。
    const PLUM_URL = assetRef('mei-plum.jpg');
    const PLUM = `url("${PLUM_URL}")`;
    const BAMBOO_URL = assetRef('zhu-bamboo.webp');
    const BAMBOO = `url("${BAMBOO_URL}")`;
    const ORCHID_URL = assetRef('lan-orchid.jpg');
    const ORCHID = `url("${ORCHID_URL}")`;
    const CHRYS_URL = assetRef('ju-chrysanthemum.jpg');
    const CHRYS = `url("${CHRYS_URL}")`;

    // 强调色：每个主题用自己的同类色——暖纸=朱砂、青瓷=釉青、漆金=泥金。
    // 印章另用各自的印色（THEMES.seal），所以青瓷的印仍是铜红、漆金仍是朱漆。
    //
    // 强调色挂在 body 上，不挂 html：一是深色要在同一层覆盖（见下），
    // 二是 --pi-note 里引用了 --pi-accent，声明在同一元素上才能取到深色那一档
    // （自定义属性在声明它的元素上就算好值，再往下继承）。
    // 深色开关是 Harness 自己在 body 上加的布尔属性 data-ds-dark-theme
    // （见它启动脚本里的 toggleAttribute），用同一个开关，不另外猜选择器。
    const SEAL_CSS = `
      html[data-pi-theme="mei"] { --pi-photo: ${PLUM}; --pi-photo-opacity: 0.12; }
      html[data-pi-theme="lan"] { --pi-photo: ${ORCHID}; --pi-photo-opacity: 0.18; }
      html[data-pi-theme="zhu"] { --pi-photo: ${BAMBOO}; --pi-photo-opacity: 0.18; }
      html[data-pi-theme="ju"] { --pi-photo: ${CHRYS}; --pi-photo-opacity: 0.12; --pi-photo-position: right bottom; }

      /* 纸上的记号：同一个基色（凹槽）+ 同一个强调色，只有浓度不同 */
      body[data-pi-theme] {
        --pi-note: color-mix(in srgb, var(--pi-accent) 8%, var(--dsw-alias-bg-layer-2));
        --pi-note-strong: color-mix(in srgb, var(--pi-accent) 26%, var(--dsw-alias-bg-layer-2));
      }

      body[data-pi-theme="mei"] { --pi-accent: #A6402C; --pi-accent-fg: #FBF7EF; }
      body[data-pi-theme="lan"] { --pi-accent: #3B5A45; --pi-accent-fg: #F9FBF5; }
      body[data-pi-theme="zhu"] { --pi-accent: #2F6B5C; --pi-accent-fg: #F7FBF8; }
      /* 菊的泥金对绢褐纸底只有 4.06:1，当 12px 小字用偏紧；压深一档到 4.68:1，
         色相仍是泥金的 40°，只动明度，不动族。 */
      body[data-pi-theme="ju"] { --pi-accent: #835F1A; --pi-accent-fg: #FBF2E3; }

      /* 深色下把强调色提亮一档，压在夜纸上才不发闷。兰、竹、菊直接取各自
         深色盘里已有的那一档（和浅色一样：强调色就是本主题的"叶/釉/金"），
         不新增颜色；只有梅要另做一档朱砂，因为它的强调色在浅色盘里是朱，
         深色盘里那个 #8CBCA5 是青，不是一家。 */
      body[data-ds-dark-theme][data-pi-theme="mei"] { --pi-accent: #D4734F; --pi-accent-fg: #17140F; }
      body[data-ds-dark-theme][data-pi-theme="lan"] { --pi-accent: #8FB59A; --pi-accent-fg: #0F130F; }
      body[data-ds-dark-theme][data-pi-theme="zhu"] { --pi-accent: #7FB5A4; --pi-accent-fg: #0E1614; }
      body[data-ds-dark-theme][data-pi-theme="ju"] { --pi-accent: #C9A227; --pi-accent-fg: #100B07; }
    `;

    const INK_CSS = `
      /* ── 统一颜色（不受开关影响）：品牌标与第三方插件的自有配色 ── */
      /* 字标与角标走墨；鲸保持矢量原本的颜色，不再点朱 */
      :is([class$="_brand"], [class*="_brand "]) svg,
      :is([class$="_brandName"], [class*="_brandName "]) svg { color: var(--dsw-alias-label-primary) !important; }

      /* 代码块：shiki 的默认底是纯白，压在纸上会跳出来。改成凹槽纸色，正文墨色 */
      pre.shiki,
      pre.shiki.css-variables {
        --shiki-background: var(--dsw-alias-bg-layer-2) !important;
        --shiki-foreground: var(--dsw-alias-label-primary) !important;
      }
      /* 代码外框（含语言标签那一条）跟凹槽同色，别比纸面更亮 */
      div:has(> pre.shiki) {
        background: var(--dsw-alias-bg-layer-2) !important;
      }

      /* 代码块标题条（语言 + 复制）与正文同色 */
      [data-code-block-banner] {
        background-color: var(--dsw-alias-bg-layer-2) !important;
      }

      /* 行内代码：和代码块、文件卡同一个凹槽色，不再掺强调色 */
      code:not(pre code) {
        background: var(--dsw-alias-bg-layer-2) !important;
        color: var(--dsw-alias-label-primary) !important;
      }

      /* 「已编辑 N 个文件」卡片：卡片自己带 data-changed-files，用它锚定，
         不再写 CSS-modules 哈希（哈希每次构建都变，写死等于下次升级失效）。
         标题按钮透明让卡片底色透上来；卡片落回凹槽色，去掉发白的阴影。 */
      [data-changed-files] button${pick('_header')} {
        background: transparent !important;
      }
      [data-changed-files] {
        background: var(--dsw-alias-bg-layer-2) !important;
        border-color: var(--dsw-alias-border-l1) !important;
        box-shadow: none !important;
      }

      /* 用户消息气泡：纸上的一道手迹——底取主题强调色的极淡混调，加一道同色发丝边；
         用 :has() 锚住用户文本槽，避免误伤助手消息或引用块 */
      [data-message-bubble]:has([data-slot^="conversation.user"]) {
        background: var(--pi-note) !important;
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--pi-accent) 22%, transparent);
        color: var(--dsw-alias-label-primary) !important;
      }

      /* Remote 面板：蓝框蓝字收成墨线次要色，连子元素一起压 */
      [class*="dshRemote"] { color: var(--dsw-alias-label-secondary) !important; }
      [class*="dshRemote"] * { color: var(--dsw-alias-label-secondary) !important; }
      [class*="dshRemoteSidebarEntry"],
      [class*="dshRemoteModeButton"] {
        background: transparent !important;
        border-color: var(--dsw-alias-border-l1) !important;
      }

      /* 费用药丸：白底白字收成纸底墨字 */
      [class*="cm-stat-entry"],
      [class*="cm-bbox"],
      [class*="cm-bal-amt"],
      [class*="cm-num"] {
        color: var(--dsw-alias-label-secondary) !important;
        border-color: var(--dsw-alias-border-l1) !important;
        background: transparent !important;
      }

      /* 图标一律落回墨色，朱只留给「你在这里」 */
      ${INK}${pick('_panelRow')} svg[data-icon],
      ${INK}[role="treeitem"] svg[data-icon],
      ${INK}${pick('_iconButton')} svg[data-icon] { color: color-mix(in srgb, var(--dsw-alias-label-primary) 68%, transparent); }

      /* 导航行用楷体，字距放开一点 */
      ${INK}${pick('_panelRow')} { font-family: var(--pi-kai, KaiTi, serif) !important; letter-spacing: 0.05em; }

      /* 品牌字标是 SVG 矢量，改不了字体，这里不碰 */

      /* 分组标题：楷体小字 + 一枚朱点 */
      ${INK}${pick('_sectionLabel')} { font-family: var(--pi-kai, serif) !important; font-size: 12px; letter-spacing: 0.16em; display: inline-flex; align-items: center; gap: 6px; }
      ${INK}${pick('_sectionLabel')}::before { content: ""; width: 4px; height: 4px; border-radius: 1px; background: var(--pi-accent); }

      /* 只有选中的那一行见朱；行有稳定的 data-row-key 前缀，哈希换了也不影响 */
      ${INK}[data-row-key^="session:"][class*="_selected"] {
        background: linear-gradient(90deg, color-mix(in srgb, var(--pi-accent) 9%, transparent), transparent 68%) !important;
        box-shadow: inset 2px 0 0 var(--pi-accent);
      }
      ${INK}[data-row-key^="session:"][class*="_selected"] ${pick('_title')} { font-weight: 600 !important; color: var(--dsw-alias-label-primary) !important; }

      /* 展开中的工作区，文件夹图标落朱。图标自身带色，所以压到 svg 与 use 上 */
      ${INK}${pick('_folderActive')},
      ${INK}${pick('_folderActive')} svg[data-icon],
      ${INK}${pick('_folderActive')} svg[data-icon] use { color: var(--pi-accent) !important; }

      /* 时间戳退到次要色 */
      ${INK}${pick('_time')},
      ${INK}${pick('_timestamp')} { color: var(--dsw-alias-label-secondary) !important; }

      /* 新会话：朱砂描边，不填色 */
      ${INK}${pick('_newSession')} {
        background: transparent !important;
        border: 1px solid color-mix(in srgb, var(--pi-accent) 50%, transparent) !important;
        color: var(--pi-accent) !important;
        box-shadow: none !important;
      }
      ${INK}${pick('_newSession')} svg[data-icon] { color: var(--pi-accent); }

      /* 会话顶栏：当前标签一道朱线，标题落衬线 */
      ${INK}header[data-window-drag] [role="tab"][aria-selected="true"] {
        color: var(--pi-accent) !important;
        box-shadow: inset 0 -2px 0 var(--pi-accent);
      }
      /* 应用自己还在活动标签下画了一道指示条（默认蓝），收掉它，只留上面那条朱线 */
      ${INK}header[data-window-drag] [role="tab"][aria-selected="true"]::before,
      ${INK}header[data-window-drag] [role="tab"][aria-selected="true"]::after,
      ${INK}${pick('_tabActive')}::before,
      ${INK}${pick('_tabActive')}::after { background-color: transparent !important; }
      ${INK}${pick('_crumbCurrent')} { font-family: var(--pi-fh, var(--pi-fb, serif)) !important; font-weight: 600; letter-spacing: 0.02em; }

      /* 发送 / 停止：同一颗按钮的两种状态，都用主题强调色，图标跟着字色走 */
      ${INK}button[aria-label="发送"],
      ${INK}button[aria-label="Send"],
      ${INK}button[aria-label="发送消息"],
      ${INK}button[aria-label="停止"],
      ${INK}button[aria-label="Stop"],
      ${INK}button[aria-label="停止生成"],
      ${INK}button:has(svg[data-icon*="stop"]),
      ${INK}button:has(svg[data-icon*="square"]) {
        background: var(--pi-accent) !important;
        color: var(--pi-accent-fg) !important;
        border-color: transparent !important;
      }
    `;

    // ══ 角色字体规则：正文 / 控件 / 标题 各取一种 ══════════════════════
    const roleCss = () => {
      const out = [];
      for (const [attr, key] of [['fb', 'fontBody'], ['fu', 'fontUi'], ['fh', 'fontHead']]) {
        for (const [id, family] of Object.entries(FAMILIES)) {
          out.push(`html[data-pi-${attr}="${id}"] { --pi-${attr}: ${family.stack}; }`);
        }
      }
      return out.join('\n      ');
    };

    const CSS = `
      :root {
        --pi-kai: ${KAI};
        --pi-mono: ${MONO};
        --pi-ground: ${GROUND};
        --pi-ground-size: ${GROUND_SIZE};
        --pi-photo-size: cover;
        --pi-photo-position: center top;
        --pi-photo-opacity: 0.12;
      }
      html[data-pi-photo="off"] { --pi-photo: none; }

      /* 代码高亮：shiki 的 css-variables 主题把着色都交给 --shiki-token-* 变量，
         所以不碰组件、只换变量。三族收口：朱＝关键字，青＝字符串/函数/链接，
         金＝常量/参数，注释与标点退回墨色层次。颜色全部引用主题 token，
         深浅两套自动跟着走，不需要再写一遍深色。 */
      body[data-pi-theme],
      body[data-ds-dark-theme][data-pi-theme] {
        --shiki-background: var(--dsw-alias-bg-layer-2);
        --shiki-foreground: var(--dsw-alias-label-primary);
        --shiki-token-keyword: var(--pi-accent);
        --shiki-token-string: var(--dsw-alias-brand-primary);
        --shiki-token-string-expression: color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, var(--dsw-alias-label-primary));
        --shiki-token-function: color-mix(in srgb, var(--dsw-alias-brand-primary) 82%, var(--pi-accent));
        --shiki-token-link: color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, var(--pi-accent));
        --shiki-token-constant: var(--dsw-alias-state-warn-primary);
        --shiki-token-parameter: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 76%, var(--dsw-alias-label-primary));
        --shiki-token-comment: var(--dsw-alias-label-secondary);
        --shiki-token-punctuation: color-mix(in srgb, var(--dsw-alias-label-primary) 62%, transparent);
      }
      ${roleCss()}
      ${SEAL_CSS}
      ${INK_CSS}

      ::selection { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent); }
      * { scrollbar-width: thin; scrollbar-color: var(--dsw-alias-border-l2) transparent; }
      html { -webkit-font-smoothing: antialiased; }

      /* 正文：整套界面的底子 */
      html[data-pi-fb]:not([data-pi-fb="system"]) body,
      html[data-pi-fb]:not([data-pi-fb="system"]) body * { font-family: var(--pi-fb) !important; }
      html[data-pi-fb]:not([data-pi-fb="system"]) body { letter-spacing: 0.012em; }

      /* 标题 */
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h1,
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h2,
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h3,
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h4,
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h5,
      html[data-pi-fh]:not([data-pi-fh="inherit"]) body h6 { font-family: var(--pi-fh) !important; letter-spacing: 0; }

      /* 控件：按钮、输入、下拉 */
      html[data-pi-fu]:not([data-pi-fu="inherit"]) body button,
      html[data-pi-fu]:not([data-pi-fu="inherit"]) body input,
      html[data-pi-fu]:not([data-pi-fu="inherit"]) body select,
      html[data-pi-fu]:not([data-pi-fu="inherit"]) body textarea { font-family: var(--pi-fu) !important; letter-spacing: 0; }

      /* 等宽：代码永远等宽 */
      html[data-pi-fb]:not([data-pi-fb="system"]) body pre,
      html[data-pi-fb]:not([data-pi-fb="system"]) body pre *,
      html[data-pi-fb]:not([data-pi-fb="system"]) body code,
      html[data-pi-fb]:not([data-pi-fb="system"]) body code *,
      html[data-pi-fb]:not([data-pi-fb="system"]) body kbd,
      html[data-pi-fb]:not([data-pi-fb="system"]) body samp { font-family: var(--pi-mono) !important; letter-spacing: 0 !important; }

      /* 装饰件恒用楷体 */
      html[data-pi-fb] body .pi-kai,
      html[data-pi-fb] body .pi-kai * { font-family: var(--pi-kai) !important; }
    `;

    // ══ 状态 ══════════════════════════════════════════════════════════
    const STORE = 'dsh.paper-ink.v1';
    const DEFAULTS = {
      theme: 'mei',
      fontBody: 'noto',
      fontUi: 'song',
      fontHead: 'noto',
      texture: true,
      photo: true,
      colophon: true,
      spare: true,
      spareText: '清供',
    };
    let state = { ...DEFAULTS };
    const listeners = new Set();
    let applyThemeTokens = () => {};

    // 旧版本的三个 id 迁到四君子：paper→梅、celadon→竹、lacquer→菊
    const LEGACY_THEME = { paper: 'mei', celadon: 'zhu', lacquer: 'ju' };
    const load = () => {
      try {
        const raw = window.localStorage.getItem(STORE);
        const parsed = raw ? JSON.parse(raw) : null;
        if (!parsed || typeof parsed !== 'object') return { ...DEFAULTS };
        const merged = { ...DEFAULTS, ...parsed };
        if (LEGACY_THEME[merged.theme]) merged.theme = LEGACY_THEME[merged.theme];
        if (!PALETTES[merged.theme]) merged.theme = 'mei';
        return merged;
      } catch (error) {
        return { ...DEFAULTS };
      }
    };
    const save = () => {
      try {
        window.localStorage.setItem(STORE, JSON.stringify(state));
      } catch (error) {
        /* keep the in-memory value */
      }
    };
    const sync = () => {
      const root = document.documentElement;
      const theme = PALETTES[state.theme] ? state.theme : 'mei';
      root.dataset.piTheme = theme;
      root.dataset.piFb = state.fontBody || 'system';
      root.dataset.piFu = state.fontUi || 'inherit';
      root.dataset.piFh = state.fontHead || 'inherit';
      root.dataset.piTexture = state.texture ? 'on' : 'off';
      root.dataset.piColophon = state.colophon ? 'on' : 'off';
      root.dataset.piSpare = state.spare ? 'on' : 'off';
      root.dataset.piPhoto = state.photo ? 'on' : 'off';
      // 主题也记在 body 上：强调色与代码高亮的变量在 body 这一层声明，
      // 才能和 Harness 的 body[data-ds-dark-theme] 在同一个元素上覆盖。
      if (document.body) document.body.dataset.piTheme = theme;
    };
    const update = (patch) => {
      state = { ...state, ...patch };
      save();
      sync();
      if (patch.theme || patch.photo) applyThemeTokens();
      listeners.forEach((fn) => fn());
    };
    const usePaper = () => {
      const [, force] = React.useReducer((n) => n + 1, 0);
      React.useEffect(() => {
        const fn = () => force();
        listeners.add(fn);
        return () => listeners.delete(fn);
      }, []);
      return state;
    };

    const THEMES = {
      mei: { name: '梅', note: '纸白 · 朱砂', swatch: ['#FBF7EF', '#3F6357', '#A6402C'], seal: '#A6402C', rim: 'transparent' },
      lan: { name: '兰', note: '幽绿 · 兰叶', swatch: ['#EFF2EA', '#3B5A45', '#A0412C'], seal: '#A0412C', rim: 'transparent' },
      zhu: { name: '竹', note: '天青 · 铜红', swatch: ['#E9F1EC', '#2F6B5C', '#9C4A3C'], seal: '#9C4A3C', rim: 'rgba(156, 74, 60, 0.55)' },
      ju: { name: '菊', note: '绢褐 · 泥金', swatch: ['#F2E5D2', '#C9A227', '#B4462F'], seal: '#B4462F', rim: 'rgba(201, 162, 39, 0.5)' },
    };

    const SEAL_FG = { mei: '#FBF7EF', lan: '#F9FBF5', zhu: '#E9F1EC', ju: '#F7F0E6' };

    // ══ 干支 · 农历 · 时辰 ═════════════════════════════════════════════
    const GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const DAY_CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

    const dayName = (n) => {
      if (n >= 1 && n <= 10) return '初' + DAY_CN[n];
      if (n < 20) return '十' + DAY_CN[n - 10];
      if (n === 20) return '二十';
      if (n < 30) return '廿' + DAY_CN[n - 20];
      return '三十';
    };

    // 农历十一/十二/一月按口语叫冬月、腊月、正月
    const MONTH_ALIAS = { 十一月: '冬月', 十二月: '腊月', 一月: '正月' };

    // 用浏览器自带的农历（Intl 的 chinese 日历）算月日，不自己塞历表
    const lunarMonthDay = (date) => {
      try {
        const parts = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric' }).formatToParts(date);
        const month = (parts.find((p) => p.type === 'month') || {}).value || '';
        const raw = (parts.find((p) => p.type === 'day') || {}).value || '';
        const num = parseInt(String(raw).replace(/[^\d]/g, ''), 10);
        const day = Number.isFinite(num) ? dayName(num) : String(raw);
        return (MONTH_ALIAS[month] || month) + day;
      } catch (error) {
        return '';
      }
    };

    const colophonText = () => {
      const now = new Date();
      const year = now.getFullYear();
      const gz = GAN[(year - 4) % 10] + ZHI[(year - 4) % 12];
      const shichen = ZHI[Math.floor(((now.getHours() + 1) % 24) / 2)] + '时';
      const monthDay = lunarMonthDay(now);
      return [gz + '年', monthDay, shichen].filter(Boolean).join('·');
    };

    // ══ 组件 ══════════════════════════════════════════════════════════
    function StyleSheet() {
      return h('style', { dangerouslySetInnerHTML: { __html: CSS } });
    }

    function Photo() {
      const s = usePaper();
      if (!s.photo) return null;
      return h('div', {
        'aria-hidden': true,
        style: {
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: 'var(--pi-photo)',
          backgroundSize: 'var(--pi-photo-size)',
          backgroundPosition: 'var(--pi-photo-position)',
          backgroundRepeat: 'no-repeat',
          opacity: 'var(--pi-photo-opacity)',
          mixBlendMode: 'multiply',
        },
      });
    }

    function Texture() {
      const s = usePaper();
      if (!s.texture) return null;
      return h('div', {
        'aria-hidden': true,
        style: {
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          mixBlendMode: 'multiply',
          borderTop: `1px solid ${(THEMES[s.theme] || THEMES.paper).rim}`,
          backgroundImage: 'var(--pi-ground)',
          backgroundSize: 'var(--pi-ground-size)',
        },
      });
    }

    function Colophon() {
      const s = usePaper();
      const [, tick] = React.useReducer((n) => n + 1, 0);
      React.useEffect(() => {
        const id = setInterval(() => tick(), 60000);
        return () => clearInterval(id);
      }, []);
      if (!s.colophon) return null;
      return h(
        'div',
        { 'aria-hidden': true, style: { position: 'fixed', top: '96px', right: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', pointerEvents: 'none', zIndex: 1 } },
        h('span', { className: 'pi-kai', style: { writingMode: 'vertical-rl', fontSize: '12px', lineHeight: 1.5, letterSpacing: '0.18em', color: 'var(--dsw-alias-label-secondary)', opacity: 0.85 } }, colophonText()),
        h('span', { className: 'pi-kai', style: { writingMode: 'vertical-rl', width: '26px', height: '32px', borderRadius: '2px', background: (THEMES[s.theme] || THEMES.paper).seal, color: SEAL_FG[s.theme] || SEAL_FG.paper, fontSize: '12px', lineHeight: 1.2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.3)' } }, '纸间'),
      );
    }

    function SpareSeal() {
      const s = usePaper();
      const text = (s.spareText || '').trim();
      if (!s.spare || !text) return null;
      return h(
        'div',
        { 'aria-hidden': true, style: { position: 'fixed', right: '18px', bottom: '18px', width: '30px', minHeight: '38px', padding: '6px 0', borderRadius: '2px', background: (THEMES[s.theme] || THEMES.paper).seal, color: SEAL_FG[s.theme] || SEAL_FG.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', writingMode: 'vertical-rl', fontFamily: 'var(--pi-kai)', fontSize: '12px', lineHeight: 1.3, letterSpacing: '0.04em', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)', opacity: 0.9, pointerEvents: 'none', zIndex: 1 } },
        text.slice(0, 4),
      );
    }

    function Seg({ value, options, onChange, compact }) {
      return h(
        'div',
        { style: { display: 'inline-flex', flexWrap: 'wrap', gap: '2px', padding: '3px', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '10px', background: 'var(--dsw-alias-bg-layer-2)' } },
        options.map(([key, text]) =>
          h('button', {
            key,
            type: 'button',
            'aria-pressed': value === key,
            onClick: () => onChange(key),
            style: { height: '26px', padding: compact ? '0 9px' : '0 12px', border: 0, borderRadius: '7px', cursor: 'pointer', fontSize: '12.5px', background: value === key ? 'var(--dsw-alias-bg-layer-1)' : 'transparent', color: value === key ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)', fontWeight: value === key ? 500 : 400, whiteSpace: 'nowrap' },
          }, text),
        ),
      );
    }

    function ThemeCard({ id, active, onPick }) {
      const theme = THEMES[id];
      return h(
        'button',
        { type: 'button', 'aria-pressed': active, onClick: () => onPick(id), style: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px 14px', cursor: 'pointer', textAlign: 'left', borderRadius: '10px', border: `1px solid ${active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-border-l1)'}`, background: 'var(--dsw-alias-bg-layer-1)', boxShadow: active ? '0 0 0 1px var(--dsw-alias-brand-primary)' : 'none' } },
        h('span', { style: { display: 'flex', gap: '5px' } }, theme.swatch.map((color, index) => h('i', { key: index, style: { display: 'block', width: '18px', height: '18px', borderRadius: '3px', background: color } }))),
        h('span', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, theme.name),
        h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, theme.note),
      );
    }

    function Switch({ on, onChange, label }) {
      return h(
        'button',
        { type: 'button', role: 'switch', 'aria-checked': on, 'aria-label': label, onClick: () => onChange(!on), style: { flex: 'none', position: 'relative', width: '38px', height: '22px', borderRadius: '20px', border: 0, padding: 0, cursor: 'pointer', background: on ? 'var(--pi-accent)' : 'var(--dsw-alias-border-l2)', transition: 'background 150ms ease' } },
        h('span', { 'aria-hidden': true, style: { position: 'absolute', top: '3px', left: on ? '19px' : '3px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--dsw-alias-bg-layer-1)', transition: 'left 150ms ease' } }),
      );
    }

    function Row({ title, hint, on, onChange, children }) {
      return h(
        'div',
        { style: { padding: '14px 0', borderTop: '1px solid var(--dsw-alias-border-l1)' } },
        h('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 } },
            h('span', { style: { fontSize: '14px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, title),
            h('p', { style: { margin: 0, fontSize: '12px', lineHeight: 1.6, color: 'var(--dsw-alias-label-secondary)' } }, hint)),
          h(Switch, { on, onChange, label: title })),
        children || null,
      );
    }

    const label = (text) => h('span', { style: { fontSize: '14px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, text);
    const hint = (text) => h('p', { style: { margin: 0, fontSize: '12px', lineHeight: 1.6, color: 'var(--dsw-alias-label-secondary)' } }, text);
    const field = (children) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, children);

    const fontOptions = (withInherit) => {
      const base = Object.entries(FAMILIES).map(([id, f]) => [id, f.name]);
      return withInherit ? [['inherit', '同正文'], ...base] : [['system', '不改'], ...base];
    };

    function PaperSettings() {
      const s = usePaper();
      return h(
        'div',
        { style: { maxWidth: '620px', display: 'flex', flexDirection: 'column' } },
        h('h2', { className: 'pi-kai', style: { margin: '0 0 6px', fontSize: '19px', fontWeight: 600, letterSpacing: '0.02em', color: 'var(--dsw-alias-label-primary)' } }, '四君子'),
        hint('梅兰竹菊四款皮肤，正文 / 控件 / 标题三个角色各自选字。选择记在本机。'),

        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '16px' } },
          Object.keys(THEMES).map((id) => h(ThemeCard, { key: id, id, active: s.theme === id, onPick: (v) => update({ theme: v }) }))),

        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '18px', marginTop: '18px', borderTop: '1px solid var(--dsw-alias-border-l1)' } },
          label('字体搭配'),
          hint('正文是整站的底子，控件管按钮和输入框，标题管大字号。代码永远等宽。'),
          field([h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, '正文'), h(Seg, { value: s.fontBody, options: fontOptions(false), onChange: (v) => update({ fontBody: v }), compact: true })]),
          field([h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, '控件'), h(Seg, { value: s.fontUi, options: fontOptions(true), onChange: (v) => update({ fontUi: v }), compact: true })]),
          field([h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, '标题'), h(Seg, { value: s.fontHead, options: fontOptions(true), onChange: (v) => update({ fontHead: v }), compact: true })]),
        ),

        h(Row, { title: '底纹层', hint: '帘纹与洒金，铺在所有主题的最底层。', on: s.texture, onChange: (v) => update({ texture: v }) }),
        h(Row, { title: '背景图', hint: '四君子各一张：梅、兰、竹、菊，跟着主题自动换。', on: s.photo, onChange: (v) => update({ photo: v }) }),
        h(Row, { title: '竖排题款与朱印', hint: '右上角竖排干支、农历月日与时辰，每分钟跟着走。', on: s.colophon, onChange: (v) => update({ colophon: v }) }),
        h(Row, {
          title: '闲章',
          hint: '右下角那枚小印，最多四字。',
          on: s.spare,
          onChange: (v) => update({ spare: v }),
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' } },
            h('input', {
              type: 'text',
              value: s.spareText || '',
              maxLength: 4,
              'aria-label': '闲章文字',
              placeholder: '清供',
              onChange: (e) => update({ spareText: e.target.value.slice(0, 4) }),
              style: { width: '110px', height: '32px', padding: '0 10px', borderRadius: '8px', border: '1px solid var(--dsw-alias-border-l1)', background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', fontSize: '13px' },
            }),
            h('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } }, '留空则不显示'))),
      );
    }

    function SectionIcon() {
      return h('svg', { viewBox: '0 0 24 24', width: 16, height: 16, 'aria-hidden': true, style: { display: 'block' } },
        h('rect', { x: 3.5, y: 4.5, width: 17, height: 15, rx: 2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M7 9h7M7 12.5h7M7 16h4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }),
        h('rect', { x: 14.5, y: 14.5, width: 5, height: 5, rx: 1, fill: '#A6402C' }));
    }

    // ══ 接线 ══════════════════════════════════════════════════════════
    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        state = load();
        sync();

        let disposeTokens = () => {};
        applyThemeTokens = () => {
          const tokens = tokensFor(state.theme);
          try {
            disposeTokens = ctx.theme.overrideTokens(SOURCE, tokens);
          } catch (error) {
            try {
              disposeTokens();
              disposeTokens = ctx.theme.overrideTokens(SOURCE, tokens);
            } catch (retryError) {
              console.warn('[paper-ink] token override failed', retryError);
            }
          }
        };
        ctx.effect(() => {
          applyThemeTokens();
          return () => disposeTokens();
        }, 'paper-ink palette');

        const mount = (id, order, Component) =>
          ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id, order }, Component));

        mount('paper-ink-styles', 1, StyleSheet);
        mount('paper-ink-photo', 3, Photo);
        mount('paper-ink-texture', 5, Texture);
        mount('paper-ink-colophon', 10, Colophon);
        mount('paper-ink-spare', 11, SpareSeal);

        ctx.slots.inject('settings.section', () =>
          ctx.slots.register({ name: 'settings.section', id: 'paper-ink', label: '四君子', order: 62 }, PaperSettings),
        );
        ctx.slots.inject('settings.section.icon', () =>
          ctx.slots.register({ name: 'settings.section.icon', id: 'paper-ink', order: 62 }, SectionIcon),
        );
      },
    };
  },
});
