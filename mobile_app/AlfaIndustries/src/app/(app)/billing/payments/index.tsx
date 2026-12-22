import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { billingApi } from '@/services/billingApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';

type Payment = {
  id: number; reference_number: string; bill_number: string;
  customer_name: string; amount: string; payment_date: string; note?: string;
};

export default function BillingPaymentsScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Payment>((p) => billingApi.payments.getAll(p), {}, 25);

  const handleSearch = (v: string) => {
    setSearch(v);
    setFilters({ search: v || undefined });
  };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Billing Payments" subtitle={`${meta.count} total`} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search by reference or bill…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ref}>{item.reference_number}</Text>
                <Text style={styles.bill}>Bill: {item.bill_number}</Text>
                <Text style={styles.customer}>{item.customer_name}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.amount}>{formatCurrency(parseFloat(item.amount))}</Text>
                <Text style={styles.date}>{new Date(item.payment_date).toLocaleDateString()}</Text>
              </View>
            </View>
            {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No payments" icon="💳" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  searchWrap: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[2] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4] },
  listEmpty: { flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: Radius.xl, padding: Spacing[4], ...Shadows.card },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  ref: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  bill: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 2 },
  customer: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500] },
  amount: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  date: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[400], marginTop: 2 },
  note: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[400], marginTop: Spacing[2] },
});
