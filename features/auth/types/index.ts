import type useAuthForm from '@/features/auth/hooks/forms/useAuthForm';

export type Step = 'form' | 'otp' | 'forgot' | 'forgotSent';

export type AuthForm = ReturnType<typeof useAuthForm>;

export interface FormProps {
  form: AuthForm;
}
