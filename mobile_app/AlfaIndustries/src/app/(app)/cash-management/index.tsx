import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cashManagementApi } from '@/services/cashManagementApi';
import PageHeader from '@/components/ui/PageHeader';
import StatCard from '@/components/ui/StatCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Spacing } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';
import { extractErrorMessage } from '@/utils/errorMessage';

export default function CashManagementScreen() {
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    cashManagementApi.getStats().then((r) => setStats(r as Record<string, unknown>)).catch((e) => setError(extractErrorMessage(e))).finally(() => setLoading(false));
  }, []);
  if (loading) return <LoadingSpinner />;
  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: insets.bottom + Spacing[8] }}>
      <PageHeader title="Cash Management" />
      {error && <ErrorBanner message={error} />}
      {stats && (
        <View style={styles.grid}>
          <StatCard label="Cash in Hand" value={formatCurrency(stats.cash_in_hand as number)} accent={colors.primary[700]} />
          <StatCard label="Total Investor Capital" value={formatCurrency(stats.total_investor_capital as number)} accent={colors.accent[600]} />
          <StatCard label="Total Adjustments" value={formatCurrency(stats.total_adjustments as number)} accent={colors.neutral[600]} />
        </View>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  grid: { paddingHorizontal: Spacing[4], gap: Spacing[3] },
});
