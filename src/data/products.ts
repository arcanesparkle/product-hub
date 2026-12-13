import type { Locale } from '../i18n/dictionary';

export type Category = 'app' | 'web';
export type Platform = 'android' | 'ios' | 'web';

export interface GalleryShot {
  src: string;
  alt: string;
  caption: string;
}

/** 与语言无关的事实：图标、链接、版本、尺寸 */
export interface ProductFacts {
  slug: string;
  name: string;
  category: Category;
  icon: string;
  platforms: Platform[];
  /** 已上线的商店 / 网站链接；没有则为未上线 */
  links: Partial<Record<Platform, string>>;
  /** 已确定但尚未上线的平台 */
  upcoming: Platform[];
  developers: string;
  version: string;
  size: string;
  /** public/assets 下的截图文件名，顺序即展示顺序 */
  shots: string[];
}

/** 需要翻译的全部文案 */
export interface ProductCopy {
  subtitle: string;
  summary: string;
  description: string[];
  categoryLabel: string;
  updated: string;
  requirement: string;
  languages: string;
  price: string;
  tags: string[];
  gallery: { alt: string; caption: string }[];
  releaseNotes: { version: string; date: string; items: string[] };
  features: { title: string; body: string }[];
  privacy: string[];
  downloadNote: string;
}

export interface ProductRecord {
  facts: ProductFacts;
  copy: Record<Locale, ProductCopy>;
}

/** 交给页面的成品：事实 + 当前语言的文案 */
export interface Product extends Omit<ProductFacts, 'shots'> {
  subtitle: string;
  summary: string;
  description: string[];
  categoryLabel: string;
  updated: string;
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

export const productRecords: ProductRecord[] = [
  {
    facts: {
      slug: 'nielloplayer',
      name: 'NielloPlayer',
      category: 'app',
      icon: asset('niello-icon.png'),
      platforms: ['android'],
      links: {
        android: 'https://play.google.com/store/apps/details?id=com.sparklefuture.nielloplayer',
      },
      upcoming: [],
      developers: 'Sparkle Future',
      version: '1.0.2',
      size: '34.4 MB',
      shots: ['niello-player.png', 'niello-library.png', 'niello-transfer.png'],
    },
    copy: {
      zh: {
        subtitle: '本地 HiFi 音乐播放器',
        summary:
          '本地音乐播放器：FLAC、DSD 等无损格式，专辑连轨无缝播放，接上 USB 解码耳放可直接输出。',
        description: [
          'NielloPlayer 是一个把本地音乐放好的 Android 播放器。曲库来自手机里的文件夹，也可以用局域网从电脑传进来；不需要在线音乐服务，不用注册账号。',
          '支持 FLAC、DSD 等常见无损格式，现场专辑的连轨之间不会断开；接上 USB 解码耳放可以绕开系统混音，直接输出。界面是黑胶唱片的样子，带 LRC 歌词和全屏歌词视图。',
        ],
        categoryLabel: '音乐与音频',
        updated: '2026 年 12 月',
        requirement: 'Android 7.0 或更高版本',
        languages: '23 种语言',
        price: '免费 · 可选打赏',
        tags: ['无需账号', '局域网传歌', 'USB DAC'],
        gallery: [
          { alt: '播放页：黑胶唱片随播放旋转', caption: '播放页' },
          { alt: '曲库页：歌曲、专辑、艺术家、歌单分类', caption: '曲库' },
          { alt: '传歌页：局域网内自动发现另一台设备', caption: '传歌' },
        ],
        releaseNotes: {
          version: '1.0.2',
          date: '2026 年 12 月',
          items: [
            '新增俄语、印地语、意大利语、波兰语、土耳其语、印尼语、越南语、泰语、乌克兰语 9 种语言，语言支持扩展到 23 种。',
            'WiFi 热点传歌网页同步支持新增语言。',
            '修复了初始化扫描歌曲为零首的问题。',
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
            title: '23 种语言',
            body: '简繁中文、英、俄、西、葡、日、韩、德、法、意、荷、波兰、瑞典、挪威、丹麦、土耳其、印尼、越南、泰、印地、乌克兰、阿拉伯语。',
          },
        ],
        privacy: [
          '曲库、歌单与设置在设备本地 SQLite 中保存，不上传服务器。',
          '传歌只在你自己的 WiFi、热点或蓝牙连接内进行，不经过第三方中转。',
          '无需注册账号即可使用全部功能。',
        ],
        downloadNote: '',
      },
      en: {
        subtitle: 'Local Hi-Fi music player',
        summary:
          'A local music player: FLAC, DSD and other lossless formats, gapless album playback, and direct output through a USB DAC.',
        description: [
          'NielloPlayer is an Android player built to do local music right. Your library comes from folders on the phone, or you can send music in over your local network from a computer — no streaming service, no account.',
          'It plays FLAC, DSD and other common lossless formats, and live albums run with no gap between tracks. Connect a USB DAC to bypass the system mixer and output directly. The interface is shaped like a vinyl record, with LRC lyrics and a full-screen lyrics view.',
        ],
        categoryLabel: 'Music & Audio',
        updated: 'December 2026',
        requirement: 'Android 7.0 or later',
        languages: '23 languages',
        price: 'Free · optional tip',
        tags: ['No account', 'LAN transfer', 'USB DAC'],
        gallery: [
          { alt: 'Now playing screen: the vinyl record spins during playback', caption: 'Now playing' },
          { alt: 'Library screen: songs, albums, artists and playlists', caption: 'Library' },
          { alt: 'Transfer screen: another device found on the local network', caption: 'Transfer' },
        ],
        releaseNotes: {
          version: '1.0.2',
          date: 'December 2026',
          items: [
            'Added Russian, Hindi, Italian, Polish, Turkish, Indonesian, Vietnamese, Thai and Ukrainian — 9 new languages, bringing support to 23.',
            'The Wi-Fi hotspot transfer web page now covers the new languages too.',
            'Fixed the library scanning zero songs on first launch.',
          ],
        },
        features: [
          {
            title: 'Every lossless format',
            body: 'FLAC, ALAC, APE, WAV and DSD, down to MP3 and AAC. On older devices DSD is downsampled automatically so playback never stutters.',
          },
          {
            title: 'Albums without gaps',
            body: 'Live albums and classical suites run on without breaks between tracks, and without the silence some encoders leave behind.',
          },
          {
            title: 'Direct USB DAC output',
            body: 'Takes over USB audio devices without root and bypasses the system mixer — plug in a dongle DAC and the phone becomes a portable player.',
          },
          {
            title: 'Transfer without a cable',
            body: 'Four ways to import: local network, browser upload, hotspot when there is no router, and Bluetooth point-to-point.',
          },
          {
            title: 'Library and lyrics',
            body: 'Songs, albums, artists, playlists and favourites; LRC lyrics follow line by line and can go full screen.',
          },
          {
            title: '23 languages',
            body: 'Chinese (Simplified and Traditional), English, Russian, Spanish, Portuguese, Japanese, Korean, German, French, Italian, Dutch, Polish, Swedish, Norwegian, Danish, Turkish, Indonesian, Vietnamese, Thai, Hindi, Ukrainian and Arabic.',
          },
        ],
        privacy: [
          'Library, playlists and settings live in a local SQLite database on the device; nothing is uploaded.',
          'Transfers stay inside your own Wi-Fi, hotspot or Bluetooth connection, with no third-party relay.',
          'No account is needed for any feature.',
        ],
        downloadNote: '',
      },
      ru: {
        subtitle: 'Локальный Hi-Fi плеер',
        summary:
          'Плеер для локальной музыки: FLAC, DSD и другие lossless-форматы, альбомы без пауз, прямой вывод через USB ЦАП.',
        description: [
          'NielloPlayer — Android-плеер, сделанный для локальной музыки. Медиатека берётся из папок на телефоне, а треки можно передать с компьютера по локальной сети: без стриминговых сервисов и без аккаунта.',
          'Поддерживает FLAC, DSD и другие распространённые lossless-форматы, а треки концертных альбомов идут без пауз. С USB ЦАПом звук обходит системный микшер и выводится напрямую. Интерфейс сделан в виде виниловой пластинки, есть LRC-тексты и полноэкранный режим.',
        ],
        categoryLabel: 'Музыка и аудио',
        updated: 'декабрь 2026',
        requirement: 'Android 7.0 или новее',
        languages: '23 языка',
        price: 'Бесплатно · донат по желанию',
        tags: ['Без аккаунта', 'Передача по LAN', 'USB DAC'],
        gallery: [
          { alt: 'Экран воспроизведения: виниловая пластинка вращается', caption: 'Воспроизведение' },
          { alt: 'Экран медиатеки: песни, альбомы, исполнители, плейлисты', caption: 'Медиатека' },
          { alt: 'Экран передачи: устройство найдено в локальной сети', caption: 'Передача' },
        ],
        releaseNotes: {
          version: '1.0.2',
          date: 'декабрь 2026',
          items: [
            'Добавлены русский, хинди, итальянский, польский, турецкий, индонезийский, вьетнамский, тайский и украинский — 9 новых языков, всего 23.',
            'Веб-страница передачи через точку доступа Wi-Fi тоже поддерживает новые языки.',
            'Исправлена проблема, когда при первом запуске сканирование находило 0 треков.',
          ],
        },
        features: [
          {
            title: 'Все lossless-форматы',
            body: 'FLAC, ALAC, APE, WAV, DSD, а также MP3 и AAC. На старых устройствах DSD понижается автоматически, чтобы не было заиканий.',
          },
          {
            title: 'Альбомы без пауз',
            body: 'Концертные альбомы и классические сюиты играют без разрывов между треками и без пустот от кодера.',
          },
          {
            title: 'Прямой вывод на USB ЦАП',
            body: 'Берёт USB-аудиоустройства без root и обходит системный микшер: с компактным ЦАПом телефон становится плеером.',
          },
          {
            title: 'Передача без кабеля',
            body: 'Четыре способа: локальная сеть, загрузка через браузер, точка доступа без роутера и Bluetooth.',
          },
          {
            title: 'Медиатека и тексты',
            body: 'Песни, альбомы, исполнители, плейлисты и избранное; LRC-тексты идут построчно, можно развернуть на весь экран.',
          },
          {
            title: '23 языка',
            body: 'Китайский (упр. и трад.), английский, русский, испанский, португальский, японский, корейский, немецкий, французский, итальянский, нидерландский, польский, шведский, норвежский, датский, турецкий, индонезийский, вьетнамский, тайский, хинди, украинский и арабский.',
          },
        ],
        privacy: [
          'Медиатека, плейлисты и настройки хранятся в локальной базе SQLite на устройстве и никуда не отправляются.',
          'Передача идёт только внутри вашего Wi-Fi, точки доступа или Bluetooth — без сторонних серверов.',
          'Все функции доступны без регистрации.',
        ],
        downloadNote: '',
      },
      fr: {
        subtitle: 'Lecteur Hi-Fi local',
        summary:
          'Un lecteur de musique locale : FLAC, DSD et autres formats sans perte, albums lus sans coupure, sortie directe via un DAC USB.',
        description: [
          'NielloPlayer est un lecteur Android pensé pour la musique locale. La bibliothèque vient des dossiers du téléphone, et vous pouvez aussi envoyer des morceaux depuis un ordinateur via le réseau local : sans service de streaming ni compte.',
          'Il lit les FLAC, DSD et autres formats sans perte courants, sans coupure entre les pistes des albums live. Branché à un DAC USB, le son contourne le mixage du système et sort directement. L’interface reprend un disque vinyle, avec paroles LRC et affichage plein écran.',
        ],
        categoryLabel: 'Musique et audio',
        updated: 'décembre 2026',
        requirement: 'Android 7.0 ou version ultérieure',
        languages: '23 langues',
        price: 'Gratuit · don facultatif',
        tags: ['Sans compte', 'Transfert réseau local', 'DAC USB'],
        gallery: [
          { alt: 'Écran de lecture : le disque vinyle tourne pendant la lecture', caption: 'Lecture' },
          { alt: 'Écran bibliothèque : morceaux, albums, artistes et playlists', caption: 'Bibliothèque' },
          { alt: 'Écran de transfert : un appareil détecté sur le réseau local', caption: 'Transfert' },
        ],
        releaseNotes: {
          version: '1.0.2',
          date: 'décembre 2026',
          items: [
            'Ajout du russe, de l’hindi, de l’italien, du polonais, du turc, de l’indonésien, du vietnamien, du thaï et de l’ukrainien : 9 nouvelles langues, 23 au total.',
            'La page web de transfert par partage de connexion Wi-Fi couvre aussi ces nouvelles langues.',
            'Correction du scan qui trouvait zéro morceau au premier lancement.',
          ],
        },
        features: [
          {
            title: 'Tous les formats sans perte',
            body: 'FLAC, ALAC, APE, WAV, DSD, mais aussi MP3 et AAC. Sur les appareils plus anciens, le DSD est rééchantillonné automatiquement pour éviter les saccades.',
          },
          {
            title: 'Albums sans coupure',
            body: 'Les albums live et les suites classiques s’enchaînent sans interruption ni silence laissé par l’encodeur.',
          },
          {
            title: 'Sortie directe vers un DAC USB',
            body: 'Prend le contrôle des périphériques audio USB sans root et contourne le mixage du système : avec un petit DAC, le téléphone devient un lecteur nomade.',
          },
          {
            title: 'Transfert sans câble',
            body: 'Quatre méthodes : réseau local, envoi depuis le navigateur, partage de connexion sans routeur et Bluetooth.',
          },
          {
            title: 'Bibliothèque et paroles',
            body: 'Morceaux, albums, artistes, playlists et favoris ; les paroles LRC suivent ligne par ligne, en plein écran si besoin.',
          },
          {
            title: '23 langues',
            body: 'Chinois (simplifié et traditionnel), anglais, russe, espagnol, portugais, japonais, coréen, allemand, français, italien, néerlandais, polonais, suédois, norvégien, danois, turc, indonésien, vietnamien, thaï, hindi, ukrainien et arabe.',
          },
        ],
        privacy: [
          'Bibliothèque, playlists et réglages restent dans une base SQLite locale sur l’appareil : rien n’est envoyé.',
          'Les transferts restent dans votre Wi-Fi, partage de connexion ou Bluetooth, sans relais tiers.',
          'Aucune inscription n’est requise pour utiliser toutes les fonctions.',
        ],
        downloadNote: '',
      },
    },
  },
];

export function localize(record: ProductRecord, locale: Locale): Product {
  const copy = record.copy[locale] ?? record.copy.en;
  const gallery = record.facts.shots.map((file, index) => ({
    src: asset(file),
    alt: copy.gallery[index]?.alt ?? record.facts.name,
    caption: copy.gallery[index]?.caption ?? '',
  }));

  return {
    ...record.facts,
    subtitle: copy.subtitle,
    summary: copy.summary,
    description: copy.description,
    categoryLabel: copy.categoryLabel,
    updated: copy.updated,
    requirement: copy.requirement,
    languages: copy.languages,
    price: copy.price,
    tags: copy.tags,
    gallery,
    releaseNotes: copy.releaseNotes,
    features: copy.features,
    privacy: copy.privacy,
    downloadNote: copy.downloadNote,
  };
}
