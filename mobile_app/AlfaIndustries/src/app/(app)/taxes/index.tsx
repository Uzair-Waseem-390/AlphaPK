import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { taxesApi } from '@/services/taxesApi';
import PageHeader from '@/components/ui/PageHeader';
import StatCard from '@/components/ui/StatCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Spacing } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';
import { extractErrorMessage } from '@/utils/errorMessage';

export default function TaxesOverviewScreen() {
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    taxesApi.getStats().then((r) => setStats(r as Record<string, unknown>)).catch((e) => setError(extractErrorMessage(e))).finally(() => setLoading(false));
  }, []);
  if (loading) return <LoadingSpinner />;
  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: insets.bottom + Spacing[8] }}>
      <PageHeader title="Taxes Overview" />
      {error && <ErrorBanner message={error} />}
      {stats && (
        <View style={styles.grid}>
          <StatCard label="Total GST Collected" value={formatCurrency(stats.total_gst_collected as number)} accent={colors.info[600]} style={styles.card} />
          <StatCard label="Total GST Paid" value={formatCurrency(stats.total_gst_paid as number)} accent={colors.success[600]} style={styles.card} />
          <StatCard label="GST Balance" value={formatCurrency(stats.gst_balance as number)} accent={colors.warning[600]} style={styles.card} />
          <StatCard label="Total WHT Deducted" value={formatCurrency(stats.total_wht_deducted as number)} accent={colors.primary[700]} style={styles.card} />
          <StatCard label="Total WHT Paid" value={formatCurrency(stats.total_wht_paid as number)} accent={colors.success[600]} style={styles.card} />
          <StatCard label="WHT Balance" value={formatCurrency(stats.wht_balance as number)} accent={colors.warning[600]} style={styles.card} />
        </View>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  grid: { paddingHorizontal: Spacing[4], gap: Spacing[3] },
  card: {},
});
