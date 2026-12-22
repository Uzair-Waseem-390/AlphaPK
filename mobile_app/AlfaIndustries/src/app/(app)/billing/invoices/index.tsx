import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { billingApi } from '@/services/billingApi';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import PageHeader from '@/components/ui/PageHeader';
import SearchBar from '@/components/ui/SearchBar';
import Tabs from '@/components/ui/Tabs';
import Badge, { BadgeVariant } from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { colors } from '@/constants/colors';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';

type TabKey = 'all' | 'drafts' | 'confirmed' | 'outstanding' | 'due';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'drafts', label: 'Drafts' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'outstanding', label: 'Outstanding' },
  { key: 'due', label: 'Due' },
];

type Invoice = {
  id: number; bill_number: string;
  customer?: { name: string };
  status: string; payment_status: string;
  grand_total: string; created_at: string;
};

const fetchFns: Record<TabKey, (p: Record<string, unknown>) => Promise<unknown>> = {
  all:         (p) => billingApi.invoices.getAll(p),
  drafts:      (p) => billingApi.invoices.getDrafts(p),
  confirmed:   (p) => billingApi.invoices.getConfirmed(p),
  outstanding: (p) => billingApi.invoices.getOutstanding(p),
  due:         (p) => billingApi.invoices.getDue(p),
};

const paymentBadge = (s: string): BadgeVariant =>
  s === 'paid' ? 'paid' : s === 'partial' ? 'partial' : 'unpaid';

export default function InvoicesScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>('all');
  const [search, setSearch] = useState('');

  const { data, loading, initialLoading, error, refetch, setFilters, meta } =
    usePaginatedList<Invoice>((p) => fetchFns[tab](p), {}, 25, [tab]);

  const handleSearch = (v: string) => {
    setSearch(v);
    setFilters({ bill_number: v || undefined });
  };

  const handleTabChange = (t: TabKey) => {
    setTab(t);
    setSearch('');
  };

  const renderItem = ({ item }: { item: Invoice }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(app)/billing/invoices/${item.id}` as never)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.billNo}>{item.bill_number}</Text>
          <Text style={styles.customer}>{item.customer?.name ?? '—'}</Text>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 4 }}>
          <Text style={styles.amount}>{formatCurrency(parseFloat(item.grand_total))}</Text>
          <Badge variant={paymentBadge(item.payment_status)} label={item.payment_status} />
        </View>
      </View>
      <View style={[styles.row, { marginTop: Spacing[2] }]}>
        <Badge variant={item.status as BadgeVariant} label={item.status} />
        <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
      </View>
    </TouchableOpacity>
  );

  if (initialLoading) return <LoadingSpinner />;

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom }]}>
      <PageHeader title="Invoices" subtitle={`${meta.count} total`} />
      <Tabs tabs={TABS} active={tab} onChange={handleTabChange} />
      <View style={styles.searchWrap}>
        <SearchBar onSearch={handleSearch} value={search} placeholder="Search by bill number…" />
      </View>
      {error && <ErrorBanner message={error} onRetry={refetch} />}
      <FlatList
        data={data}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, !data.length && styles.listEmpty]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading && !initialLoading} onRefresh={refetch} tintColor={colors.primary[600]} />}
        ListEmptyComponent={!loading ? <EmptyState title="No invoices" icon="🧾" /> : null}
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
  billNo: { fontSize: Typography.size.base, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900] },
  customer: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500], marginTop: 2 },
  amount: { fontSize: Typography.size.base, fontFamily: 'Inter_700Bold', color: colors.neutral[900] },
  date: { fontSize: Typography.size.xs, fontFamily: 'Inter_400Regular', color: colors.neutral[400] },
});
