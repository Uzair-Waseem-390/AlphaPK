import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { billingApi } from '@/services/billingApi';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import DetailRow from '@/components/ui/DetailRow';
import Badge, { BadgeVariant } from '@/components/ui/Badge';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import StatCard from '@/components/ui/StatCard';
import { colors } from '@/constants/colors';
import { Spacing, Typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/helpers';
import { extractErrorMessage } from '@/utils/errorMessage';

const tierVariant = (t?: string): BadgeVariant =>
  t === 'good' ? 'success' : t === 'average' ? 'warning' : t === 'poor' ? 'error' : 'default';

export default function CustomerDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [customer, setCustomer] = useState<Record<string, unknown> | null>(null);
  const [outstanding, setOutstanding] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      try {
        const [c, o] = await Promise.all([
          billingApi.customers.getById(Number(id)),
          billingApi.customers.getOutstandingSummary(Number(id)),
        ]);
        setCustomer(c as Record<string, unknown>);
        setOutstanding(o as Record<string, unknown>);
      } catch (e) { setError(extractErrorMessage(e)); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorBanner message={error} />;
  if (!customer) return null;

  return (
    <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: insets.bottom + Spacing[8] }}>
      <PageHeader title={String(customer.name)} subtitle={String(customer.code)} showBack />

      <View style={styles.stats}>
        <StatCard label="Outstanding" value={formatCurrency(outstanding?.total_outstanding as number)}
          accent={colors.warning[600]} style={{ flex: 1 }} />
        <StatCard label="Credit Score" value={String(customer.credit_score ?? '—')}
          accent={customer.credit_tier === 'good' ? colors.success[600] : colors.error[600]} style={{ flex: 1 }} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Info</Text>
        <Card>
          <DetailRow label="Name" value={String(customer.name)} />
          <DetailRow label="Code" value={String(customer.code)} />
          <DetailRow label="Mobile" value={customer.mobile ? String(customer.mobile) : undefined} />
          <DetailRow label="Address" value={customer.address ? String(customer.address) : undefined} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: Spacing[2] }}>
            <Text style={styles.label}>Credit Tier</Text>
            <Badge variant={tierVariant(customer.credit_tier as string)} label={String(customer.credit_tier ?? '—')} />
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.neutral[50] },
  stats: { flexDirection: 'row', gap: Spacing[3], paddingHorizontal: Spacing[4], marginBottom: Spacing[4] },
  section: { paddingHorizontal: Spacing[4], marginBottom: Spacing[4] },
  sectionTitle: { fontSize: Typography.size.md, fontFamily: 'Inter_600SemiBold', color: colors.neutral[900], marginBottom: Spacing[2] },
  label: { fontSize: Typography.size.sm, fontFamily: 'Inter_400Regular', color: colors.neutral[500] },
});
