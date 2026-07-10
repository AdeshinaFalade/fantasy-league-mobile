import { useAppStore } from '../app/store/useAppStore';
import { lightTheme, darkTheme, AppTheme } from '../app/theme/theme';

export const useTheme = (): AppTheme => {
  const themeMode = useAppStore((state) => state.theme);
  return themeMode === 'dark' ? darkTheme : lightTheme;
};
