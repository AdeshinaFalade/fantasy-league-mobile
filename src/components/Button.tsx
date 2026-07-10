import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'text';
  loading?: boolean;
  disabled?: boolean;
  iconName?: string;
  iconSize?: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  iconName,
  iconSize = 18,
  style,
  textStyle,
}) => {
  const theme = useTheme();

  const getStyles = () => {
    let buttonColor = theme.colors.primary;
    let textColor = '#ffffff';
    let borderColor = 'transparent';
    let borderWidth = 0;

    switch (variant) {
      case 'secondary':
        buttonColor = theme.colors.primaryLight;
        textColor = theme.colors.primary;
        break;
      case 'danger':
        buttonColor = theme.colors.error;
        textColor = '#ffffff';
        break;
      case 'outline':
        buttonColor = 'transparent';
        textColor = theme.colors.primary;
        borderColor = theme.colors.border;
        borderWidth = 1;
        break;
      case 'text':
        buttonColor = 'transparent';
        textColor = theme.colors.primary;
        break;
    }

    if (disabled) {
      buttonColor = theme.dark ? '#334155' : '#f1f5f9';
      textColor = theme.colors.textMuted;
      borderColor = 'transparent';
    }

    return { buttonColor, textColor, borderColor, borderWidth };
  };

  const { buttonColor, textColor, borderColor, borderWidth } = getStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.button,
        {
          backgroundColor: buttonColor,
          borderColor,
          borderWidth,
          borderRadius: 12,
          paddingVertical: theme.spacing.md - 2,
          paddingHorizontal: theme.spacing.lg,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <>
          {iconName && !loading && (
            <Icon
              name={iconName}
              size={iconSize}
              color={textColor}
              style={styles.icon}
            />
          )}
          <Text
            style={[
              styles.text,
              theme.typography.button,
              { color: textColor },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    textAlign: 'center',
  },
  icon: {
    marginRight: 8,
  },
});
