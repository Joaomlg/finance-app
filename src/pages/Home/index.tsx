import { useFocusEffect, useNavigation } from '@react-navigation/native';
import moment, { Moment } from 'moment';
import React, { useCallback, useContext, useRef, useState } from 'react';
import { BackHandler, LayoutAnimation } from 'react-native';
import Divider from '../../components/Divider';
import MonthYearPicker from '../../components/MonthYearPicker';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenContent from '../../components/ScreenContent';
import HideValuesAction from '../../components/ScreenHeader/CommonActions/HideValuesAction';
import AppContext from '../../contexts/AppContext';
import { NOW, checkCurrentMonth, formatMonthYearDate, getMonthKey } from '../../utils/date';
import { capitalize } from '../../utils/text';
import BalanceSection from './components/BalanceSection';
import CategorySection from './components/CategorySection';
import SummarySection from './components/SummarySection/indes';
import TransactionsSection from './components/TransactionsSection';
import { StyledHeader, TopContainer } from './styles';

const MINIMUM_DATE = moment(new Date(0));

const Home: React.FC = () => {
  const [monthYearPickerOpened, setMonthYearPickerOpened] = useState(false);
  const [isLoadingMonth, setIsLoadingMonth] = useState(false);

  const navigation = useNavigation();

  const requestedDate = useRef<Moment>();

  const {
    fetchingWallets,
    fetchingTransactions,
    date,
    setDate,
    fetchWallets,
    fetchTransactions,
    transactionsByMonth,
    loadMonths,
  } = useContext(AppContext);

  const isCurrentMonth = checkCurrentMonth(date);

  const animatedChangeDate = useCallback(
    async (value: Moment) => {
      requestedDate.current = value;
      setIsLoadingMonth(!transactionsByMonth[getMonthKey(value)]);

      await loadMonths([value]).catch(() => undefined);

      if (requestedDate.current !== value) {
        return;
      }

      setIsLoadingMonth(false);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setDate(value);
    },
    [loadMonths, setDate, transactionsByMonth],
  );

  const setCurrentMonth = useCallback(() => animatedChangeDate(NOW), [animatedChangeDate]);

  const handleMonthYearPickerChange = (value: Moment) => {
    animatedChangeDate(value);
    setMonthYearPickerOpened(false);
  };

  const handleRefreshPage = async () => {
    await Promise.all([fetchWallets(), fetchTransactions()]);
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (!isCurrentMonth) {
          setCurrentMonth();
          return true;
        }
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [isCurrentMonth, setCurrentMonth]),
  );

  return (
    <>
      <ScreenContainer
        refreshing={fetchingWallets || fetchingTransactions || isLoadingMonth}
        onRefresh={handleRefreshPage}
      >
        <TopContainer>
          <StyledHeader
            title={capitalize(formatMonthYearDate(date))}
            titleIcon="expand-more"
            onTitlePress={() => setMonthYearPickerOpened(true)}
            actions={[
              {
                icon: 'undo',
                onPress: setCurrentMonth,
                hidden: isCurrentMonth,
              },
              HideValuesAction(),
              {
                icon: 'settings',
                onPress: () => navigation.navigate('settings'),
              },
            ]}
            hideGoBackIcon={true}
          />
          {isCurrentMonth && <BalanceSection />}
        </TopContainer>
        <ScreenContent>
          <SummarySection />
          <Divider />
          <CategorySection />
          <Divider />
          <TransactionsSection />
        </ScreenContent>
      </ScreenContainer>
      <MonthYearPicker
        isOpen={monthYearPickerOpened}
        selectedDate={date}
        minimumDate={MINIMUM_DATE}
        onChange={(value) => handleMonthYearPickerChange(value)}
        onClose={() => setMonthYearPickerOpened(false)}
      />
    </>
  );
};

export default Home;
