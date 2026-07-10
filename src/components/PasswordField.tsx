import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';

export interface PasswordFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
}

export const PasswordField: React.FC<PasswordFieldProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  ...rest
}) => {
  const theme = useTheme();
  const [secureTextEntry, setSecureTextEntry] = useState(true);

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
        <Icon
          name="lock-closed-outline"
          size={20}
          color={error ? theme.colors.error : theme.colors.textMuted}
          style={styles.icon}
        />
        <TextInput
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            theme.typography.bodyMedium,
            { color: theme.colors.text, height: 48 },
          ]}
          {...rest}
        />
        <TouchableOpacity
          onPress={() => setSecureTextEntry((prev) => !prev)}
          activeOpacity={0.7}
          style={styles.eyeButton}
        >
          <Icon
            name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={theme.colors.textSecondary}
          />
        </TouchableOpacity>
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
  eyeButton: {
    padding: 4,
  },
  error: {
    fontWeight: '500',
  },
});
