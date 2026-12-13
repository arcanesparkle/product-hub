import { theme, type ThemeConfig } from 'antd';

export const brand = {
  cyan: '#00aeec',
  cyanDeep: '#0089bd',
  pink: '#fb7299',
  pinkDeep: '#ef5a86',
  bg: '#f6f9fd',
  surface: '#ffffff',
  surface2: '#f2f7fc',
  ink: '#0f1a2b',
  muted: '#5a6b82',
  dim: '#8494a8',
};

const sans =
  '"Instrument Sans","Noto Sans SC",-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

export const siteTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: brand.cyan,
    colorInfo: brand.cyan,
    colorLink: brand.cyanDeep,
    colorLinkHover: brand.pinkDeep,
    colorBgBase: brand.bg,
    colorBgContainer: brand.surface,
    colorBgElevated: brand.surface,
    colorBorder: 'rgba(15,34,60,0.15)',
    colorBorderSecondary: 'rgba(15,34,60,0.08)',
    colorText: brand.ink,
    colorTextSecondary: brand.muted,
    colorTextTertiary: brand.dim,
    colorTextPlaceholder: '#9aa8ba',
    fontFamily: sans,
    fontSize: 14,
    borderRadius: 10,
    borderRadiusLG: 14,
    lineWidth: 1,
    boxShadow: '0 18px 40px rgba(16, 53, 98, 0.14)',
    motionEaseOut: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
  },
  components: {
    Input: {
      activeShadow: 'none',
      paddingInline: 0,
      colorBgContainer: 'transparent',
    },
    Image: {
      previewOperationColor: 'rgba(255,255,255,0.85)',
    },
  },
};
