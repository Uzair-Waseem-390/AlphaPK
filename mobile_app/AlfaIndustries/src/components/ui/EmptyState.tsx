import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';

type Props = { title?: string; message?: string; icon?: string };

export default function EmptyState({ title = 'No results', message = 'Nothing to show here yet.', icon = '📭' }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.msg}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing[8] },
  icon: { fontSize: 40, marginBottom: Spacing[3] },
  title: { fontSize: Typography.size.md, fontFamily: 'Inter_600SemiBold', color: colors.neutral[700], textAlign: 'center' },
  msg: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[400], textAlign: 'center', marginTop: Spacing[1] },
});
