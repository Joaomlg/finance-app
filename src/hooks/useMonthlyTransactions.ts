import { Moment } from 'moment';
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Toast from 'react-native-toast-message';
import AppContext, { TransactionsByMonth } from '../contexts/AppContext';
import { Transaction } from '../models';
import { CURRENT_MONTH, getLastMonths, getMonthKey } from '../utils/date';

export type MonthTransactions = {
  date: Moment;
  transactions: Transaction[];
};

// Stops at the first month not loaded, because the history cannot have gaps
const countLoadedMonths = (transactionsByMonth: TransactionsByMonth) => {
  const month = CURRENT_MONTH.clone();
  let count = 0;

  while (transactionsByMonth[getMonthKey(month)]) {
    count++;
    month.subtract(1, 'month');
  }

  return count;
};

const useMonthlyTransactions = (itemsPerPage: number) => {
  const { transactionsByMonth, loadMonths, refreshMonths } = useContext(AppContext);

  const [initialCount] = useState(() =>
    Math.max(countLoadedMonths(transactionsByMonth), itemsPerPage),
  );
  const [visibleCount, setVisibleCount] = useState(0);
  const [isLoading, setLoading] = useState(false);
  const isBusy = useRef(false);

  const showMonths = useCallback(
    async (count: number, fetchMonths: (dates: Moment[]) => Promise<void>) => {
      if (isBusy.current) {
        return;
      }

      isBusy.current = true;
      setLoading(true);

      try {
        await fetchMonths(getLastMonths(count));
        setVisibleCount(count);
      } catch (error) {
        Toast.show({ type: 'error', text1: 'Não foi possível obter as transações!' });
      }

      isBusy.current = false;
      setLoading(false);
    },
    [],
  );

  useEffect(() => {
    showMonths(initialCount, loadMonths);
  }, [initialCount, loadMonths, showMonths]);

  const loadMore = useCallback(
    () => showMonths(visibleCount + itemsPerPage, loadMonths),
    [itemsPerPage, loadMonths, showMonths, visibleCount],
  );

  const refresh = useCallback(
    () => showMonths(visibleCount || initialCount, refreshMonths),
    [initialCount, refreshMonths, showMonths, visibleCount],
  );

  const months = useMemo<MonthTransactions[]>(
    () =>
      getLastMonths(visibleCount).map((date) => ({
        date,
        transactions: transactionsByMonth[getMonthKey(date)] ?? [],
      })),
    [transactionsByMonth, visibleCount],
  );

  return { months, isLoading, loadMore, refresh };
};

export default useMonthlyTransactions;
