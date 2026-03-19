import { useCallback, useRef, useState } from 'react';

import { useAppTheme } from './theme-context';
import { Box, RootContainer, Text } from './atoms';
import { FetchFilters, PageHeader, PersonList } from './components';
import type { User } from './types';

const API_URL = 'http://localhost:8080/api/users-with-pet';
const INFINITE_SCROLL_THRESHOLD = 18;
const PAGE_SIZE = 24;

const pageShellStyles = {
  width: 'min(1180px, calc(100% - 2rem))',
  margin: '0 auto',
  padding: '3rem 0 4.5rem',
};

type UsersPayload = {
  users?: User[];
  data?: User[];
};

type RequestState = {
  countryFilter: string;
  requestedTotal: number;
  pageSize: number;
  nextPage: number;
};

const normalizeUsers = (payload: User[] | UsersPayload): User[] => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.users)) return payload.users;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

const getRequestedTotal = (value: string): number => {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return 10;
  return parsed;
};

export default function App() {
  const { theme } = useAppTheme();
  const [users, setUsers] = useState<User[]>([]);
  const [countryFilter, setCountryFilter] = useState('All');
  const [limitInput, setLimitInput] = useState('10');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [hasMore, setHasMore] = useState(false);

  const requestRef = useRef<RequestState>({
    countryFilter: 'All',
    requestedTotal: 10,
    pageSize: 10,
    nextPage: 1,
  });

  const loadPage = useCallback(async (page: number) => {
    const {
      countryFilter: activeCountry,
      requestedTotal,
      pageSize,
    } = requestRef.current;
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('results', String(pageSize));

    if (activeCountry !== 'All') {
      params.set('nationality', activeCountry);
    }

    const requestUrl = `${API_URL}?${params.toString()}`;
    const response = await fetch(requestUrl, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const payload = (await response.json()) as User[] | UsersPayload;
    const normalized = normalizeUsers(payload);
    const remainingAfterPage = requestedTotal - page * pageSize;
    const shouldKeepLoading =
      requestedTotal > INFINITE_SCROLL_THRESHOLD &&
      normalized.length === pageSize &&
      remainingAfterPage > 0;

    return {
      normalized,
      shouldKeepLoading,
    };
  }, []);

  const fetchUsers = useCallback(async () => {
    const requestedTotal = getRequestedTotal(limitInput);
    const pageSize =
      requestedTotal > INFINITE_SCROLL_THRESHOLD ? PAGE_SIZE : requestedTotal;

    requestRef.current = {
      countryFilter,
      requestedTotal,
      pageSize,
      nextPage: 2,
    };

    setLoading(true);
    setLoadingMore(false);
    setError('');
    setUsers([]);
    setHasMore(false);

    try {
      const { normalized, shouldKeepLoading } = await loadPage(1);
      const initialUsers = normalized.slice(0, requestedTotal);

      setUsers(initialUsers);
      setHasMore(shouldKeepLoading && initialUsers.length < requestedTotal);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch users');
      setUsers([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [countryFilter, limitInput, loadPage]);

  const handleLoadMore = useCallback(async () => {
    if (loading || loadingMore || !hasMore) return;

    setLoadingMore(true);

    try {
      const page = requestRef.current.nextPage;
      const requestedTotal = requestRef.current.requestedTotal;
      const { normalized, shouldKeepLoading } = await loadPage(page);

      requestRef.current = {
        ...requestRef.current,
        nextPage: page + 1,
      };

      setUsers(currentUsers => {
        const remaining = Math.max(requestedTotal - currentUsers.length, 0);
        const nextChunk = normalized.slice(0, remaining);
        const combined = [...currentUsers, ...nextChunk];

        setHasMore(shouldKeepLoading && combined.length < requestedTotal);
        return combined;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load more users');
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  }, [hasMore, loadPage, loading, loadingMore]);

  return (
    <RootContainer>
      <Box style={pageShellStyles}>
        <PageHeader />

        <FetchFilters
          loading={loading}
          countryFilter={countryFilter}
          limitInput={limitInput}
          onCountryChange={setCountryFilter}
          onLimitChange={setLimitInput}
          handleFetchAndSetUsers={fetchUsers}
        />

        {error ? (
          <Text mt='1.25rem' color={theme.colors.danger}>
            {error}
          </Text>
        ) : null}

        {!error && !loading && users.length ? (
          <Text mt='1.5rem' color={theme.colors.textMuted}>
            Showing {users.length} of {requestRef.current.requestedTotal} requested
            users
          </Text>
        ) : null}

        <PersonList
          users={users}
          hasMore={hasMore}
          loadingMore={loadingMore}
          onLoadMore={handleLoadMore}
        />
      </Box>
    </RootContainer>
  );
}
