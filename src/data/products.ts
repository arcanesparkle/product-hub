export type Category = 'app' | 'web';
export type Platform = 'android' | 'ios' | 'web';

export interface GalleryShot {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  category: Category;
  icon: string;
  /** 卡片上的一句话介绍 */
  summary: string;
  /** 介绍页段落 */
  description: string[];
  platforms: Platform[];
  /** 已上线的商店 / 网站链接；没有则为未上线 */
  links: Partial<Record<Platform, string>>;
  /** 已确定但尚未上线的平台 */
  upcoming: Platform[];
  developers: string;
  categoryLabel: string;
  version: string;
  updated: string;
  size: string;
  requirement: string;
  languages: string;
  price: string;
  tags: string[];
  gallery: GalleryShot[];
  releaseNotes: { version: string; date: string; items: string[] };
  features: { title: string; body: string }[];
  privacy: string[];
  downloadNote: string;
}

/** public/assets 下的静态资源，带 base 前缀以适配任意部署路径 */
export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const products: Product[] = [
  {
    slug: 'nielloplayer',
    name: 'NielloPlayer',
    subtitle: '本地 HiFi 音乐播放器',
    category: 'app',
    icon: asset('niello-icon.png'),
    summary:
      '本地音乐播放器：FLAC、DSD 等无损格式，专辑连轨无缝播放，接上 USB 解码耳放可直接输出。',
    description: [
      'NielloPlayer 是一个把本地音乐放好的 Android 播放器。曲库来自手机里的文件夹，也可以用局域网从电脑传进来；不需要在线音乐服务，不用注册账号。',
      '支持 FLAC、DSD 等常见无损格式，现场专辑的连轨之间不会断开；接上 USB 解码耳放可以绕开系统混音，直接输出。界面是黑胶唱片的样子，带 LRC 歌词和全屏歌词视图。',
    ],
    platforms: ['android'],
    links: {
      android: 'https://play.google.com/store/apps/details?id=com.sparklefuture.nielloplayer',
    },
    upcoming: [],
    developers: 'Sparkle Future',
    categoryLabel: '音乐与音频',
    version: '1.0.2',
    updated: '2026 年 12 月',
    size: '34.4 MB',
    requirement: 'Android 7.0 或更高版本',
    languages: '14 种语言',
    price: '免费 · 可选打赏',
    tags: ['无需账号', '局域网传歌', 'USB DAC'],
    gallery: [
      {
        src: asset('niello-player.png'),
        alt: '播放页：黑胶唱片随播放旋转',
        caption: '播放页',
      },
      {
        src: asset('niello-library.png'),
        alt: '曲库页：歌曲、专辑、艺术家、歌单分类',
        caption: '曲库',
      },
      {
        src: asset('niello-transfer.png'),
        alt: '传歌页：局域网内自动发现另一台设备',
        caption: '传歌',
      },
    ],
    releaseNotes: {
      version: '1.0.1',
      date: '2026 年 12 月',
      items: [
        '新增西班牙语与葡萄牙语，语言支持扩展到 14 种。',
        'WiFi 热点传歌的网页界面补齐多语言。',
        '打赏入口移到通用设置，听歌保持免费。',
        '修复西语、葡语下选歌弹层标题被截断的问题。',
      ],
    },
    features: [
      {
        title: '无损格式全覆盖',
        body: 'FLAC、ALAC、APE、WAV、DSD 到 MP3、AAC 都能放；DSD 在老机型上自动降采样，保证不卡。',
      },
      {
        title: '专辑连轨无缝',
        body: '现场专辑、古典组曲在曲目之间不断开，也没有编码器留下的空隙。',
      },
      {
        title: 'USB 解码耳放直出',
        body: '免 root 接管 USB 音频设备，绕开系统混音；插上小尾巴就是一台便携播放器。',
      },
      {
        title: '传歌不用数据线',
        body: '局域网直传、浏览器网页上传、没有路由时开热点、蓝牙点对点，四种方式导库。',
      },
      {
        title: '曲库与歌词',
        body: '歌曲、专辑、艺术家、歌单、我喜欢五个分类；LRC 歌词逐行跟随，可切到全屏。',
      },
      {
        title: '14 种语言',
        body: '简繁中文、英、西、葡、日、韩、德、法、荷、瑞典、挪威、丹麦、阿拉伯语。',
      },
    ],
    privacy: [
      '曲库、歌单与设置在设备本地 SQLite 中保存，不上传服务器。',
      '传歌只在你自己的 WiFi、热点或蓝牙连接内进行，不经过第三方中转。',
      '无需注册账号即可使用全部功能。',
    ],
    downloadNote: '',
  },
];
