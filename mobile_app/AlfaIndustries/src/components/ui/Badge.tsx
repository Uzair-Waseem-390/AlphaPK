import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Typography } from '@/constants/theme';

export type BadgeVariant =
  | 'default' | 'draft' | 'confirmed' | 'unpaid' | 'partial' | 'paid'
  | 'pending' | 'accepted' | 'success' | 'warning' | 'error' | 'info' | 'cancelled';

const MAP: Record<BadgeVariant, { bg: string; text: string }> = {
  default:   { bg: colors.neutral[100], text: colors.neutral[600] },
  draft:     { bg: colors.neutral[100], text: colors.neutral[600] },
  confirmed: { bg: colors.info[50],     text: colors.info[600] },
  unpaid:    { bg: colors.error[50],    text: colors.error[700] },
  partial:   { bg: colors.warning[50],  text: colors.warning[700] },
  paid:      { bg: colors.success[50],  text: colors.success[700] },
  pending:   { bg: '#fff7ed',           text: '#c2410c' },
  accepted:  { bg: colors.success[50],  text: colors.success[700] },
  success:   { bg: colors.success[50],  text: colors.success[700] },
  warning:   { bg: colors.warning[50],  text: colors.warning[700] },
  error:     { bg: colors.error[50],    text: colors.error[700] },
  info:      { bg: colors.info[50],     text: colors.info[600] },
  cancelled: { bg: colors.neutral[100], text: colors.neutral[500] },
};

type Props = { variant?: BadgeVariant; label: string };

export default function Badge({ variant = 'default', label }: Props) {
  const { bg, text } = MAP[variant] ?? MAP.default;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: Typography.size.xs,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'capitalize',
  },
});
