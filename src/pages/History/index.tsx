import React, { useCallback, useContext, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { useTheme } from 'styled-components/native';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import HideValuesAction from '../../components/ScreenHeader/CommonActions/HideValuesAction';
import Text from '../../components/Text';
import AppContext, { MonthlyBalance } from '../../contexts/AppContext';
import useMonthlyTransactions from '../../hooks/useMonthlyTransactions';
import { getCurrentYear } from '../../utils/date';
import AnnualBalanceItem from './AnnualBalanceItem';
import MonthlyBalanceItem from './MonthlyBalanceItem';
import { SectionDivider, StyledButton, StyledDivider, StyledSectionList } from './styles';
import { AnnualBalance } from './types';

const ITEMS_PER_PAGE = 4;

const CURRENT_YEAR = getCurrentYear();

const History: React.FC = () => {
  const [isLoadingMore, setLoadingMore] = useState(false);

  const { wallets } = useContext(AppContext);
  const { months, isLoading, loadMore, refresh } = useMonthlyTransactions(ITEMS_PER_PAGE);

  const monthlyBalances = useMemo<MonthlyBalance[]>(() => {
    if (wallets.length === 0) {
      return [];
    }

    return months.map(({ date, transactions }) => {
      const incomes = transactions
        .filter((transaction) => transaction.type === 'INCOME' && !transaction.ignore)
        .reduce((total, transaction) => total + transaction.amount, 0);

      const expenses = transactions
        .filter((transaction) => transaction.type === 'EXPENSE' && !transaction.ignore)
        .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

      return { date, incomes, expenses };
    });
  }, [months, wallets.length]);

  const theme = useTheme();

  const maxAmount = useMemo(() => {
    return monthlyBalances.reduce(
      (currentMax, item) => Math.max(currentMax, item.incomes, item.expenses),
      0,
    );
  }, [monthlyBalances]);

  const annualBalances = useMemo(() => {
    return monthlyBalances.reduce((summary, item) => {
      const year = item.date.year();
      const dataIndex = CURRENT_YEAR - year;

      if (summary.length <= dataIndex) {
        summary.push({
          year,
          incomes: 0,
          expenses: 0,
          data: [],
          complete: false,
        });

        if (dataIndex > 0) {
          summary[dataIndex - 1].complete = true;
        }
      }

      summary[dataIndex].incomes += item.incomes;
      summary[dataIndex].expenses += item.expenses;
      summary[dataIndex].data.push(item);

      return summary;
    }, [] as AnnualBalance[]);
  }, [monthlyBalances]);

  const renderItemSeparator = useCallback(() => <StyledDivider />, []);

  const handleLoadMore = useCallback(async () => {
    setLoadingMore(true);
    await loadMore();
    setLoadingMore(false);
  }, [loadMore]);

  const renderSectionFooter = useCallback(
    (section: AnnualBalance) => {
      return section.complete ? renderItemSeparator() : null;
    },
    [renderItemSeparator],
  );

  const renderFooter = useCallback(
    () =>
      monthlyBalances.length > 0 ? (
        <StyledButton onPress={handleLoadMore} isLoading={isLoading}>
          <Text typography="title" color="textWhite">
            Ver mais
          </Text>
        </StyledButton>
      ) : null,
    [handleLoadMore, isLoading, monthlyBalances],
  );

  return (
    <ScreenContainer>
      <ScreenHeader title="Histórico" actions={[HideValuesAction()]} />
      <StyledSectionList
        refreshControl={
          <RefreshControl
            refreshing={isLoading && !isLoadingMore}
            onRefresh={refresh}
            colors={[theme.colors.primary]}
          />
        }
        sections={annualBalances}
        keyExtractor={(item) => item.date.toISOString()}
        renderItem={({ item }) => <MonthlyBalanceItem data={item} maxAmount={maxAmount} />}
        ItemSeparatorComponent={renderItemSeparator}
        renderSectionHeader={({ section }) => <AnnualBalanceItem data={section} />}
        SectionSeparatorComponent={() => <SectionDivider />}
        renderSectionFooter={({ section }) => renderSectionFooter(section)}
        ListFooterComponent={renderFooter}
        stickySectionHeadersEnabled={true}
      />
    </ScreenContainer>
  );
};

export default History;
