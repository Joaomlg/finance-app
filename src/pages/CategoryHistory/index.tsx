import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useContext, useMemo } from 'react';
import { ListRenderItemInfo, RefreshControl } from 'react-native';
import { useTheme } from 'styled-components/native';
import Icon from '../../components/Icon';
import Money from '../../components/Money';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import HideValuesAction from '../../components/ScreenHeader/CommonActions/HideValuesAction';
import Text from '../../components/Text';
import AppContext from '../../contexts/AppContext';
import useMonthlyTransactions from '../../hooks/useMonthlyTransactions';
import { StackRouteParamList } from '../../routes/stack.routes';
import { getCategoryById, getDefaultCategoryByType } from '../../utils/category';
import { checkCurrentYear, getCurrentYear } from '../../utils/date';
import { getTransactionCategoryId } from '../../utils/transaction';
import AnnualBalanceItem from './AnnualBalanceItem';
import {
  HorizontalBarContainer,
  ItemContainer,
  ItemHeader,
  MonthTrendContainer,
  SectionDivider,
  StyledButton,
  StyledDivider,
  StyledHorizontalBar,
  StyledSectionList,
  TouchableIconContainer,
} from './styles';
import { CategoryAnnualBalance, MonthData } from './types';

const ITEMS_PER_PAGE = 6;

const CURRENT_YEAR = getCurrentYear();

const History: React.FC<NativeStackScreenProps<StackRouteParamList, 'categoryHistory'>> = ({
  route,
  navigation,
}) => {
  const { categoryId, type } = route.params;

  const { months, isLoading, loadMore, refresh } = useMonthlyTransactions(ITEMS_PER_PAGE);

  const { setDate } = useContext(AppContext);

  const theme = useTheme();

  const category = useMemo(
    () => getCategoryById(categoryId) ?? getDefaultCategoryByType(type ?? 'EXPENSE'),
    [categoryId, type],
  );

  const monthData = useMemo<MonthData[]>(
    () =>
      months.map(({ date, transactions }) => {
        const amount = transactions
          .filter(
            (transaction) =>
              !transaction.ignore &&
              getTransactionCategoryId(transaction) === categoryId &&
              (!type || transaction.type === type),
          )
          .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

        return { date, amount };
      }),
    [months, categoryId, type],
  );

  const maxAmount = useMemo(() => {
    return monthData.reduce((currentMax, item) => Math.max(currentMax, item.amount), 0);
  }, [monthData]);

  const annualBalances = useMemo(() => {
    return monthData.reduce((summary, item) => {
      const year = item.date.year();
      const dataIndex = CURRENT_YEAR - year;

      if (summary.length <= dataIndex) {
        summary.push({
          year,
          amount: 0,
          data: [],
          complete: false,
        });

        if (dataIndex > 0) {
          summary[dataIndex - 1].complete = true;
        }
      }

      summary[dataIndex].amount += item.amount;
      summary[dataIndex].data.push(item);

      return summary;
    }, [] as CategoryAnnualBalance[]);
  }, [monthData]);

  const handleItemPress = useCallback(
    (item: MonthData) => {
      navigation.navigate('transactions', { categoryId, type });
      setDate(item.date);
    },
    [categoryId, type, navigation, setDate],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<MonthData>) => {
      const dateText = checkCurrentYear(item.date)
        ? item.date.format('MMMM')
        : item.date.format('MMMM YYYY');

      const barGrow = maxAmount === 0 ? 1 : Math.max(item.amount / maxAmount, 0.005);

      return (
        <ItemContainer>
          <ItemHeader>
            <MonthTrendContainer>
              <Text typography="headingRegular" transform="capitalize">
                {dateText}
              </Text>
            </MonthTrendContainer>
            <TouchableIconContainer onPress={() => handleItemPress(item)}>
              <Icon name="navigate-next" size={28} />
            </TouchableIconContainer>
          </ItemHeader>
          <HorizontalBarContainer>
            <StyledHorizontalBar color={category.color} grow={barGrow} />
            <Money value={item.amount} typography="defaultBold" />
          </HorizontalBarContainer>
        </ItemContainer>
      );
    },
    [maxAmount, category.color, handleItemPress],
  );

  const renderItemSeparator = useCallback(() => <StyledDivider />, []);

  const renderSectionFooter = useCallback(
    (section: CategoryAnnualBalance) => {
      return section.complete ? renderItemSeparator() : null;
    },
    [renderItemSeparator],
  );

  const renderFooter = useCallback(
    () =>
      monthData.length > 0 ? (
        <StyledButton onPress={loadMore} isLoading={isLoading}>
          <Text typography="title" color="textWhite">
            Ver mais
          </Text>
        </StyledButton>
      ) : null,
    [loadMore, isLoading, monthData],
  );

  return (
    <ScreenContainer>
      <ScreenHeader title={`Histórico de "${category.name}"`} actions={[HideValuesAction()]} />
      <StyledSectionList
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refresh}
            colors={[theme.colors.primary]}
          />
        }
        sections={annualBalances}
        keyExtractor={(item) => item.date.toISOString()}
        renderItem={renderItem}
        ItemSeparatorComponent={renderItemSeparator}
        renderSectionHeader={({ section }) => (
          <AnnualBalanceItem data={section} category={category} />
        )}
        SectionSeparatorComponent={() => <SectionDivider />}
        renderSectionFooter={({ section }) => renderSectionFooter(section)}
        ListFooterComponent={renderFooter}
        stickySectionHeadersEnabled={true}
      />
    </ScreenContainer>
  );
};

export default History;
