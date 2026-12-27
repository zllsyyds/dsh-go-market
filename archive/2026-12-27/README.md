# 2026-12-27 市场清单备份

两份文件均从 [6eff27c](https://github.com/zllsyyds/dsh-go-market/tree/6eff27c5ed88bdc7c8362aea95fa7fcd8fdfe4df/plugins) 原样保存。这里只保留清单，不包含 npm 软件包，也不参与市场索引构建。

| 原条目 | 当前处理 |
| --- | --- |
| `@xnlsyu1224/dshgo-magpie-sync@1.0.2` | npm 查不到指定版本，暂时移出可安装列表。包恢复后先按原名称和版本复查，审核通过后再放回 `plugins/`。 |
| `dsh-relay-pool@0.9.80` | npm 查不到指定版本。市场改用通过预检的 `0.9.85`，其他字段保持不变。 |

在仓库根目录运行 `sha256sum -c archive/2026-12-27/SHA256SUMS` 可核对备份。恢复条目前请先运行 `node scripts/check.mjs archive/2026-12-27/<清单文件名>`，确认版本可用后再恢复并执行 `npm test` 和 `npm run build`。
