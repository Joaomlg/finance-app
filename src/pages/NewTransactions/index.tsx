import moment from 'moment';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import HideValuesAction from '../../components/ScreenHeader/CommonActions/HideValuesAction';
import TransactionList from '../../components/TransactionList';
import AppContext from '../../contexts/AppContext';
import { getMonthKey } from '../../utils/date';

const NewTransactions: React.FC = () => {
  const [isLoading, setLoading] = useState(false);

  const { newTransactions, loadMonths, refreshMonths } = useContext(AppContext);

  const monthKeys = [
    ...new Set(newTransactions.map(({ date }) => getMonthKey(moment(date)))),
  ].join();

  const fetchMonths = useCallback(
    async (fetch: typeof loadMonths) => {
      if (!monthKeys) {
        return;
      }

      setLoading(true);

      try {
        await fetch(monthKeys.split(',').map((key) => moment(key, 'YYYY-MM')));
      } catch (error) {
        Toast.show({ type: 'error', text1: 'Não foi possível obter as transações!' });
      }

      setLoading(false);
    },
    [monthKeys],
  );

  useEffect(() => {
    fetchMonths(loadMonths);
  }, [fetchMonths, loadMonths]);

  const handleRefresh = useCallback(() => fetchMonths(refreshMonths), [fetchMonths, refreshMonths]);

  return (
    <ScreenContainer>
      <ScreenHeader title="Novas transações" actions={[HideValuesAction()]} />
      <TransactionList
        transactions={newTransactions}
        isLoading={isLoading}
        onRefresh={handleRefresh}
      />
    </ScreenContainer>
  );
};

export default NewTransactions;
