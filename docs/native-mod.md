# 用 TWR Native 取代 KubeJS

本分支没有 `kubejs/` 目录。原来由脚本实现的物品、流体、配方、标签、战利品、JEI、提示和思索，都由模组 TWR Native（`twr_native`）提供；原 `kubejs/data` 和 `kubejs/assets` 也打包在它的 jar 里。

## 安装时要增减的模组

加上：

| 模组 | 装在哪里 |
|---|---|
| TWR Native（`twr_native-1.20.1-<版本>.jar`） | 客户端和服务端都要，版本必须相同 |

去掉：

| 模组 | CurseForge 项目号 | 文件号 | 原来在哪里 |
|---|---|---|---|
| KubeJS | 238086 | 5853326 | 两端 |
| Rhino | 416294 | 5655836 | 两端 |
| KubeJS Create | 429371 | 4884096 | 两端 |
| KubeJS Immersive Engineering | 1141738 | 5910414 | 两端 |
| LootJS | 570630 | 5404565 | 两端 |
| PonderJS | 622888 | 5584244 | 只在客户端 |

整合包里没有其他模组必须依赖这六个。FTB XMod Compat 会在有 KubeJS 时用它，没有时改用原版标签，整合包没有用到这项功能。

从旧版升级时，还要删掉游戏目录里旧的 `kubejs/` 文件夹。KubeJS 和旧脚本留着，游戏照样能启动，但掉落规则会执行两遍，例如用剑割树叶会多掉一倍的植物纤维和木棍。

## 旧存档

物品和流体的编号仍是 `kubejs:…`，旧存档、任务书和研究不用改。第一次打开时，日志里会有几行 `Missing data pack mod:kubejs` 之类的警告，这是正常的。打开前请先备份。

## 改内容时去哪里

TWR Native 是单独的仓库：<https://github.com/Stardust-minus/TWRNative>。建议和本仓库放在同一个目录下，文档里的链接和 `Scripts/worldgen/` 的脚本默认按 `../TWRNative` 找它，也可以用环境变量 `TWR_NATIVE` 指定位置。

| 原来 | 现在（TWRNative 仓库内） |
|---|---|
| `kubejs/data/` | `src/main/pack/data/` |
| `kubejs/assets/`（含各语言文本） | `src/main/pack/assets/` |
| `server_scripts/` 里新增的配方 | `src/main/pack/data/the_winter_rescue/twr_recipes/` |
| `server_scripts/` 里删改的配方 | `src/main/pack/data/the_winter_rescue/recipe_patches/` |
| `server_scripts/src/tags/` | `src/main/pack/data/*/tags/` |
| `server_scripts/src/loot_tables/` | `src/main/pack/data/twr_native/loot_modifiers/` |
| `startup_scripts/`、`client_scripts/` | `src/main/java/`，见该仓库的 `ARCHITECTURE.md` |
| 窗口标题和图标（`kubejs/config/`） | 本仓库 `config/fancymenu/options.txt` 的 `[window]` 一节 |

改了数据文件要重新编译模组。临时试数值，可以在存档的 `datapacks/` 里放数据包，再执行 `/reload`；要盖过模组自带的内容，需用 `/datapack enable <名字> last` 放到最后。

合并别的分支或上游时，`kubejs/` 下的改动会显示为冲突（这边已删除）。这些改动要先搬到 TWRNative，再按“删除”解决冲突，不能直接丢掉。

| 已合并、内容也已搬到 TWRNative 的分支 | 整合包提交 | TWRNative 提交 |
|---|---|---|
| `fix/reported-issues` | `62cb7964` | `b244553` |
| 上游 `1.20` | `a9bac7d7` | `707ee8a` |
| `integration/fork-0.7.0`（JEI 说明页） | `436ed9db` | 原生版早已实现 |

`perf/kubejs-hotpath` 只是让 KubeJS 脚本跑得更快，生效的配方不变。用了 TWR Native 就不需要它，不用搬，合并时冲突直接按“删除”解决。
