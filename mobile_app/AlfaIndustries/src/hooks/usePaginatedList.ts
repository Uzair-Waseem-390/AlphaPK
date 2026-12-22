// Mirrors frontend/src/hooks/usePaginatedList.js exactly.
// Core pagination primitive used by every list screen.

import { useCallback, useEffect, useRef, useState } from 'react';
import { extractErrorMessage } from '@/utils/errorMessage';

export type PaginatedMeta = {
  count: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
};

export type PaginatedResult<T> = {
  data: T[];
  meta: PaginatedMeta;
  extra: Record<string, unknown>;
  loading: boolean;
  initialLoading: boolean;
  error: string | null;
  filters: Record<string, unknown>;
  setFilters: (f: Record<string, unknown>) => void;
  page: number;
  setPage: (p: number) => void;
  refetch: () => Promise<void>;
};

export function usePaginatedList<T>(
  fetchFn: (params: Record<string, unknown>) => Promise<unknown>,
  initialFilters: Record<string, unknown> = {},
  pageSize = 25,
  deps: unknown[] = [],
): PaginatedResult<T> {
  const [results, setResults] = useState<T[]>([]);
  const [meta, setMeta] = useState<PaginatedMeta>({
    count: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize,
  });
  const [extra, setExtra] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFiltersState] = useState<Record<string, unknown>>(initialFilters);
  const [page, setPage] = useState(1);

  const fetchFnRef = useRef(fetchFn);
  fetchFnRef.current = fetchFn;

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== undefined && v !== null),
      );
      const response = await fetchFnRef.current({
        ...cleanFilters,
        page,
        page_size: pageSize,
      });

      if (Array.isArray(response)) {
        setResults(response as T[]);
        setMeta({ count: (response as T[]).length, totalPages: 1, currentPage: 1, pageSize: (response as T[]).length });
        setExtra({});
      } else {
        const r = response as Record<string, unknown>;
        setResults((r?.results as T[]) || []);
        setMeta({
          count: (r?.count as number) ?? 0,
          totalPages: (r?.total_pages as number) ?? 1,
          currentPage: (r?.current_page as number) ?? page,
          pageSize: (r?.page_size as number) ?? pageSize,
        });
        const { count, total_pages, current_page, page_size, results: _r, ...rest } = r || {};
        void count; void total_pages; void current_page; void page_size; void _r;
        setExtra(rest);
      }
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to fetch data'));
      setResults([]);
    } finally {
      setLoading(false);
      setHasLoadedOnce(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page, pageSize, ...deps]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const setFilters = (newFilters: Record<string, unknown>) => {
    setFiltersState(newFilters);
    setPage(1);
  };

  return {
    data: results,
    meta,
    extra,
    loading,
    initialLoading: loading && !hasLoadedOnce,
    error,
    filters,
    setFilters,
    page,
    setPage,
    refetch: fetchData,
  };
}
