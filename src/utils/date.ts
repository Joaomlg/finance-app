import moment, { Moment } from 'moment';
import { range } from './array';

moment.locale('pt-BR');

export const NOW = moment();

export const CURRENT_MONTH = moment(NOW).startOf('month');

export const getMonthStartDay = (date: Moment) => date.startOf('month');

export const getMonthEndDay = (date: Moment) => date.endOf('month');

export const getMonthKey = (date: Moment) => date.format('YYYY-MM');

export const getLastMonths = (count: number) =>
  range(count).map((i) => CURRENT_MONTH.clone().subtract(i, 'months'));

export const getCurrentYear = () => NOW.year();

export const checkCurrentMonth = (date: Moment) => date.isSame(NOW, 'month');

export const checkCurrentYear = (date: Moment) => date.isSame(NOW, 'year');

export const formatMonthYearDate = (date: Moment) =>
  checkCurrentYear(date) ? date.format('MMMM') : date.format('MMMM YYYY');

export const formatDateHourFull = (date: Moment) => date.format('DD/MM/YYYY HH:mm:ss');

export const formatDate = (date: Moment) => date.format('DD [de] MMMM [de] YYYY');

export const formatHour = (date: Moment) => date.format('HH:mm');
