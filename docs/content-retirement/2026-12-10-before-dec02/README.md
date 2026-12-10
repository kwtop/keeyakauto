# Buying Guide 旧文删除 — 2026-12-10

**已上传GitHub和Cloudflare，并通过正式域名验收：撤下20篇文章，英文和西语合计40个网址；保留17篇近期文章。新版sitemap已提交GSC，显示Success及576个发现页面。没有提交GSC临时删除请求。**

日期边界为2026-12-02，不含当天。现有旧文没有独立的datePublished，按页面实际标注的dateModified识别，20篇均为2026-11-16；12月2日及之后新增或重写的文章保留。

## 已撤下的20篇

| 英文标题 | 日期依据 | 英文路径 | 西语路径 |
|---|---|---|---|
| Car Import Documents Checklist: China Export to Arrival | 2026-11-16 / dateModified | `/export-services/buying-guide/car-import-documents-checklist/` | `/es/export-services/buying-guide/car-import-documents-checklist/` |
| Car Export Payment Terms: Deposits, Transfers and Order Changes | 2026-11-16 / dateModified | `/export-services/buying-guide/car-order-payment-and-changes/` | `/es/export-services/buying-guide/car-order-payment-and-changes/` |
| Imported Car Warranty and After-Sales Support: What to Confirm | 2026-11-16 / dateModified | `/export-services/buying-guide/car-warranty-and-after-sales/` | `/es/export-services/buying-guide/car-warranty-and-after-sales/` |
| Car Import Requirements: Can You Import This China-Market Car? | 2026-11-16 / dateModified | `/export-services/buying-guide/check-car-import-eligibility/` | `/es/export-services/buying-guide/check-car-import-eligibility/` |
| How to Compare Car Export Quotes from China | 2026-11-16 / dateModified | `/export-services/buying-guide/compare-car-export-quotes/` | `/es/export-services/buying-guide/compare-car-export-quotes/` |
| Import Cars from China to Algeria: New and Used Car Routes | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/algeria/` | `/es/export-services/buying-guide/countries/algeria/` |
| Import Cars from China to Bolivia: Requirements and Costs | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/bolivia/` | `/es/export-services/buying-guide/countries/bolivia/` |
| Import Cars from China to Chile: Approval, Costs and Shipping | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/chile/` | `/es/export-services/buying-guide/countries/chile/` |
| Import Chinese Cars to Colombia: EVs, Costs and Documents | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/colombia/` | `/es/export-services/buying-guide/countries/colombia/` |
| Import Cars from China to Ecuador: Rules, Costs and ECUAPASS | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/ecuador/` | `/es/export-services/buying-guide/countries/ecuador/` |
| Import Cars from China to Egypt: Taxes, ACID and Documents | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/egypt/` | `/es/export-services/buying-guide/countries/egypt/` |
| Import Cars from China to Mexico: Tariffs and Requirements | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/mexico/` | `/es/export-services/buying-guide/countries/mexico/` |
| Import Cars from China to Morocco: Customs, Costs and Registration | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/morocco/` | `/es/export-services/buying-guide/countries/morocco/` |
| Import Cars from China to Peru: New and Used Car Checks | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/peru/` | `/es/export-services/buying-guide/countries/peru/` |
| Import Cars from China to Tunisia: FCR, Taxes and Requirements | 2026-11-16 / dateModified | `/export-services/buying-guide/countries/tunisia/` | `/es/export-services/buying-guide/countries/tunisia/` |
| EXW, FOB and CIF Car Shipping: Costs and Responsibilities | 2026-11-16 / dateModified | `/export-services/buying-guide/exw-fob-cif-car-shipping/` | `/es/export-services/buying-guide/exw-fob-cif-car-shipping/` |
| How to Buy a Car from China | 2026-11-16 / dateModified | `/export-services/buying-guide/how-to-buy-cars-from-china/` | `/es/export-services/buying-guide/how-to-buy-cars-from-china/` |
| New vs. Used Cars from China | 2026-11-16 / dateModified | `/export-services/buying-guide/new-vs-used-cars/` | `/es/export-services/buying-guide/new-vs-used-cars/` |
| Used EV Battery Health Check: How to Read the Report | 2026-11-16 / dateModified | `/export-services/buying-guide/used-ev-battery-report/` | `/es/export-services/buying-guide/used-ev-battery-report/` |
| Car Delivery Checklist: Arrival Inspection After Import | 2026-11-16 / dateModified | `/export-services/buying-guide/vehicle-arrival-checklist/` | `/es/export-services/buying-guide/vehicle-arrival-checklist/` |

包括10篇通用采购旧文和10篇国别指南。按规范路径成对撤下。不是只从列表隐藏：40个HTML详情页均不再生成，40个网址从sitemap和Markdown响应清单中移除。

## 保留与页面清理

保留17篇近期 Buying Guide 文章，包括这几天新增的采购、车型选型、验车、成本、运输和售后全文。对34个英西保留页面逐页核对，自canonical与语言配对有效，全部正文段落与修改前正式构建一致。

清理目录分类、国别区、页脚导航、旧锚点、文章内旧链接和结构化数据引用。内嵌正文保留文字，取消指向旧页的链接；删除导航条目。车型页推荐链接在数据层过滤，浏览器加载后不会因React重新渲染恢复旧链接。Buying Guide保留3个推荐卡片和6个分类；清除了空国别区及按钮。

每日发布导入程序已读取撤下清单，防止旧源码或后续选稿意外恢复这些网址；后续规范网址检查只允许本清单中的40项减少，其余原网址仍需保留。没有更改现有定时任务时间或取消每日4篇发布。

## 备份与验收

- 备份：`D:\keeyak\keeyakauto\checkpoints\buying-guide-before-dec02-20261210/before.zip`，608个文件，包含40个旧详情页HTML及修改前源码；ZIP内全部文件SHA256已逐项校验。
- ZIP SHA256：`acbcec5a2875328c5c82c31cc626f7013e800c4d24189ee508aab68982c549fb`。
- 原始研究稿目录未修改，原文保留在源码及备份中，可恢复。
- npm run check：506文件，0错误、0警告、3提示。
- npm run test:seo：9项通过，客户端依赖图检查通过。
- npm run build：成功；576个规范网址，英文288、西语288；较基线616恰好减少40个，其他规范网址无减少。
- 全站157,942条站内链接检查：0条指向已撤下路径或旧目录锚点；结构化数据0条旧文引用。
- 本地HTTP：40个旧网址全部404，34个保留页面全部200。
- 本地浏览器：英西目录在1280px与390px下均显示17篇、3个推荐卡和6个分类，图片加载正常，无横向溢出；检查英文Corolla与西语二手Seagull加载后的推荐链接。

凭据：[selection.json](selection.json)、[backup-verification.json](backup-verification.json)、[build-verification.json](build-verification.json)、[http-verification.json](http-verification.json)、[browser-verification.json](browser-verification.json)。

## 修改位置

- `src/data/withdrawnBuyingGuides.json`：明确的20篇路径及旧锚点清单。
- `src/data/guidePublication.ts`：发布与推荐链接过滤。
- `src/lib/withdrawn-guide-links.ts`、`src/middleware.ts`：英西页面的旧链接与schema清理。
- `src/data/buyingGuideLibrary.ts`、Buying Guide目录和国别动态路由、`src/pages/guides/index.astro`：移除旧页及入口。
- `src/data/vehicleBuyerChecks.ts`、Corolla FAQ：避免交互组件恢复旧链接。
- `src/i18n/es.json`：同步目录description；`public/_redirects`：旧国家目录别名不再指向已移除锚点。
- 每日导入/验收脚本、流程README与既有SEO回归检查随本次发布范围同步。

正式发布记录见 [release/README.md](release/README.md)。40个旧地址已从正式域名分别验证HTML和Markdown均为404；34个保留页面均为200，正文、canonical、hreflang、schema及完整Markdown与发布包一致。

## 正式运行时修复

部署后发现少数普通旧网址仍可由上游静态缓存返回旧正文。限定清理40个旧网址及英西目录缓存后，增加Functions运行时的精确撤下清单拦截，在静态回退之前返回404、no-store和noindex。英西GET/HEAD与HTML/Markdown组合、编码路径、无尾斜线及现有页面通行回归均通过；原有9项Markdown检查通过。Markdown集成检查的示例已改为仍在发布的文章。
