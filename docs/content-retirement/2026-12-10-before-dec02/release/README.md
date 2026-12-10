# GitHub 与 Cloudflare 正式发布 — 2026-12-10

已发布并完成正式域名验收。

- 网站：https://keeyakauto.com/export-services/buying-guide/
- 西语：https://keeyakauto.com/es/export-services/buying-guide/
- GitHub main代码提交：https://github.com/kwtop/keeyakauto/commit/863496f1aee745aff8e59e09e60b8de2cb53798f
- Cloudflare生产部署：a00c425a-983a-4350-a8f6-087d4d3464b5
- 部署地址：https://a00c425a.keeyakauto.pages.dev
- 生产原版本：30a12604-39a1-4c83-95b1-4ed224c77165

## 正式验收

- 20篇旧文、40个英西规范网址均已撤下；普通网址的HTML和Markdown均404。
- 保留17篇文章，34个语言页面均200；完整正文、canonical、互相hreflang、schema、Markdown正文与ETag/304检查通过。
- 英西目录均17篇、3个推荐卡、6个分类，无旧文链接。
- 6个不同正文图片资源全部200。
- sitemap576个规范网址，英文288、西语288，恰好减少清单40项。
- GSC明确显示“Sitemap submitted successfully”，随后表格状态Success，发现576页。此次无URL索引请求、无临时删除工具操作。
- 生产配置SHA256：49624f124f02c107ef59e684140eb4a1b6e9f37108dede3a99c62aa76c9424da，与发布前相同，D1等现有运行绑定保留。

## 缓存处理

初次部署后仍发现旧静态响应，控制台按具体旧文与目录URL清理缓存，未执行全站缓存清除。最终增加运行时精确路径404拦截，普通旧网址验收通过。见cache-resolution.json与回归测试。

## 验证与备份

本地check、build、SEO检查已通过；运行时旧缓存回归2项及原Markdown9项通过。初始冻结包7479个静态文件逐项SHA256匹配，运行时修复仅更新Worker。

备份：D:/keeyak/keeyakauto/checkpoints/buying-guide-before-dec02-20261210/before.zip

ZIP SHA256：acbcec5a2875328c5c82c31cc626f7013e800c4d24189ee508aab68982c549fb

凭据：live-verification.json、artifact-summary.json、github.json、gsc-sitemap.json、cache-resolution.json。最终记录提交仅更新文档，不改变Cloudflare部署代码。
