import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '@/constants/colors';
import { Radius, Spacing, Typography } from '@/constants/theme';

type Variant = 'primary' | 'secondary' | 'danger' | 'success' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const SIZE_H: Record<Size, number> = { sm: 34, md: 42, lg: 50 };
const SIZE_PX: Record<Size, number> = { sm: Spacing[3], md: Spacing[4], lg: Spacing[6] };
const SIZE_FONT: Record<Size, number> = { sm: Typography.size.sm, md: Typography.size.base, lg: Typography.size.md };

const GRADIENT: Record<string, [string, string]> = {
  primary: gradients.brand as [string, string],
  danger:  ['#ef4444', '#dc2626'],
  success: ['#10b981', '#059669'],
};

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
};

export default function Button({
  label, onPress, variant = 'primary', size = 'md',
  loading = false, disabled = false, style, fullWidth = false,
}: Props) {
  const isDisabled = disabled || loading;
  const h = SIZE_H[size];
  const px = SIZE_PX[size];
  const fs = SIZE_FONT[size];

  const content = loading
    ? <ActivityIndicator color={variant === 'secondary' || variant === 'outline' ? colors.primary[700] : colors.white} size="small" />
    : <Text style={[styles.label, { fontSize: fs, color: variant === 'secondary' || variant === 'outline' ? colors.neutral[700] : colors.white }]}>{label}</Text>;

  const containerStyle = [
    styles.base,
    { height: h, paddingHorizontal: px, borderRadius: Radius.lg, opacity: isDisabled ? 0.6 : 1 },
    fullWidth && { alignSelf: 'stretch' as const },
    style,
  ];

  if (variant === 'secondary') {
    return (
      <Pressable onPress={onPress} disabled={isDisabled} style={({ pressed }) => [...containerStyle, styles.secondary, pressed && styles.pressed]}>
        {content}
      </Pressable>
    );
  }
  if (variant === 'outline') {
    return (
      <Pressable onPress={onPress} disabled={isDisabled} style={({ pressed }) => [...containerStyle, styles.outline, pressed && styles.pressed]}>
        {content}
      </Pressable>
    );
  }

  const grad = GRADIENT[variant] ?? GRADIENT.primary;
  return (
    <Pressable onPress={onPress} disabled={isDisabled} style={({ pressed }) => [pressed && styles.pressed, fullWidth && { alignSelf: 'stretch' as const }]}>
      <LinearGradient colors={grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        style={[styles.base, { height: h, paddingHorizontal: px, borderRadius: Radius.lg, opacity: isDisabled ? 0.6 : 1 }, style]}>
        {content}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  label: { fontFamily: 'Inter_600SemiBold' },
  secondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.neutral[200] },
  outline: { backgroundColor: colors.transparent, borderWidth: 1, borderColor: colors.primary[600] },
  pressed: { opacity: 0.8 },
});
