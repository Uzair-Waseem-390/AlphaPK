import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ratesApi } from '@/services/ratesApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';

type Rate = { id: number; product: { name: string; code: string; category?: { name: string } }; selling_price: string; };

export default function RatesScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Rate>((p) => ratesApi.getAll(p), {}, 25);
  const handleSearch = (v: string) => { setSearch(v); setFilters({ search: v || undefined }); };
  if (initialLoading) return <LoadingSpinner />;
  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Rates" subtitle={`${meta.count} products`} />
      <View style={styles.searchWrap}><SearchBar onSearch={handleSearch} value={search} placeholder="Search product…" /></View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList data={data} keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.product.name}</Text>
                <Text style={styles.code}>{item.product.code}</Text>
                {item.product.category && <Text style={styles.cat}>{item.product.category.name}</Text>}
              </View>
              <Text style={styles.price}>{formatCurrency(parseFloat(item.selling_price))}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No rates" icon="💰" /> : null}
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
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  code: { fontSize: Typography.size.sm, color: colors.neutral[400], marginTop: 2 },
  cat: { fontSize: Typography.size.xs, color: colors.accent[600], marginTop: 2 },
  price: { fontSize: Typography.size.lg, fontFamily: 'Inter_700Bold', color: colors.success[600] },
});
