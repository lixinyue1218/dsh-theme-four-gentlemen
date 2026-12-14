# 四君子 · Four gentlemen

DeepSeek Harness Desktop 四君子中式意境主题，梅兰竹菊四套中式皮肤，配色、纹样、字体、印色各自成套。

## 预览

同一块界面换成四套皮肤，点图可看原尺寸。

<table>
  <tr>
    <td align="center" width="50%"><a href="assets/screenshot-mei.jpg"><img src="assets/screenshot-mei.jpg" width="100%" alt="梅"></a><br><sub>梅 · 纸白底，朱砂标位</sub></td>
    <td align="center" width="50%"><a href="assets/screenshot-lan.jpg"><img src="assets/screenshot-lan.jpg" width="100%" alt="兰"></a><br><sub>兰 · 幽绿底，兰叶绿标位</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="assets/screenshot-zhu.jpg"><img src="assets/screenshot-zhu.jpg" width="100%" alt="竹"></a><br><sub>竹 · 天青底，釉青标位</sub></td>
    <td align="center" width="50%"><a href="assets/screenshot-ju.jpg"><img src="assets/screenshot-ju.jpg" width="100%" alt="菊"></a><br><sub>菊 · 绢褐底，泥金标位</sub></td>
  </tr>
</table>

四套配色的色卡对照：

![四君子：梅、兰、竹、菊四套皮肤](docs/preview.svg)

| 主题 | 底纸 | 强调（浅 / 深） | 印色 |
| --- | --- | --- | --- |
| 梅 | 纸白 `#FBF7EF` | 朱砂 `#A6402C` / `#D4734F` | 朱砂 |
| 兰 | 幽绿 `#EFF2EA` | 兰叶绿 `#3B5A45` / `#8FB59A` | 朱砂 |
| 竹 | 天青 `#E9F1EC` | 釉青 `#2F6B5C` / `#7FB5A4` | 铜红 |
| 菊 | 绢褐 `#F2E5D2` | 泥金 `#835F1A` / `#C9A227` | 朱漆 |

深色有自己的纸色与强调色，代码高亮的配色也按主题收进朱、青、金三族。

## 安装

要求 DSH `^0.3.0-rc.1`。

在 DSH 里让 agent 执行（或直接用它给的 install 参数）：

```
plugin_manager install_bundle  target=@lixinyue1218/dsh-theme-four-gentlemen
```

也可以从索引装（`index.json` 在本仓库根）：

1. 设置 →「发现」→ 添加索引源：`git+https://github.com/lixinyue1218/dsh-theme-four-gentlemen.git`
2. 找到「四君子」→ 安装

装好之后在 **设置 → 四君子** 里切主题、挑字体、开关底纹/背景图/题款/闲章。

## 里面有什么

- 四套完整配色（每套 14 个界面色，浅深各一）
- 字体三角色：正文 / 控件 / 标题各自选（思源宋、宋体、仿宋、楷体、隶书、黑体、等线），代码恒等宽
- 帘纹洒金底纹，四张淡彩背景图（按主题按需加载）
- 右上角竖排题款（干支年·农历月日·时辰，跟着时间走）与朱印
- 右下角闲章，文字可自定（最多四字）
- 「朱只标你在哪」：选中会话、当前标签、发送键用主题色，其余一律纸墨

## 已知限制

- 左上角品牌字标是 Harness 内嵌的 SVG，改不了字体。
- 题款固定在右上角，打开右侧栏时可能压住栏内内容，可以关掉。
- 收编第三方插件配色用的是对方自己的类名，对方改结构时可能失效（失效只是回到原配色）。

## 许可

MIT，见 [LICENSE](LICENSE)。
