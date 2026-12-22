import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  right?: React.ReactNode;
};

export default function PageHeader({ title, subtitle, showBack = false, right }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        {showBack && (
          <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
        )}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      {right && <View style={styles.right}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing[4], paddingTop: Spacing[4], paddingBottom: Spacing[2],
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: Spacing[2], flex: 1 },
  backBtn: { marginRight: Spacing[1] },
  backIcon: { fontSize: 28, color: colors.primary[700], lineHeight: 32, fontFamily: 'Inter_600SemiBold' },
  title: { fontSize: Typography.size.xl, fontFamily: 'Inter_700Bold', color: colors.neutral[900] },
  subtitle: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 2 },
  right: { flexShrink: 0 },
});
