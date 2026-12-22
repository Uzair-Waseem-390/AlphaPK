import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { purchasesApi } from '@/services/purchasesApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import StatCard from '@/components/ui/StatCard';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { extractErrorMessage } from '@/utils/errorMessage';

type InventoryStats = { total_products: number; low_stock_count: number; out_of_stock_count: number; };
type InventoryItem = { product: { id: number; name: string; code: string; category?: { name: string } }; quantity: number; last_updated_at: string; };

const qtyColor = (q: number) => q === 0 ? colors.error[600] : q <= 5 ? colors.warning[600] : colors.success[600];

export default function InventoryScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState<InventoryStats | null>(null);
  const [statsError, setStatsError] = useState('');

  useEffect(() => {
    purchasesApi.inventory.getStats()
      .then((r) => setStats(r as InventoryStats))
      .catch((e) => setStatsError(extractErrorMessage(e)));
  }, []);

  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<InventoryItem>((p) => purchasesApi.inventory.getAll(p), {}, 25);

  const handleSearch = (v: string) => { setSearch(v); setFilters({ search: v || undefined }); };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Inventory" subtitle={`${meta.count} products`} />

      {/* Stats strip */}
      {stats && (
        <View style={styles.statsRow}>
          <StatCard label="Total" value={stats.total_products} accent={colors.primary[700]} style={{ flex: 1 }} />
          <StatCard label="Low Stock" value={stats.low_stock_count} accent={colors.warning[600]} style={{ flex: 1 }} />
          <StatCard label="Out of Stock" value={stats.out_of_stock_count} accent={colors.error[600]} style={{ flex: 1 }} />
        </View>
      )}

      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search by name or code…" />
      </View>
      {(error || statsError) && <ErrorBanner message={error || statsError} onRetry={refetch} />}
      <FlatList
        data={data} keyExtractor={(i) => String(i.product.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.product.name}</Text>
                <Text style={styles.code}>{item.product.code}</Text>
                {item.product.category && <Text style={styles.cat}>{item.product.category.name}</Text>}
              </View>
              <View style={[styles.qtyBadge, { backgroundColor: qtyColor(item.quantity) + '20' }]}>
                <Text style={[styles.qty, { color: qtyColor(item.quantity) }]}>{item.quantity}</Text>
                <Text style={[styles.qtyLabel, { color: qtyColor(item.quantity) }]}>units</Text>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No inventory" icon="📦" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  statsRow: { flexDirection: 'row', gap: Spacing[2], paddingHorizontal: Spacing[4], marginBottom: Spacing[3] },
  searchWrap: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[2] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4] },
  listEmpty: { flex: 1 },
  card: { backgroundColor: colors.white, borderRadius: Radius.xl, padding: Spacing[4], ...Shadows.card },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  code: { fontSize: Typography.size.sm, color: colors.neutral[400], marginTop: 2 },
  cat: { fontSize: Typography.size.xs, color: colors.accent[600], marginTop: 2 },
  qtyBadge: { alignItems: 'center', justifyContent: 'center', borderRadius: Radius.lg, paddingHorizontal: Spacing[3], paddingVertical: Spacing[2] },
  qty: { fontSize: Typography.size.xl, fontFamily: 'Inter_700Bold' },
  qtyLabel: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular' },
});
