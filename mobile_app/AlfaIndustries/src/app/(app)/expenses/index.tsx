import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cashFlowApi } from '@/services/cashFlowApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';

type Expense = { id: number; name: string; category?: { name: string }; amount: string; expense_date: string; description?: string; };

export default function ExpensesScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Expense>((p) => cashFlowApi.expenses.getAll(p), {}, 25);

  const handleSearch = (v: string) => { setSearch(v); setFilters({ search: v || undefined }); };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Expenses" subtitle={`${meta.count} total`} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search expenses…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                {item.category && <Text style={styles.cat}>{item.category.name}</Text>}
                {item.description && <Text style={styles.desc}>{item.description}</Text>}
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.amount}>{formatCurrency(parseFloat(item.amount))}</Text>
                <Text style={styles.date}>{new Date(item.expense_date).toLocaleDateString()}</Text>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No expenses" icon="💸" /> : null}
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  cat: { fontSize: Typography.size.xs, color: colors.accent[600], marginTop: 2 },
  desc: { fontSize: Typography.size.xs, color: colors.neutral[400], marginTop: 2 },
  amount: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.error[600] },
  date: { fontSize: Typography.size.xs, color: colors.neutral[400], marginTop: 2 },
});
