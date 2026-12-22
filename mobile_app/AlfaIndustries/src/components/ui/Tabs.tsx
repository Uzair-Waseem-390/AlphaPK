import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors } from '@/constants/colors';
import { Radius, Spacing, Typography } from '@/constants/theme';

export type Tab<T extends string> = { key: T; label: string };

type Props<T extends string> = {
  tabs: Tab<T>[];
  active: T;
  onChange: (key: T) => void;
};

export default function Tabs<T extends string>({ tabs, active, onChange }: Props<T>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Pressable
            key={t.key}
            onPress={() => onChange(t.key)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  row: { gap: Spacing[2], paddingHorizontal: Spacing[4], paddingVertical: Spacing[2] },
  tab: {
    paddingHorizontal: Spacing[4], paddingVertical: Spacing[2],
    borderRadius: Radius.full, backgroundColor: colors.neutral[100],
  },
  tabActive: { backgroundColor: colors.primary[700] },
  label: { fontSize: Typography.size.sm, fontFamily: 'Inter_500Medium', color: colors.neutral[600] },
  labelActive: { color: colors.white, fontFamily: 'Inter_600SemiBold' },
});
