/**
 * Every string on the page lives here so the copy can be audited in one place.
 * Facts come from the fframes README at 1.5.0; nothing is invented.
 */

export const site = {
  name: 'fframes',
  title: 'fframes 用 Rust 和 SVG 写视频，在 GPU 上渲染',
  description:
    'fframes 是一个真正够快的视频氛围编程框架。用 Rust 写每一帧，用 SVG 描述画面，Skia 与 ffmpeg 在 GPU 上完成渲染，再用原生窗口逐帧审阅。',
  lang: 'zh-CN',
  repo: 'https://github.com/dmtrKovalenko/fframes',
  docs: 'https://docs.rs/fframes',
  crates: 'https://crates.io/crates/fframes',
  x: 'https://x.com/fframes_rust',
  license: 'https://github.com/dmtrKovalenko/fframes/blob/main/LICENSE.txt',
  sponsor: 'https://github.com/sponsors/dmtrKovalenko',
  studio: 'https://fframes.studio',
} as const;

export const nav = [
  { label: '工作流', href: '#agent' },
  { label: '预览', href: '#preview' },
  { label: '命令', href: '#commands' },
  { label: '速度', href: '#speed' },
  { label: '代码', href: '#code' },
  { label: '示例', href: '#examples' },
  { label: '安装', href: '#start' },
  { label: '环境', href: '#requirements' },
] as const;

/** Real values, read from the shields.io endpoints for this crate. */
export const releaseFacts = [
  { label: 'crates.io', value: 'v1.5.0', href: site.crates },
  { label: 'docs.rs', value: 'passing', href: site.docs },
  { label: 'LICENSE', value: 'MIT', href: site.license },
  { label: 'X', value: '@fframes_rust', href: site.x },
] as const;

export const releaseVideo = {
  poster: '/launch-poster.jpg',
  width: 1280,
  height: 720,
  href: `${site.repo}/tree/main/examples/fframes-intro`,
  lead: '128 秒的发布视频，用氛围式编程写就花了 48 分钟，渲染花了 36 秒。',
  tail: '它本身也是一个 fframes 项目：',
  name: 'examples/fframes-intro',
} as const;

export const skillDocs = [
  { label: '工作流', href: `${site.repo}/blob/main/skills/fframes-video/SKILL.md` },
  { label: 'API 速查表', href: `${site.repo}/blob/main/skills/fframes-video/references/api.md` },
  { label: '设计', href: `${site.repo}/blob/main/skills/fframes-video/references/design.md` },
  { label: '声音', href: `${site.repo}/blob/main/skills/fframes-video/references/audio.md` },
] as const;

export const nativePreview = {
  image: '/native-preview.webp',
  href: `${site.repo}/tree/main/fframes-native-player`,
  lead: '不是另一个播放器，而是你和 agent 共用的时间线。原生窗口里播放、暂停、逐帧检查，看到问题就直接在画面上圈出来。',
  features: [
    {
      key: '右键',
      title: '在画面上写评论，也画标记',
      body: '右键暂停并开始输入，按住右键拖出手绘；Shift 加拖动画矩形。提交时连同帧号、场景和像素坐标一起送出。',
    },
    {
      key: ', .',
      title: '逐帧步进，不靠感觉定位',
      body: '方括号在场景之间跳转，逗号与句点一帧一帧走，Space 播放或暂停。点击场景标记会停在它的第一帧。',
    },
    {
      key: 'Shift T',
      title: '胶片条会占用多出来的空间',
      body: '时间轴在横屏与方形视频下方，在竖屏视频左侧。拖动上边缘调整胶片条与波形的高度，双击恢复自动尺寸。',
    },
    {
      key: 'Copy all',
      title: '整段审阅直接交给 agent',
      body: '每条评论都会打印成一行 JSON，包含注释、帧、场景与标注图片路径。Copy all 按提交顺序复制全部内容。',
    },
  ],
  facts: [
    { value: '5s', label: '评论在标注帧前后五秒内淡入淡出' },
    { value: '4', label: '预览缓冲区同时保留的场景树数量' },
    { value: '1 行', label: '每次提交写给 agent 的 JSON' },
  ],
} as const;

export type CommandSpan = 'full' | 'half';
export type CommandTint = 'surface' | 'raised' | 'accent';

export interface CommandEntry {
  command: string;
  output: string;
  span: CommandSpan;
  tint: CommandTint;
}

/**
 * Order matters: the full width cell comes first so the eight half cells
 * always pair up and the grid never leaves an empty track.
 */
export const commands: readonly CommandEntry[] = [
  {
    command: 'inspect',
    output: '每 0.25 秒一帧中存在的问题，以及每个场景的首帧和末帧；出错时退出码为 2',
    span: 'full',
    tint: 'accent',
  },
  {
    command: 'timeline',
    output: '各场景及其帧范围、秒范围，以及每条音轨及其混音设置',
    span: 'half',
    tint: 'surface',
  },
  {
    command: 'audio analyze --waveform w.png',
    output: '响度报告，以及一张带有场景线和提示刻度的波形图',
    span: 'half',
    tint: 'raised',
  },
  {
    command: 'strip <scene> -n 12',
    output: 'strip.png，一张带标注的联络表',
    span: 'half',
    tint: 'surface',
  },
  {
    command: 'frame <scene>@end,<scene>@50%',
    output: 'frames/ 中的全尺寸 PNG',
    span: 'half',
    tint: 'surface',
  },
  {
    command: 'onion "<scene>@0..<scene>@1s" -n 6',
    output: 'onion.png，混合后的运动路径',
    span: 'half',
    tint: 'raised',
  },
  {
    command: 'svg <scene>@2s',
    output: 'frame.svg，文字排版与样式解析后的 SVG',
    span: 'half',
    tint: 'surface',
  },
  {
    command: 'preview [--json]',
    output: '原生 GPU 窗口；--json 把每条审阅评论写成一行 JSON',
    span: 'half',
    tint: 'surface',
  },
  { command: 'render [--draft]', output: '视频，或者它的一部分', span: 'half', tint: 'surface' },
];

export const commandNotes = [
  '每条命令都在项目内以 cargo run --release -- <command> 运行。',
  '<scene> 是你的视频中某个场景结构体的名字。时间可以写作 120（帧）、3.2s、50%、<scene>@1.2s，以及 <scene>@0..<scene>@1s 这样的范围。加上 --json 可得到可解析的输出。',
  'preview 的评论会进入 stdout，也可以用 Copy all 一次取走；未发送的草稿不会进入导出。',
] as const;

export const stats = [
  { figure: '30×', label: '相对 remotion 的渲染速度，官方给出的下限' },
  { figure: '36s', label: '渲染 128 秒发布视频的耗时' },
  { figure: '48min', label: '用氛围式编程写完同一条视频的耗时' },
  { figure: '~1s', label: 'render --draft 编码单个场景的耗时' },
] as const;

export const reasons = [
  {
    title: 'GPU 直接绘制每一帧',
    body: [
      'Skia 后端在 Metal（macOS）或 Vulkan（Linux、Windows）上渲染，SVG 不必先翻译成另一套图形 API。',
    ],
  },
  {
    title: '静态标记被缓存',
    body: ['一帧中没有 ', '{expressions}', ' 的部分会在编译期被哈希，并由渲染器复用。'],
  },
  {
    title: 'ffmpeg 负责编码',
    body: ['fframes 直接链接 ffmpeg 的 libav 库，而不是调用一个独立工具。'],
  },
  {
    title: 'SVG 不够用时用着色器',
    body: ['把 SkSL 或粘贴进来的 Shadertoy GLSL 作为任意一帧的一个图层来运行。'],
  },
] as const;

export const exampleCategories = [
  { id: 'all', label: '全部' },
  { id: 'films', label: '影片与发布' },
  { id: 'shaders', label: '着色器与 3D' },
  { id: 'audio', label: '音频与视频' },
  { id: 'animation', label: '动画与渲染' },
] as const;

export type ExampleCategory = (typeof exampleCategories)[number]['id'];
export type ExampleGroup = Exclude<ExampleCategory, 'all'>;

export interface ExampleEntry {
  name: string;
  group: ExampleGroup;
  body: string;
  poster: string;
  /** Portrait posters are contained instead of cropped, so the frame stays readable. */
  portrait?: boolean;
  featured?: boolean;
}

export const examples: readonly ExampleEntry[] = [
  {
    name: 'fframes-intro',
    group: 'films',
    body: '128 秒的发布视频，动画与配乐的节拍同步。',
    poster: '/examples/fframes-intro.jpg',
    featured: true,
  },
  {
    name: 'signal-lab',
    group: 'films',
    body: '24 秒的运动研究：动态产品界面、图表与一段技术讲解。',
    poster: '/examples/signal-lab.jpg',
  },
  {
    name: 'made-of-motion',
    group: 'films',
    body: '20 秒的参考影片改编，融合像素画、透视轮播、热成像着色器与矢量水墨。',
    poster: '/examples/made-of-motion.jpg',
  },
  {
    name: 'beta',
    group: 'films',
    body: 'beta 发布视频，由多个场景组合而成。',
    poster: '/examples/beta.jpg',
  },
  {
    name: 'marketing',
    group: 'films',
    body: '2021 年的发布视频，带音频可视化。',
    poster: '/examples/marketing.jpg',
  },
  {
    name: 'shaders',
    group: 'shaders',
    body: 'SVG 把 Shadertoy 光线步进器裁成卡片，叠在 SkSL 背景上。',
    poster: '/examples/shaders.jpg',
  },
  {
    name: 'shader-mode',
    group: 'shaders',
    body: '31 秒着色器宣传片：18 个 GPU 程序、移动面板墙与原生预览录屏。',
    poster: '/examples/shader-mode.jpg',
  },
  {
    name: 'neon-triangle',
    group: 'shaders',
    body: '极简着色器短片，专门让色带和运动伪影容易暴露。',
    poster: '/examples/neon-triangle.jpg',
  },
  {
    name: 'arm',
    group: 'shaders',
    body: '37 秒 GPU 渲染 3D 短片：一个机器人拼出 fframes，掉下一个字母，又把它捡起来。',
    poster: '/examples/arm.jpg',
  },
  {
    name: 'svg-in-3d',
    group: 'shaders',
    body: '旋转的 3D 显示器展示带立方体与 SVG 标志的界面，四个图层始终留在 GPU 上。',
    poster: '/examples/svg-in-3d.jpg',
  },
  {
    name: 'captions',
    group: 'audio',
    body: '用 Captions 模块做字幕预设与自定义单词高亮。',
    poster: '/examples/captions.png',
  },
  {
    name: 'audio-announce',
    group: 'audio',
    body: '动态声波与自动字幕。',
    poster: '/examples/audio-announce.jpg',
  },
  {
    name: 'podcast',
    group: 'audio',
    body: '一段播客占位视频的音频可视化。',
    poster: '/examples/podcast.jpg',
  },
  {
    name: 'teej-podcast',
    group: 'audio',
    body: '双人播客，带视频与章节标记。',
    poster: '/examples/teej-podcast.jpg',
  },
  {
    name: 'anamorphic-video',
    group: 'audio',
    body: '以非方形像素的预期显示尺寸解码视频。',
    poster: '/examples/anamorphic-video.png',
  },
  {
    name: 'hello-world',
    group: 'animation',
    body: '最小视频，适合想读代码的人从这里开始。',
    poster: '/examples/hello-world.jpg',
  },
  {
    name: 'tiktok',
    group: 'animation',
    body: '带音频可视化的竖屏视频。',
    poster: '/examples/tiktok.jpg',
    portrait: true,
  },
  {
    name: 'lottie',
    group: 'animation',
    body: '18 秒竖屏视频，包含 Lottie 动画与用 Rust 合成的音乐。',
    poster: '/examples/lottie.jpg',
    portrait: true,
  },
  {
    name: 'conference-splash-screen',
    group: 'animation',
    body: '每场会议演讲一张启动屏，批量渲染。',
    poster: '/examples/conference-splash-screen.jpg',
  },
  {
    name: 'low-poly-art',
    group: 'animation',
    body: '数千个多边形构成的动物插画，对渲染器做压力测试。',
    poster: '/examples/low-poly-art.jpg',
  },
  {
    name: 'ripple',
    group: 'animation',
    body: '两条锦鲤绕池游动，花瓣揭开贝塞尔手柄，也把颜色带回来。',
    poster: '/examples/ripple.png',
    portrait: true,
  },
  {
    name: 'pixel-memory',
    group: 'animation',
    body: '狗狗纪念视频生成器，完全随机。',
    poster: '/examples/pixel-memory.jpg',
  },
];

export const exampleRepoBase = `${site.repo}/tree/main/examples`;

export const generatorFlags = [
  { flag: '--template', value: 'single-scene / multi-scene', body: '模板形态' },
  { flag: '--format', value: 'landscape / portrait / square / uhd', body: '画幅' },
  { flag: '--fps', value: '整数', body: '帧率' },
  { flag: '--title', value: '字符串', body: '写入项目标题' },
  { flag: '--backend', value: 'cpu / skia-metal / skia-vulkan', body: 'cpu 跳过 Skia，也没有预览窗口' },
  { flag: '--dir', value: '路径', body: '项目输出目录' },
  { flag: '--git', value: '开关', body: '依赖 main 分支，而不是 crates.io 版本' },
  { flag: '--yes', value: '开关', body: '其余选项使用默认值，不再询问' },
] as const;

export const installBlocks = {
  macos: ['brew install pkg-config ffmpeg x264 x265 opus nasm ninja'],
  linuxDebian: [
    'sudo apt-get install -y yasm nasm ffmpeg libx264-dev libx265-dev libopus-dev libclang-dev clang ninja-build libvpx-dev libasound2-dev',
  ],
  linuxArch: ['sudo pacman -S ninja yasm nasm ffmpeg x264 x265 opus clang'],
  linuxNix: ['nix-shell'],
  windows: [
    'winget install LLVM.LLVM',
    '# 把 ffmpeg 构建解压到某处，然后让构建指向它：',
    '$env:FFMPEG_DIR = "C:\\ffmpeg-n9.0.2-39-g7adfbe40dc-win64-gpl-shared-9.0"',
    '$env:LIBCLANG_PATH = "C:\\Program Files\\LLVM\\bin"',
    '# ffmpeg 的 DLL 在构建时（过程宏会加载它们）与运行时都必须可被找到',
    '$env:PATH = "$env:FFMPEG_DIR\\bin;$env:PATH"',
  ],
  codecs: [
    '[dependencies]',
    '# 这会启用并尝试在构建时链接 libx264',
    'fframes = { version = "1", features = ["h264", "libav-agree-gpl"] }',
  ],
  portable: [
    "[target.'cfg(not(any(target_arch = \"wasm32\", windows)))'.dependencies]",
    'fframes = { workspace = true, features = ["build-portable"] }',
  ],
} as const;

export const troubleshooting = [
  {
    problem: '构建在 ffmpeg-sys-fframes 处失败',
    fix: '上面列表里缺少某个系统库：nasm、pkg-config，或各编解码器包。',
  },
  {
    problem: 'Skia 绑定的构建因 bindgen 或 libclang 报错',
    fix: '只有 Skia 从源码编译时才会发生，例如同时启用 metal 和 vulkan。把 LIBCLANG_PATH 指向一个可用的 libclang。',
  },
  {
    problem: '文字渲染成了错误的字体',
    fix: 'inspect 会报告 No match for ... font-family。把字体文件放进项目的 media/ 文件夹，并使用它准确的字族名。',
  },
] as const;

export const contributionSteps = [
  'npm install --global pnpm',
  'cargo install --locked just cargo-watch wasm-bindgen-cli wasm-pack',
  'just init-repo',
  'just watch-editor',
] as const;