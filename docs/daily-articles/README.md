# KEEYAK Auto 每日文章发布

用户已授权每天从 `D:/关键词研究汇总/keeyakauto/文章` 选择 4 篇不同主题文章，接入网站、翻译、发布 Cloudflare，最后在 GSC 提交站点地图并请求索引。本流程在本聊天中每日北京时间 10:00 执行，首次计划为 2026-12-05。每次运行先读取项目 AGENTS.md，以其当前规则为准。

## 稿源与计数

- 网站项目为 `D:/keeyak/keeyakauto/workspace`。`source-inventory.json` 保存来源清单，`publication-state.json` 保存真正完成的发布与待办，`runs/YYYY-MM-DD.md` 保存当日结果。初始清单中的 `unassessed` 表示尚未核对线上版本。
- 每轮重新扫描来源。只处理完整英文正文稿。中文规划、研究记录、核验报告、提示词和清单供编辑参考。忽略大小写识别 `_ZH`、`_zh` 和 `00` 规划文件，并读取标题、正文和编辑元数据判定稿件性质。汽车版本核对这类文章的文件名也会含 `verification`，仍属于可发布正文，不能仅因该词排除。
- 每个北京时间日期最多处理 4 篇不同的英文文章，每篇来自不同主题目录，核心采购问题也需有区别。西语配对不另计篇数。选择从未发布或未使用当前来源版本的稿件，按主题上次发布顺序轮换。
- 以来源相对路径、SHA256、目标规范网址和线上实际正文核对版本。核查当日记录及尚未完成的批次，同日重启继续原批次。来源不足时报告实际数量。
- 研究稿注明更新既有页面，或者与现有文章搜索意图一致时，保留原网址。文章元数据中的建议路径需结合已有内容核实。不同来源若实际映射到同一目标网址，在同一批次只处理一次，综合保留可核实的有效内容。
- 2026-12-10 用户要求撤下12月2日之前的 Buying Guide 旧文，英西共40个网址，清单在 `src/data/withdrawnBuyingGuides.json`。旧页仅有11月16日修订日期，按该日期识别；12月2日及之后的重写稿保留。不得通过每日导入或旧源码重新生成已撤下网址，遇到目标重合时换选其他合格稿；恢复须有用户新指令。`docs/content-retirement/2026-12-10-before-dec02/` 记录本地操作、备份和是否已正式发布，不能把本地撤下当作线上状态。

## 正文接入

- 完整阅读选定稿件与所属规划、核验记录。以稿源的采购问题、关键词、长尾词、算例和来源为编辑基线，使用自然的 B2B 英语。重新核对影响采购判断的政策、车型参数、费用口径与引用。无法核实的核心事实应换选其他合格稿，保留待确认原因。
- 只把正文及必要引用发布到网站。稿件采用多种格式，包括 `ARTICLE_BODY_START/END`、`ARTICLE_START/END`、YAML front matter 和单独的编辑元数据。正确定位 H1、正文终点、参考来源，排除编辑规划、关键词附表和审核结论。
- 采购指导入口及文章通常由 `src/data/buyingGuideLibrary.ts`、`procurementGuides.ts`、`buyingGuideExpansions.ts` 及 `src/pages/export-services/buying-guide/[article].astro` 组织。国别稿检查 `destinationGuides.ts` 与 `countryGuideExpansions.ts`。
- 车型采购/对比稿由 `src/data/vehicleBuyingArticles.json`、`vehicleBuyingArticles.ts`、`src/pages/guides/comparisons/[article].astro` 及 `VehicleBuyingGuide.astro` 组织。读取实际渲染来源，避免只更新一处却仍被另一份正文覆盖。
- 新稿使用与意图相符的既有分类及模板，加入栏目可见入口与相关内链。保留全文的段落、表格、例算、清单和逐段来源，不用短摘要代替完整稿。修改原文标题或主题时记录原因。
- 图片优先选择站内真实、已批准且适合主题的素材。准确写 alt，保证桌面与手机裁切。必要生图遵守当前 draw-ui 入口和内置 imagegen 流程。图片内容与来源真实对应，避免伪造交付、客户或检测证据。

## 翻译与验收

- 英文编辑和预览完成后，再同步本批涉及的西语。当前公开语言为英文与拉美西语 `es-419`，路径前缀 `/es/`。日后语言范围以当前项目配置为准。
- 同步全文、表格、来源、链接、相关入口、Title、description、图注、alt 与结构化数据。更新 `vehicleBuyingArticles.es.json` 或 `src/i18n/es.json`、`es-interface.json`、`es-islands.json` 等实际依赖的翻译位置，保证实际页面完整显示。
- 保留各语言参数、单位、事实与来源一致，确认自 canonical、相互 en/es/x-default、真实日期。旧页保留原始发布日期，只更新实际发生修改的文章日期。
- 运行 `npm run check`、`npm run build`、`npm run test:seo` 和与实际改动相关的既有校验。检查本批每个语言的全文、引用、表格、内链及图片，预览桌面与 390px 手机阅读效果。
- 构建后的 sitemap 必须含本批所有可索引规范网址，语言配对完整，原有应保留网址不能消失。`npm run build` 的 postbuild 会生成 sitemap 和 Markdown 响应文件，核对它们与本批正文相同。

## Cloudflare 正式发布

- 读取当前工作区与当前线上版本记录，确认本批发布范围及并行修改。保留用户已完成的页面变更。用当前完整且已验收的构建产物发布，避免从旧线上副本回写工作区。
- 目标为现有 Cloudflare Pages 项目 `keeyakauto`、生产分支 `main` 和 `https://keeyakauto.com`，账号 profile 为既有 `keeyaktech`。每次仍核对实际项目、域名、生产部署及 runtime bindings。
- `workspace/wrangler.jsonc` 是本地预览配置，D1 ID 为占位值，发布前必须处理这个已知差异。使用项目既有的独立冻结发布目录及生产 Pages 配置，完整包含当前静态产物、Functions Worker、`_headers`、`_redirects`、`_routes.json` 和 Markdown 资源。可参考 `D:/keeyak/keeyakauto/checkpoints/cloudflare-keeyakauto-20261125-comparison-es/` 的发布凭据和验收记录。
- 保持既有 D1、Access、Turnstile、后台权限和统计规则。禁止把本地预览配置的占位值部署到生产。完成已授权的正常发布，无需反复询问上传方式。
- 当前 Wrangler 的 Functions 构建使用 `pages functions build functions --outdir <冻结目录>/assets/_worker.js`，产物应为含 `index.js` 的目录；部署时沿用 `--no-bundle`。不要将已弃用 `--outfile` 生成的 multipart 文件当作 JavaScript 上传。`_routes.json` 保持覆盖 `/*` 的 Markdown 协商路由，Functions 路由清单另存于发布目录。
- 用 Wrangler 上传并确认正式部署切换成功。部署结果不明时先查询实际正式版本与线上正文，再决定是否重试。
- 发布后从正式域名核验本批每种语言返回 200、正文为本次版本、图片和内链正常、canonical/hreflang/结构化数据正确。读取正式 sitemap 并确认所有本批规范网址已列出，记录部署编号及前一版本。只有这些验证通过才计为已上线。

## Sitemap 与 GSC

- 每轮先续办 `pendingGsc` 中较早日期的待提交网址，取得回执或记录当次阻塞后再推进当天新批次。已上线文章不因 GSC 待办再次计入当天 4 篇，也不因配额失败重新部署。达到 Google 实际配额时保留队列，下一次执行再做新的 Inspection 和 Live Test。
- 提交发生在正式页面验收通过之后。用官方浏览器工具控制已登录的 Wang Chrome，现场核对账号 `keeyaktech@gmail.com` 与资源 `sc-domain:keeyakauto.com`。2026-12-04 已通过浏览器看到这两个身份标识，后续仍以当次页面为准。
- 站点地图从正式 robots.txt 和项目构建结果确定，当前为 `https://keeyakauto.com/sitemap.xml`。在该域名的 GSC Sitemaps 报告提交/重新提交这个正式地址，记录可见提交回执、上次读取时间、状态和发现页面数。尚在处理或读取失败要按实际状态记录。
- 本批英文和西语网址都列入待提交队列。逐个做当前 URL Inspection，已收录的记录并跳过，未收录的做新的 Test live URL。只有明确可编入 Google 索引时点击 Request indexing，并在看见 Indexing requested/已请求编入索引后记录成功。
- 与既有 `keeyak-search-console-url` 定时任务共用每日记录。先读取 `C:/Users/Administrator/.codex/automations/keeyak-search-console-url/memory.md`、`C:/Users/Administrator/Documents/ChatGPT/New project/gsc-keeyakauto-YYYY-MM-DD.md`、相关当日 JSON 和本项目发布状态。每个北京时间日期全站合计最多确认 10 个不同网址，服从 Google 实际配额。
- 每个回执及时写回本项目当日记录和上述既有 Auto 当日记录，便于 17:22 的索引任务去重。同一网址已收录、已有成功请求回执或请求结果不明时，保留状态并核查，不盲目重提。
- 发生配额耗尽、登录或权限问题、验证码或浏览器安全阻塞，保存具体断点和待处理网址，结束受阻操作。GSC 失败保留已上线成果，下次优先续办提交。提交回执与实际收录结果分别记录。

## 每次交付

记录主题、来源完整路径与 SHA256、来源版本、更新或新增、每种语言正式网址、实际修改位置、验证结果、发布时间、Cloudflare 部署号、sitemap 提交/读取结果和逐网址 GSC 回执。报告完成篇数及剩余事项；同日达到 4 篇后只继续该批未完成步骤。
