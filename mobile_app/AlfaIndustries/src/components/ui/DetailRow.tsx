import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';

type Props = { label: string; value?: string | number | null; mono?: boolean };

export default function DetailRow({ label, value, mono = false }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, mono && styles.mono]}>{value ?? '—'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    paddingVertical: Spacing[2], borderBottomWidth: 1, borderBottomColor: colors.neutral[100],
  },
  label: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], flex: 1 },
  value: { fontSize: Typography.size.sm, fontFamily: 'Inter_500Medium', color: colors.neutral[900], flex: 1, textAlign: 'right' },
  mono: { fontFamily: 'Inter_400Regular' },
});
