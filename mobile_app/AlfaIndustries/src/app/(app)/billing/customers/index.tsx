import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { billingApi } from '@/services/billingApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import Badge, { BadgeVariant } from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';

type Customer = {
  id: number; name: string; code: string; mobile?: string;
  credit_tier?: string; credit_score?: number;
};

const tierVariant = (tier?: string): BadgeVariant =>
  tier === 'good' ? 'success' : tier === 'average' ? 'warning' : tier === 'poor' ? 'error' : 'default';

export default function CustomersScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Customer>((p) => billingApi.customers.getAll(p), {}, 25);

  const handleSearch = (v: string) => {
    setSearch(v);
    setFilters({ search: v || undefined });
  };

  const renderItem = ({ item }: { item: Customer }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(app)/billing/customers/${item.id}` as never)}
      activeOpacity={0.7}
    >
      <View style={styles.cardTop}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.name[0]?.toUpperCase()}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.code}>{item.code}</Text>
        </View>
        {item.credit_tier && (
          <Badge variant={tierVariant(item.credit_tier)} label={item.credit_tier} />
        )}
      </View>
      {item.mobile && <Text style={styles.mobile}>📞 {item.mobile}</Text>}
    </TouchableOpacity>
  );

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Customers" subtitle={`${meta.count} total`} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search by name or code…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No customers" message="No customers found." icon="👥" /> : null}
        ItemSeparatorComponent={() => <View style={{ height: Spacing[2] }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  searchWrap: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[3] },
  list: { paddingHorizontal: Spacing[4], paddingBottom: Spacing[4] },
  listEmpty: { flex: 1 },
  card: {
    backgroundColor: colors.white, borderRadius: Radius.xl,
    padding: Spacing[4], ...Shadows.card,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing[3] },
  avatar: {
    width: 44, height: 44, borderRadius: Radius.full,
    backgroundColor: colors.primary[100], alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: Typography.size.md, fontFamily: 'Inter_700Bold', color: colors.primary[700] },
  cardInfo: { flex: 1 },
  name: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  code: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 1 },
  mobile: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: Spacing[2] },
});
