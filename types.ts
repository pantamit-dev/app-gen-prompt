export enum AppStyle {
  MINIMAL = 'Minimal',
  MODERN = 'Modern',
  GAMING = 'Gaming',
  CYBERPUNK = 'Cyberpunk',
  CORPORATE = 'Corporate',
  PASTEL = 'Pastel',
  DARK_MODE = 'Dark Mode'
}

export interface AppConfig {
  sheetId: string;
  driveId: string;
  appName: string;
  description: string;
  conditions: string;
  style: AppStyle;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export const INITIAL_CONFIG: AppConfig = {
  sheetId: '',
  driveId: '',
  appName: '',
  description: '',
  conditions: '',
  style: AppStyle.MODERN,
  colors: {
    primary: '#2563eb',
    secondary: '#64748b',
    accent: '#f59e0b'
  }
};