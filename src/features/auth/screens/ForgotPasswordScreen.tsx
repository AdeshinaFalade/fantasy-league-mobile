import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { useTheme } from '../../../hooks/useTheme';
import { TextField } from '../../../components/TextField';
import { Button } from '../../../components/Button';
import { AppBar } from '../../../components/AppBar';

const forgotPasswordSchema = zod.object({
  email: zod.string().email('Please enter a valid email address'),
});

type ForgotPasswordFormData = zod.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setLoading(true);
    // Simulate recovery email submission
    await new Promise<void>((resolve) => setTimeout(() => resolve(), 1000));
    setLoading(false);
    setSuccess(true);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <AppBar
        title="Reset Password"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: theme.spacing.lg },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {success ? (
            <View style={styles.successContainer}>
              <Text
                style={[
                  styles.title,
                  theme.typography.h2,
                  { color: theme.colors.text, marginBottom: theme.spacing.sm },
                ]}
              >
                Check Your Email
              </Text>
              <Text
                style={[
                  styles.message,
                  theme.typography.bodyMedium,
                  { color: theme.colors.textSecondary, marginBottom: theme.spacing.lg },
                ]}
              >
                We have sent password reset instructions to your email address if it is registered in our system.
              </Text>
              <Button
                title="Back to Sign In"
                onPress={() => navigation.navigate('Login')}
                style={{ width: '100%' }}
              />
            </View>
          ) : (
            <View style={styles.formContainer}>
              <Text
                style={[
                  styles.title,
                  theme.typography.h2,
                  { color: theme.colors.text, marginBottom: theme.spacing.sm },
                ]}
              >
                Forgot Password?
              </Text>
              <Text
                style={[
                  styles.message,
                  theme.typography.bodyMedium,
                  { color: theme.colors.textSecondary, marginBottom: theme.spacing.xl },
                ]}
              >
                Enter your email address below and we'll send you instructions to reset your password.
              </Text>

              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="Email Address"
                    placeholder="email@example.com"
                    iconName="mail-outline"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    error={errors.email?.message}
                    containerStyle={{ marginBottom: theme.spacing.lg }}
                  />
                )}
              />

              <Button
                title="Send Reset Instructions"
                onPress={handleSubmit(onSubmit)}
                loading={loading}
                style={{ width: '100%' }}
              />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  formContainer: {
    width: '100%',
  },
  title: {
    fontWeight: '700',
  },
  message: {
    lineHeight: 22,
  },
});
