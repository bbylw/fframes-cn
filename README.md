<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/fframes-wordmark-dark.svg" />
    <img alt="fframes" src="public/brand/fframes-wordmark.svg" width="290" align="bottom" />
  </picture>&emsp;&emsp;<a href="https://trendshift.io/repositories/266160?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-266160" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/266160" alt="fframes on Trendshift" width="180" align="bottom" /></a>
</p>

<p align="center">
  <b>真正够快的视频氛围编程框架。</b>
</p>

<p align="center">
  <a href="https://crates.io/crates/fframes"><img alt="crates.io" src="https://img.shields.io/crates/v/fframes.svg" /></a>
  <a href="https://docs.rs/fframes"><img alt="docs.rs" src="https://img.shields.io/docsrs/fframes" /></a>
  <a href="https://x.com/fframes_rust"><img alt="@fframes_rust on X" src="https://img.shields.io/badge/X-@fframes__rust-black.svg" /></a>
</p>

https://github.com/user-attachments/assets/9fdfd7b6-121b-4b49-bbf4-6f34d240f3a5

---

## 它是用来做什么的

fframes 是一个用代码渲染视频的框架。假设你不会亲手为一条视频写上几千行代码，我们的目标就是：为你的 AI agent 提供**快速、高效**的迭代速度，为你提供**出色、真正好用的实时预览**，以及**业内最快的渲染速度**（比 remotion 快 30 倍以上）。

## 开始使用

从一个 skill 开始，让你常用的 AI agent 做点你想要的视频，然后不断迭代。

```sh
npx skills add https://fframes.studio
```

## 视频在代码里如何构成

每一帧都是一棵由 Rust 函数返回的 SVG 树，用 `svgr!` 宏书写。下面摘自
[examples/hello-world](https://github.com/dmtrKovalenko/fframes/tree/main/examples/hello-world/src/hello_world.rs)，有删节：一个方块沿时间轴移动，一行文字打印当前帧。

<details>
<summary><b>展开代码</b></summary>

```rust
impl Video for HelloWorldVideo<'_> {
    const FPS: usize = 30;
    const WIDTH: usize = 1920;
    const HEIGHT: usize = 1080;

    fn duration(&self) -> fframes::Duration<'_> {
        fframes::Duration::Seconds(30.)
    }

    fn audio(&self) -> AudioMap<'_> {
        AudioMap::none()
    }

    fn render_frame(&self, frame: Frame, ctx: &FFramesContext) -> fframes::Svgr<'_> {
        fframes::svgr!(
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1920 1080"
                width={ctx.current_video_size.width}
                height={ctx.current_video_size.height}
            >
                <rect
                    x="400"
                    y="400"
                    width="200"
                    height="200"
                    fill="blue"
                    transform={frame.animate(fframes::timeline!(
                        at 0., animate Transform::translate(0, 0) => Transform::translate(200, 480), Easing::Linear,
                        at 2. => 6.0, animate Transform::translate(200, 480) => Transform::translate(750, -400), Easing::Linear,
                        at 6.0 => 10.0, animate Transform::translate(750, -400) => Transform::translate(1310, 480), Easing::Linear,
                    ))}
                />

                <text
                    x="100"
                    y="440"
                    font-family="JetBrains Mono"
                    font-size="74"
                    font-weight="500"
                    fill="#3b5563"
                >
                    {format!("This frame index: {}, second: {:.2}", frame.index, frame.seconds())}
                </text>
            </svg>
        )
    }
}
```

</details>

## 原生预览

用 `cargo run --release -- preview` 播放你的项目。点击画面暂停，再用
`,` 和 `.` 逐帧步进。[查看原生播放器及其控制方式](https://github.com/dmtrKovalenko/fframes/tree/main/fframes-native-player/)。

<a href="https://github.com/dmtrKovalenko/fframes/tree/main/fframes-native-player/">
  <img src="public/native-preview.webp" width="800" alt="原生播放器暂停在 GPU 渲染的场景上，下方是胶片条与三条音频轨" />
</a>

<a name="inspiration"></a>

## 示例

点击海报观看视频，或点击项目名浏览源码。

- [影片与发布](#影片与发布)
- [着色器与-3d](#着色器与-3d)
- [音频与视频](#音频与视频)
- [动画与渲染](#动画与渲染)

在项目根目录，用 `just preview podcast` 打开原生播放器，或用 `just render podcast` 导出。对于带 `editor/editor-bridge` 目录的项目，`just run podcast` 会打开 Web 编辑器。把 `podcast` 换成下面任意项目名。

### 影片与发布

#### [fframes-intro](https://github.com/dmtrKovalenko/fframes/tree/main/examples/fframes-intro)

这段 128 秒的[发布视频](https://x.com/0xfflock/status/2104432561200279774)让动画与配乐的节拍同步。

<a href="https://github.com/user-attachments/assets/9fdfd7b6-121b-4b49-bbf4-6f34d240f3a5">
  <img alt="观看 fframes-intro" src="public/examples/fframes-intro.jpg" width="640" />
</a>

#### [signal-lab](https://github.com/dmtrKovalenko/fframes/tree/main/examples/signal-lab)

一段 24 秒的运动研究，包含动态产品界面、图表与一段技术讲解。

<a href="https://github.com/user-attachments/assets/d03e5fe7-4782-4a67-9571-e435ed367477">
  <img alt="观看 signal-lab" src="public/examples/signal-lab.jpg" width="640" />
</a>

#### [made-of-motion](https://github.com/dmtrKovalenko/fframes/tree/main/examples/made-of-motion)

一段 20 秒的参考影片改编，融合像素画、透视轮播、热成像着色器与矢量水墨。

<a href="https://github.com/user-attachments/assets/3c51ccae-3541-4c79-817c-f544cf83e415">
  <img alt="观看 made-of-motion" src="public/examples/made-of-motion.jpg" width="480" />
</a>

#### [beta](https://github.com/dmtrKovalenko/fframes/tree/main/examples/beta)

我们的 beta 发布视频，由多个场景组合而成。

<a href="https://github.com/user-attachments/assets/fee736cc-e6e4-4ad6-b2a8-ca2ad287ab53">
  <img alt="观看 beta" src="public/examples/beta.jpg" width="640" />
</a>

#### [marketing](https://github.com/dmtrKovalenko/fframes/tree/main/examples/marketing)

我们 2021 年的发布视频，带音频可视化。

<a href="https://github.com/user-attachments/assets/963e7f80-e13a-44a2-95de-63684e175006">
  <img alt="观看 marketing" src="public/examples/marketing.jpg" width="640" />
</a>

### 着色器与 3D

#### [shaders](https://github.com/dmtrKovalenko/fframes/tree/main/examples/shaders)

SVG 把一个 Shadertoy 光线步进器裁剪成卡片，叠在 SkSL 背景之上。

<a href="https://github.com/user-attachments/assets/2a97f8d0-abb9-4b24-9149-cde560b1efcb">
  <img alt="观看 shaders" src="public/examples/shaders.jpg" width="640" />
</a>

#### [shader-mode](https://github.com/dmtrKovalenko/fframes/tree/main/examples/shader-mode)

一段 31 秒的着色器宣传片，带参考音频、移动面板墙、原生预览录屏与 18 个 GPU
着色器程序，用 Skia 在 Metal 或 Vulkan 上渲染。

预览是静音的，因为项目没有附带配乐。

<a href="https://github.com/user-attachments/assets/53bed61f-6478-471b-81c1-125a3054ee18">
  <img alt="观看 shader-mode" src="public/examples/shader-mode.jpg" width="640" />
</a>

#### [neon-triangle](https://github.com/dmtrKovalenko/fframes/tree/main/examples/neon-triangle)

一段极简着色器短片，专门让色带和运动伪影容易暴露。

<a href="https://github.com/user-attachments/assets/8f15791f-0dc4-4589-bec4-c63e4ec0f912">
  <img alt="观看 neon-triangle" src="public/examples/neon-triangle.jpg" width="640" />
</a>

#### [arm](https://github.com/dmtrKovalenko/fframes/tree/main/examples/arm)

在这段 37 秒的 GPU 渲染 3D 短片中，一个机器人拼出 fframes，掉下一个字母，又把它捡起来。

<a href="https://github.com/user-attachments/assets/f752ebc6-6d7c-4304-abb6-27becc64801c">
  <img alt="观看 arm" src="public/examples/arm.jpg" width="640" />
</a>

#### [svg-in-3d](https://github.com/dmtrKovalenko/fframes/tree/main/examples/svg-in-3d)

一台旋转的 3D 显示器展示带 3D 立方体和 SVG 标志的界面。四个图层始终留在 GPU 上。

<a href="https://github.com/user-attachments/assets/09432a37-4bd9-42ac-b068-ce92f59695af">
  <img alt="观看 svg-in-3d" src="public/examples/svg-in-3d.jpg" width="640" />
</a>

### 音频与视频

#### [captions](https://github.com/dmtrKovalenko/fframes/tree/main/examples/captions)

使用 `Captions` 模块的字幕预设与自定义单词高亮。

<a href="public/examples/captions.png">
  <img alt="字幕预设与自定义单词高亮" src="public/examples/captions.png" width="640" />
</a>

#### [audio-announce](https://github.com/dmtrKovalenko/fframes/tree/main/examples/audio-announce)

动态声波与自动字幕。

<a href="https://github.com/user-attachments/assets/2b6706b8-562d-41fe-97aa-cc8198980001">
  <img alt="观看 audio-announce" src="public/examples/audio-announce.jpg" width="640" />
</a>

#### [podcast](https://github.com/dmtrKovalenko/fframes/tree/main/examples/podcast)

一段播客占位视频的音频可视化。

<a href="https://github.com/user-attachments/assets/602f32c6-4c4c-4d07-b5e9-da5e9dfe80ad">
  <img alt="观看 podcast" src="public/examples/podcast.jpg" width="640" />
</a>

#### [teej-podcast](https://github.com/dmtrKovalenko/fframes/tree/main/examples/teej-podcast)

一期双人播客，带视频与章节标记。

<a href="https://github.com/user-attachments/assets/fb57ae04-f908-4787-9ef0-bd440d36b1a4">
  <img alt="观看 teej-podcast" src="public/examples/teej-podcast.jpg" width="640" />
</a>

#### [anamorphic-video](https://github.com/dmtrKovalenko/fframes/tree/main/examples/anamorphic-video)

以非方形像素的预期显示尺寸解码一段视频。[查看渲染后的帧](https://github.com/dmtrKovalenko/fframes/blob/main/e2e/snapshots/anamorphic-video/50p.png)。

### 动画与渲染

#### [hello-world](https://github.com/dmtrKovalenko/fframes/tree/main/examples/hello-world)

一个最小视频，适合想读代码的人从这里开始。

<a href="https://github.com/user-attachments/assets/4731c533-c120-44d0-8022-e09600d0c52f">
  <img alt="观看 hello-world" src="public/examples/hello-world.jpg" width="640" />
</a>

#### [tiktok](https://github.com/dmtrKovalenko/fframes/tree/main/examples/tiktok)

一段带音频可视化的竖屏视频。

<a href="https://github.com/user-attachments/assets/20dda3c9-8c44-4ea9-9663-860527d635be">
  <img alt="观看 tiktok" src="public/examples/tiktok.jpg" width="240" />
</a>

#### [lottie](https://github.com/dmtrKovalenko/fframes/tree/main/examples/lottie)

一段 18 秒的竖屏视频，包含 Lottie 动画与用 Rust 合成的音乐。

<a href="https://github.com/user-attachments/assets/3736d334-624b-42b5-870d-0afd39cfe3ff">
  <img alt="观看 lottie" src="public/examples/lottie.jpg" width="240" />
</a>

#### [conference-splash-screen](https://github.com/dmtrKovalenko/fframes/tree/main/examples/conference-splash-screen)

每场会议演讲一张启动屏，批量渲染。

<a href="https://github.com/user-attachments/assets/066d349e-aad6-4d03-b76b-25ad8ccdf8eb">
  <img alt="观看 conference-splash-screen" src="public/examples/conference-splash-screen.jpg" width="640" />
</a>

#### [low-poly-art](https://github.com/dmtrKovalenko/fframes/tree/main/examples/low-poly-art)

用数千个多边形构成的动物插画，对渲染器做压力测试。

<a href="https://github.com/user-attachments/assets/71f0b506-e37b-4e56-8064-b9bbc57cdfad">
  <img alt="观看 low-poly-art" src="public/examples/low-poly-art.jpg" width="640" />
</a>

#### [ripple](https://github.com/dmtrKovalenko/fframes/tree/main/examples/ripple)

两条蝴蝶锦鲤绕池游动。一片落下的花瓣揭开塑造鱼身的贝塞尔手柄，第二片花瓣又把颜色带回来。

<a href="https://github.com/dmtrKovalenko/fframes/tree/main/examples/ripple">
  <img alt="红金色的锦鲤在睡莲之间游动" src="public/examples/ripple.png" width="320" />
</a>

#### [pixel-memory](https://github.com/dmtrKovalenko/fframes/tree/main/examples/pixel-memory)

我狗狗的纪念视频生成器（完全随机）。

<a href="https://github.com/user-attachments/assets/fdddfc5e-72f2-4e5f-8ebe-892b9025ee1f">
  <img alt="观看 pixel-memory" src="public/examples/pixel-memory.jpg" width="640" />
</a>

## 不用 agent 也行

```sh
cargo install --locked cargo-fframes
cargo fframes new my-video
cd my-video && cargo run --release -- preview
```

在本项目中，用 `just preview <example>` 预览任意示例：

```sh
just preview hello-world
just preview teej-podcast --software-decode
```

预览时间轴在横屏与方形视频下方，在竖屏视频左侧。底部时间轴会占用多出来的垂直空间。把指针移到它的上边缘，就能看到缩放手柄。拖动它可调整胶片条与波形的高度，双击边缘恢复自动尺寸。拖动胶片条可以定位，点击场景标记会暂停在该场景的第一帧。用 `[` 和 `]` 在场景之间跳转，用 `,` 和 `.` 逐帧步进。按 `Space` 播放或暂停。全屏时时间轴保持可见。在窗口中，按 `Shift+T` 隐藏时间轴，按 `T` 恢复。

右键点击画面可暂停并写评论；按住右键拖动可手绘。松开后，在起点输入文字。用任一按键拖动都可以继续添加笔画。拖动时按住 Shift 可画矩形。输入前点击输入框外部，会丢弃草稿及其标记。用 `Cmd/Ctrl+Z` 按顺序撤销文字编辑与标记，用 `Cmd/Ctrl+Shift+Z` 重做。在 macOS 上，用 Option 加方向键按词或段落移动，用 Command 跳到行首、行尾或草稿两端。按住 Shift 可在移动时选择。`Option+Delete` 与 `Ctrl+W` 删除前一个词。`Cmd+Delete` 删除到当前显示行的开头，`Ctrl+U` 删除到上一个换行处。用 `Shift+Enter` 或 `Option+Enter` 换行。按 `Enter` 或点击发送箭头提交。画面保持暂停。按 `Esc` 丢弃草稿。

JSON 字段 `anchor` 保存原始右键位置，以视频像素表示，格式为 `[x, y]`。绘制和撤销标记都不会改变这个锚点。

播放和拖动定位时，评论及其标记会在被标注帧前后五秒内淡入淡出。窗口在场景边界处结束。在交叉淡入淡出期间写下的评论，只在两个场景重叠时出现。点击评论卡片或橙色时间轴标记，可以打开完整注释并跳到对应帧。左右方向键可浏览已发送的评论，包括同一帧上的多条评论。按 `Space` 恢复播放。

在终端中，每次发送都会先显示注释与帧号，再显示视频、场景、时间码、标注点以及带标注的 PNG（如果有）。设置 `NO_COLOR=1` 可得到纯文本。把 stdout 接入管道，或使用 `preview --json`，可以在窗口仍然打开时，每提交一条就收到一行已刷新的 JSON。事件以 `"event":"fframes.review"`、`text` 和 `frame` 开头。如果有 `image_path`，它会紧接在后面，agent 可以立刻打开这张手绘图。

第一次提交后，点击时间轴上方的 **Copy all**，或按 `Cmd/Ctrl+Shift+C`，即可把所有已提交评论复制给 agent。剪贴板始终按提交顺序包含 JSON 行，也包括其他场景的标记与评论。未发送的草稿不会进入导出。评论保存在内存中，窗口关闭即消失。运行[实时审阅](https://github.com/dmtrKovalenko/fframes/blob/main/skills/fframes-video/SKILL.md#follow-live-preview-comments)的 agent 应持续读取 stdout，直到预览退出，并在退出时处理最后几行。提交评论不会开启新的 agent 回合。每个事件都包含视频标题、从零开始的帧号、FPS、秒数、时间码、重叠场景及其局部帧、文字和标注。锚点、矩形与手绘笔画的 `bounds` 都使用以左上角为原点的视频像素，与窗口尺寸无关。`bounds` 给出采样笔画的 `x`、`y`、`width` 和 `height`。要判断图形的形状与方向，请查看 PNG。

提交绘图或选区时，会保存一张完整分辨率的帧 PNG，并带上该评论的标记。stdout 与 **Copy all** 都会包含绝对路径 `image_path`，例如 Unix 上的 `/tmp/fframes-review/1797216000123456789.png`。其他平台使用系统临时目录。预览关闭后，图片仍留在本地。不同机器上的 agent 需要拿到这份文件的副本。纯文字评论不包含 `image_path`。手绘点会保留在内存中用于播放。渲染出的视频不会改变。

在 macOS 上，播放器会为支持的源视频尝试 VideoToolbox，不支持的格式则回退到软件解码。`preview --software-decode` 使用 CPU 解码，同时保留所选的绘制后端。播放与胶片条工作线程会释放空闲的源解码器。GPU 预览通过 Skia 把每个场景直接绘制到窗口的 drawable 或 swapchain。默认缓冲区最多保留四棵准备好的场景树；拖动时间轴时，只准备指针所在的那一帧。解码器会复用不再被任何场景树持有的帧像素缓冲区。原生播放器也可以通过 CPU 上的 Skia 直接绘制到窗口缓冲区。这与 `cargo fframes new --backend cpu` 选择的 tiny-skia 项目后端是两回事。

`cargo fframes new` 接受 `--template single-scene|multi-scene`、`--format landscape|portrait|square|uhd`、`--fps`、`--title` 与 `--backend`。在 macOS 与 Linux（arm64、x86_64）上，首次构建会下载预编译的 Skia 与 ffmpeg 库，在性能较好的机器上不到一分钟；其他目标与特性组合会从源码编译（最长约 20 分钟）。之后的构建只需数秒。要跟踪 `main` 分支，请在生成项目时加上 `--git`。

用 `--backend cpu` 生成的项目会跳过 Skia，也不包含 `preview` 命令。要在没有预览窗口的情况下检查某一帧，可以运行：

```sh
cargo fframes new my-cpu-video --backend cpu --yes
cd my-cpu-video && cargo run --release -- frame 1s
```

## 环境要求

需要 [Rust](https://www.rust-lang.org/learn/get-started)；开发编辑器时还需要 [NodeJS](https://nodejs.org/en/download/)。fframes 会静态链接 ffmpeg 的 libav 库：macOS 与 Linux（arm64 和 x86_64）会下载预编译构建，其他目标或设置了 `FFMPEG_FORCE_BUILD=1` 时则从源码编译。无论哪种方式，它们所链接的系统编码器都必须已经安装。

示例在非 Windows 的原生目标上启用 `fframes/build-portable`。CI 会构建整个 workspace，并组合示例的 x264、x265、VPX 与 Opus 特性；目前没有已发布的 FFmpeg 归档能匹配这组组合，因此会回退到源码构建。若没有 `build-portable`，该构建会使用 `-march=native -mtune=native`。把它缓存后恢复到 CPU 不同的 runner 上，可能触发 `SIGILL`（非法指令）。该特性会在源码构建中省略这些参数，同时保留匹配的预编译下载，也适用于编译期媒体宏使用的 FFmpeg。

在这个 workspace 内，对会被缓存或拿到其他机器上运行的原生构建，请使用相同的设置：

```toml
[target.'cfg(not(any(target_arch = "wasm32", windows)))'.dependencies]
fframes = { workspace = true, features = ["build-portable"] }
```

`build-portable` 还会启用 FFmpeg 的源码构建支持，因此示例排除了 Windows（它链接共享 FFmpeg 安装）与浏览器目标。设置 `FFMPEG_MARCH` 或 `FFMPEG_MTUNE`，即使设为空字符串，也会绕过预编译下载；如果你既想要可移植的源码回退，又想要预编译下载，请优先使用该特性。

<details>
<summary><b>macOS</b></summary>

```sh
brew install pkg-config ffmpeg x264 x265 opus nasm ninja
```

</details>

<details>
<summary><b>Linux</b></summary>

Debian 系发行版：
```sh
sudo apt-get install -y yasm nasm ffmpeg libx264-dev libx265-dev libopus-dev libclang-dev clang ninja-build libvpx-dev libasound2-dev
```

Arch 系发行版：
```sh
sudo pacman -S ninja yasm nasm ffmpeg x264 x265 opus clang
```

Nix 用户：
```sh
nix-shell
```

</details>

<details>
<summary><b>Windows</b></summary>

在 Windows 上，ffmpeg 不从源码编译。fframes 改为链接预编译的 **FFmpeg 9.0** 共享构建（例如来自月末 [BtbN/FFmpeg-Builds `autobuild-2026-10-31-12-59` 发布](https://github.com/BtbN/FFmpeg-Builds/releases/tag/autobuild-2026-10-31-12-59)的 [`ffmpeg-n9.0.2-39-g7adfbe40dc-win64-gpl-shared-9.0.zip`](https://github.com/BtbN/FFmpeg-Builds/releases/download/autobuild-2026-10-31-12-59/ffmpeg-n9.0.2-39-g7adfbe40dc-win64-gpl-shared-9.0.zip)，也就是 Windows CI 使用的同一份归档；`latest` 发布已不再提供 FFmpeg 9.0 构建），并且需要 LLVM 供 bindgen 使用：

```powershell
winget install LLVM.LLVM
# 把 ffmpeg 构建解压到某处，然后让构建指向它：
$env:FFMPEG_DIR = "C:\ffmpeg-n9.0.2-39-g7adfbe40dc-win64-gpl-shared-9.0"
$env:LIBCLANG_PATH = "C:\Program Files\LLVM\bin"
# ffmpeg 的 DLL 在构建时（过程宏会加载它们）与运行时都必须可被找到
$env:PATH = "$env:FFMPEG_DIR\bin;$env:PATH"
```

也可以用 `vcpkg install ffmpeg` 代替 `FFMPEG_DIR`。编解码器来自预编译构建，因此请关闭编解码器特性（`h264`、`h265` 等）：它们会要求从源码构建 ffmpeg，而 Windows 不支持这种方式。

</details>

<details>
<summary><b>编解码器</b></summary>

`fframes` crate 的 Cargo 特性决定链接哪些编解码器与硬件加速库：

```toml
[dependencies]
# 这会启用并尝试在构建时链接 libx264
fframes = { version = "1", features = ["h264", "libav-agree-gpl"] }
```

所有编解码器和其他系统库的构建与链接都借助 ffmpeg 构建系统，因此排错时请参考 [ffmpeg 编译指南](https://trac.ffmpeg.org/wiki/CompilationGuide)。

</details>

<details>
<summary><b>排错</b></summary>

- **构建在 `ffmpeg-sys-fframes` 处失败：** 上面列表里的某个系统库缺失（`nasm`、`pkg-config`、各编解码器包）。
- **Skia 绑定的构建因 bindgen 或 libclang 报错**（只有 Skia 从源码编译时才会发生，例如同时启用
  `metal` 和 `vulkan`）：把 `LIBCLANG_PATH` 指向可用的 libclang，
  macOS 上可用 Xcode 的：`export LIBCLANG_PATH=$(xcode-select -p)/Toolchains/XcodeDefault.xctoolchain/usr/lib`。
- **文字渲染成了错误的字体：** `inspect` 会报告 `No match for ... font-family`；把字体文件放进
  项目的 `media/` 文件夹，并使用它准确的字族名。

</details>

## 参与 fframes 开发

开发 fframes 本身的 agent 应从 [AGENTS.md](https://github.com/dmtrKovalenko/fframes/blob/main/AGENTS.md) 开始。对人类开发者，请安装
[just](https://github.com/casey/just) 命令运行器并初始化项目：

```bash
npm install --global pnpm # Node.js 编辑器的包管理器
cargo install --locked just cargo-watch wasm-bindgen-cli wasm-pack
just init-repo
just watch-editor # 在另一个终端中运行，用于开发编辑器
```

## 许可证

fframes 以 [MIT 许可证](https://github.com/dmtrKovalenko/fframes/blob/main/LICENSE.txt) 发布。