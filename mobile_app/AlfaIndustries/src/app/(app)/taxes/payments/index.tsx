import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { taxesApi } from '@/services/taxesApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';

type TaxPayment = { id: number; amount: string; payment_date: string; note?: string; reference_number?: string; };

export default function GSTPaymentsScreen() {
  const insets = useSafeAreaInsets();
  const { data, loading, initialLoading, error, refetch, meta } =
    usePaginatedList<TaxPayment>((p) => taxesApi.gstPayments.getAll(p), {}, 25);
  if (initialLoading) return <LoadingSpinner />;
  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="GST Payments" subtitle={`${meta.count} total`} showBack />
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList data={data} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.ref}>{item.reference_number ?? `#${item.id}`}</Text>
              <Text style={styles.amount}>{formatCurrency(parseFloat(item.amount))}</Text>
            </View>
            <Text style={styles.date}>{new Date(item.payment_date).toLocaleDateString()}</Text>
            {item.note && <Text style={styles.note}>{item.note}</Text>}
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No GST payments" icon="🧾" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4], paddingTop: Spacing[2] },
  listEmpty: { flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: Radius.xl, padding: Spacing[4], ...Shadows.card },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  ref: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  amount: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  date: { fontSize: Typography.size.sm, color: colors.neutral[400], marginTop: 2 },
  note: { fontSize: Typography.size.xs, color: colors.neutral[500], marginTop: Spacing[1] },
});
