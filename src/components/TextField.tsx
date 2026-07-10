import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  iconName?: string;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  iconName,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  ...rest
}) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text
          style={[
            styles.label,
            theme.typography.bodySmall,
            { color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
            labelStyle,
          ]}
        >
          {label}
        </Text>
      )}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.error : theme.colors.border,
            borderWidth: 1,
            borderRadius: 12,
            paddingHorizontal: theme.spacing.md,
          },
          inputStyle,
        ]}
      >
        {iconName && (
          <Icon
            name={iconName}
            size={20}
            color={error ? theme.colors.error : theme.colors.textMuted}
            style={styles.icon}
          />
        )}
        <TextInput
          placeholderTextColor={theme.colors.textMuted}
          style={[
            styles.input,
            theme.typography.bodyMedium,
            { color: theme.colors.text, height: 48 },
          ]}
          {...rest}
        />
      </View>
      {error && (
        <Text
          style={[
            styles.error,
            theme.typography.caption,
            { color: theme.colors.error, marginTop: theme.spacing.xs },
            errorStyle,
          ]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
  },
  error: {
    fontWeight: '500',
  },
});
