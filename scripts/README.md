# scripts/ — 构建、抓取与测试脚本

网页运行时**不会**加载这里的任何文件。它们只在开发 / 更新内容时手动运行，用来把公开素材加工成 `assets/` 下的数据、音频和 JS，以及做浏览器端回归测试。

```
scripts/
├── README.md                 本说明
├── audio_manifest.json       早期音频合成清单（archive/build_audio.py 用）
├── build/                    当前一代内容构建管线（可复用）
├── tests/                    Playwright 端到端回归测试
├── archive/                  早期（第一代）脚本，仅留档
│   └── oneoff/               一次性补丁 / 排查脚本（有历史过程，不建议再跑）
└── _work/                    下载与中间数据（不进 git，可重建）
```

## 运行前准备

- Python 3.10+，依赖：`pip install requests edge-tts zhconv playwright`
- Node.js（只有 `archive/oneoff/` 里的 JS 补丁脚本需要）
- 测试需要本机 Chrome；先启动本地站点：`python serve.py --port 8899 --no-browser`
- 所有脚本默认读取仓库根目录 `..`（由脚本自身位置计算），中间数据读 `scripts/_work/`，不再写死绝对路径。

## build/ —— 内容构建管线

### 真实语料（Tatoeba → `assets/data/tatoeba_de_*.js`）

| 顺序 | 脚本 | 作用 | 产物 / 依赖 |
| --- | --- | --- | --- |
| 1 | `fetch_tatoeba_deu_cmn_eng.py` | 下载 Tatoeba 导出：`deu_sentences.tsv.bz2`、`cmn_sentences.tsv.bz2`、`deu-cmn_links.tsv.bz2`、`deu-eng_links.tsv.bz2` | `_work/tatoeba/` |
| 2 | `fetch_tatoeba_eng_sentences.py` | 下载 `eng_sentences.tsv.bz2`（德英句对用） | `_work/tatoeba/` |
| 3 | `prepare_tatoeba_pools.py` | 清洗/筛选德中、德英句对，按词库难度与句型复杂度打分，转简体中文 | `_work/pool_cmn.json`、`_work/pool_eng_slim.json` |
| 4 | `build_corpus.py` | 按 A1–C1 配额抽样，去重，写出语料数据 | `assets/data/tatoeba_de_cmn.{js,json}`、`tatoeba_de_eng.{js,json}`（各 12,000 句） |

### 阅读逐词朗读时间轴（→ `assets/js/data-reading-timing.js`）

| 脚本 | 作用 | 依赖 |
| --- | --- | --- |
| `build_reading_sync.py` | 用 edge-tts 的 `WordBoundary` 重新合成 58 篇带音频的阅读，记录每个词的起止毫秒；同时覆盖 `assets/audio/reading/rNN.mp3` 并写 `data-reading-timing.js` | `_work/readings_dump.json`（由阅读数据导出）、`edge_tts` |

生成 `readings_dump.json` 的小命令（在仓库根目录）：

```bash
node -e "const fs=require('fs'); global.window=global; ['data-reading-listening','data-reading-long','data-reading-more','data-reading-more2','data-reading-listening-extra','data-authentic'].forEach(f=>require('./assets/js/'+f+'.js')); const r=(window.DATA_READING||[]).filter(x=>x.audio).map(x=>({id:x.id,audio:x.audio,paragraphs:x.paragraphs})); fs.writeFileSync('scripts/_work/readings_dump.json', JSON.stringify(r));"
```

### 词汇扩充（5,355 → 6,736 词 + 词典）

| 顺序 | 脚本 | 作用 | 产物 |
| --- | --- | --- | --- |
| 1 | `fetch_deutschewoeter.py` | 从 GitHub `messerliang/DeutscheWoeter` 拉取 B1–B3 教材词表与原 A1 表 | `_work/dw_words/*.js` |
| 2 | `parse_deutschewoeter.py` | 解析成 JSON，并与现有词库比对，得到新词候选 | `_work/dw_words/new_candidates.json` |
| 3 | `make_vocab_candidates.py` | 合并 DW 候选 + 站内 B2/C1 阅读/听力文本高频词（需要 `_work/b2c1_texts.json` 与 `_work/kelly_de.json` 频率表） | `_work/vocab_candidates.json` |
| 4 | `augment_candidates.py` | 手工补齐基础核心词（数字、月份、星期、季节等） | 更新 `vocab_candidates.json` |
| 5 | `extract_kaikki.py` | 在 `kaikki_de.jsonl`（Wiktionary 德语词条导出，约 1 GB，需自行下载到 `_work/`）中抽取候选词的词性、英文释义、例句、变格线索 | `_work/kaikki_selected.json` |
| 6 | `curate_vocab_expansion.py` | 过滤屈折形/过时/粗俗/错词性，补全词性、阴阳性、复数 | `_work/vocab_sel.json` |
| 7 | `build_vocab_expansion.py` | 选词、用 Google 翻译把英文释义译成中文（缓存 `_work/exp_zh_cache.json`）、生成新词条 | `_work/vocab_new_items.json` |
| 8 | `finalize_vocab_expansion.py` | 合并进 `assets/data/vocab_full.json`、`assets/js/data-vocab.js`、词典 `dict_full.json` / `data-dict-full.js`，输出音频清单 | `_work/new_vocab_audio_manifest.json` |
| 9 | `build_new_vocab_audio.py` | 为新词条批量合成 MP3（edge-tts） | `assets/audio/vocab/<id>.mp3` |
| 10 | `fix_new_genders.py` | 对照 Wiktionary 修正 13 个新名词的冠词 | 更新词库与词典 |

> 频率表 `_work/kelly_de.json` 来自 `kotoshu/frequency-list-kelly`（`data/de.json`）；`kaikki_de.jsonl` 来自 `kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl`。如只需中文释义，缓存文件 `exp_zh_cache.json` 已随 `_work` 保留，可跳过在线翻译。

### 音频修复

| 脚本 | 作用 |
| --- | --- |
| `rebuild_audio_from_manifest.py` | 读 `_work/audio_fix_manifest2.json`（60 篇听力 + 5 条每日一句 + 88 拼读例词 + 4 个变元音/ß 字母）按页面文本重新合成 mp3；支持按 kind 或 key 过滤，如 `python rebuild_audio_from_manifest.py listening` |

## tests/ —— 端到端测试（Playwright）

都默认访问 `http://127.0.0.1:8899/`，用无头 Chrome 跑，截图输出到 `scripts/_work/shots_*`（或 `tests/_shots/`）。

| 脚本 | 覆盖内容 |
| --- | --- |
| `test_smoke.py` | 全路由冒烟：各页面可打开、无控制台报错/404、语法/语音/字母/听力/阅读音频可播 |
| `test_state_persist.py` | 侧栏反复切换后页面状态保持（跟读/阅读/听力/词汇/语法/语音自测/课程/考试/教材/语料/打字/打卡/标准/分班） |
| `test_abc.py` | 吸顶头部与吸底页脚、首页「今日 15 分钟学习流」+ 自动打卡、阅读/听力正文点词查词弹窗（发音/加入复习本/从这里朗读）、打字与模考错题自动进 SRS |
| `test_sticky.py` | 各页标题栏 + 筛选/工具栏吸顶位置（紧贴顶栏，滚动与首屏一致） |
| `test_inner_scroll.py` | 阅读/听力/跟读/课程/考试题号条等内部滚动容器点击下方条目后滚动位置不回弹 |
| `test_reading_sync.py` | 阅读全文朗读逐词高亮跟随、点单词定位起播、两端对齐样式 |
| `test_audio_views.py` | 跟读句、语音卡、字母表、语法例句的音频与展示文本一致 |
| `test_layout.py` | 打字 / 写作页面满屏布局与尺寸检查 |
| `test_extras.py` | 每日打卡与等级标准页交互 |

## archive/ —— 第一代脚本（留档）

- 词库/词典构建：`build_vocab.py`、`build_vocab_v2.py`、`build_dict_full.py`、`build_authentic_materials.py`（格林童话/Kafka/DW 原版素材）
- 音频：旧版 `build_audio.py`（用 `audio_manifest.json` 批量生成）、`build_all_vocab_audio.py`、`build_vocab_audio_worker.py`
- Wikimedia Commons 真人发音：`scan_commons_de_audio.py`、`fetch_commons_audio.py`、`download_commons_audio.py`（受 429 限流，仅抓到极少数，保留作索引/重试用）
- 旧测试：`test_site.py`、`test_redesign.py`、`test_v3.py`、`test_v4.py`、`test_v5.py`（其中的数字与断言是历史版本口径，已被 `tests/` 取代）

`archive/oneoff/` 是当时做单次修补、数据去重、CSS 拼接、调试用的一次性脚本（硬编码旧路径/版本号，不保证可运行），仅作历史记录。
