import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';

type Props = {
  label: string;
  value: string | number;
  sub?: string;
  accent?: string;
  style?: ViewStyle;
};

export default function StatCard({ label, value, sub, accent = colors.primary[700], style }: Props) {
  return (
    <View style={[styles.card, { borderLeftColor: accent }, style]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
      {sub && <Text style={styles.sub}>{sub}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white, borderRadius: Radius.xl,
    borderLeftWidth: 4, padding: Spacing[4], ...Shadows.card,
  },
  label: { fontSize: Typography.size.sm, fontFamily: 'Inter_500Medium', color: colors.neutral[500] },
  value: { fontSize: Typography.size.xl, fontFamily: 'Inter_700Bold', marginTop: 2 },
  sub: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[400], marginTop: 2 },
});
