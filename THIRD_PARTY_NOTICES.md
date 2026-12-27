# 个人分支的代码与数据来源

## 版权和许可沿革

本分支基于 [ccch1mneyyy/dsh-go-market 9b4951e](https://github.com/ccch1mneyyy/dsh-go-market/tree/9b4951edfd598c218a3d2b2d9778d7774ef5f58b)。上游市场程序的权利归原作者和各贡献者。原始脚本、测试、文档、schema 和 platforms 下的静态报告均可从该快照查阅。

2026-12-27（北京时间），zllsyyds 在个人分支调整了 Telegram 清单，将失效的 Magpie 清单归档，更新反代池并备份原清单，调整工作流、文档和验证脚本，补充许可检查与源码标识。参见 6eff27c、c69aeb0、3c03701 和本次提交。个人分支延续上游的 [GNU AGPL 第 3 版](LICENSE)，未更换许可证。AGPL-3.0-only 是本分支对随附第 3 版文本的标识，不替上游作者授予其他版本的许可。

Copyright (c) 2026 zllsyyds 仅适用于本分支独立创作的部分。[本分支源码](https://github.com/zllsyyds/dsh-go-market) 可直接获取。LICENSE 中 Free Software Foundation 的署名属于许可证正文。

## 仓库内保留的第三方材料

- [vendor/native-schema](vendor/native-schema/README.md) 来自私有 dsh-app 4f03e98e 的 sdk/plugin-kit/schema，SDK 0.1.0。Copyright (c) 2026 DSH-TUI (ccch1mneyyy)，[MIT](vendor/native-schema/LICENSE)。来源依据是上游随附记录，个人分支未重新访问私有仓库。
- [离线测试包](test/fixtures/README.md) 来自 npm，Copyright (c) 2026 Leon Liu (liustack)，MIT。原件 [@liustack/modlens@3.27.2](test/fixtures/liustack-modlens.json) 和 [@liustack/modsearch@5.10.11](test/fixtures/liustack-modsearch.json) 各自包含 package/LICENSE。旁边的 JSON 保存下载地址、版本、时间、完整性摘要和历史查询结果。
- plugins、candidates 和 archive 里的条目是索引和备份。各插件按具体版本的 npm 包及其作者声明授权。市场程序的许可不替代插件许可。JSON 不插入注释，两个原始清单的摘要见 [SHA256SUMS](archive/2026-12-27/SHA256SUMS)。

## 构建环境

个人分支按 tar 8 的读取接口调整了 scripts/core.mjs 和离线测试，继续在内存中检查 npm 包。市场自身的许可也写入了 package.json 和锁文件。

以下依赖由 npm 单独安装，不并入插件代码。精确版本、来源、摘要和间接依赖见 [package-lock.json](package-lock.json)。

- [@deepseek-ai/dsh-plugin-market-index@0.2.1-rc.2](https://www.npmjs.com/package/@deepseek-ai/dsh-plugin-market-index/v/0.2.1-rc.2) · MIT
- [ajv@8.20.0](https://www.npmjs.com/package/ajv/v/8.20.0) · MIT
- [semver@7.8.6](https://www.npmjs.com/package/semver/v/7.8.6) · ISC
- [spdx-expression-parse@4.0.0](https://www.npmjs.com/package/spdx-expression-parse/v/4.0.0) · MIT
- [spdx-license-list@6.12.0](https://www.npmjs.com/package/spdx-license-list/v/6.12.0) · CC0-1.0
- [tar@8.2.2](https://www.npmjs.com/package/tar/v/8.2.2) · BlueOak-1.0.0
