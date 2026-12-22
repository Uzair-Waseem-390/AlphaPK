import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Spacing, Typography } from '@/constants/theme';

type Props = { message: string; onRetry?: () => void };

export default function ErrorBanner({ message, onRetry }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.msg}>{message}</Text>
      {onRetry && (
        <Pressable onPress={onRetry} style={styles.btn}>
          <Text style={styles.btnText}>Retry</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    margin: Spacing[4], padding: Spacing[4],
    backgroundColor: colors.error[50], borderRadius: Radius.lg,
    borderLeftWidth: 3, borderLeftColor: colors.error[500],
  },
  msg: { fontSize: Typography.size.sm, color: colors.error[700], fontFamily: 'Inter_400Regular' },
  btn: { marginTop: Spacing[2] },
  btnText: { fontSize: Typography.size.sm, color: colors.error[600], fontFamily: 'Inter_600SemiBold' },
});
