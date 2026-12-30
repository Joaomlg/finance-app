import moment from 'moment';
import React, { useCallback } from 'react';
import { ListRenderItemInfo, RefreshControl } from 'react-native';
import { useTheme } from 'styled-components/native';
import Money from '../Money';
import Text from '../Text';
import { Transaction } from '../../models';

import {
  ListHeaderContainer,
  ListSeparatorContainer,
  ListSeparatorDate,
  ListSeparatorDivider,
  StyledFlatList,
  StyledTransactionListItem,
} from './styles';

export interface TransactionListProps {
  transactions: Transaction[];
  reducedValue?: number;
  isLoading?: boolean;
  onRefresh?: () => void;
}

const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  reducedValue,
  isLoading,
  onRefresh,
}) => {
  const theme = useTheme();

  const renderHeaderComponent = useCallback(() => {
    return (
      <ListHeaderContainer>
        <Text typography="light" color="textLight">
          {transactions.length} transações
        </Text>
        {reducedValue !== undefined && <Money typography="heading" value={reducedValue} />}
      </ListHeaderContainer>
    );
  }, [transactions, reducedValue]);

  const renderListItemSeparator = useCallback(
    (transaction: Transaction, previous?: Transaction) => {
      const date = moment(transaction.date);

      return !previous || !date.isSame(previous.date, 'day') ? (
        <ListSeparatorContainer>
          <ListSeparatorDate>
            <Text typography="title" color="textLight">
              {date.format('DD')}
            </Text>
            <Text typography="light" color="textLight">
              {date.format('MMM')}
            </Text>
          </ListSeparatorDate>
          <ListSeparatorDivider />
          <Text typography="defaultBold" color="textLight">
            {date.format('ddd')}
          </Text>
        </ListSeparatorContainer>
      ) : (
        <></>
      );
    },
    [],
  );

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<Transaction>) => {
      return (
        <>
          {renderListItemSeparator(item, transactions[index - 1])}
          <StyledTransactionListItem key={index} item={item} />
        </>
      );
    },
    [renderListItemSeparator, transactions],
  );

  return (
    <StyledFlatList
      refreshControl={
        <RefreshControl
          refreshing={isLoading || false}
          onRefresh={onRefresh}
          colors={[theme.colors.primary]}
        />
      }
      data={transactions}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeaderComponent}
    />
  );
};

export default React.memo(TransactionList);
