import { CategoryType } from '../../models';
import { EXPENSE_CATEGORY_ID, INCOME_CATEGORY_ID } from '../../utils/category';

type CategoryMapping = { description: string } & Partial<Record<CategoryType, string>>;

export const PLUGGY_CATEGORY_MAPPING: Record<string, CategoryMapping | undefined> = {
  '01000000': {
    description: 'Income',
    INCOME: INCOME_CATEGORY_ID.other,
  },
  '01010000': {
    description: 'Salary',
    INCOME: INCOME_CATEGORY_ID.salary,
  },
  '01020000': {
    description: 'Retirement',
    INCOME: INCOME_CATEGORY_ID.salary,
  },

  '02000000': {
    description: 'Loans and financing',
    EXPENSE: EXPENSE_CATEGORY_ID.payments,
  },
  '02030001': {
    description: 'Real estate financing',
    EXPENSE: EXPENSE_CATEGORY_ID.home,
  },
  '02030002': {
    description: 'Vehicle financing',
    EXPENSE: EXPENSE_CATEGORY_ID.transport,
  },
  '02030003': {
    description: 'Student loan',
    EXPENSE: EXPENSE_CATEGORY_ID.education,
  },

  '03000000': {
    description: 'Investments',
    EXPENSE: EXPENSE_CATEGORY_ID.investment,
    INCOME: INCOME_CATEGORY_ID.investment,
  },
  '03060000': {
    description: 'Proceeds interests and dividends',
    INCOME: INCOME_CATEGORY_ID.yield,
  },

  '04000000': {
    description: 'Same person transfer',
  },

  '05000000': {
    description: 'Transfers',
    EXPENSE: EXPENSE_CATEGORY_ID.payments,
  },
  '05100000': {
    description: 'Credit card payment',
    EXPENSE: EXPENSE_CATEGORY_ID.creditCard,
  },

  '06000000': {
    description: 'Legal obligations',
  },
  '06020000': {
    description: 'Alimony',
    EXPENSE: EXPENSE_CATEGORY_ID.payments,
  },

  '07000000': {
    description: 'Services',
    EXPENSE: EXPENSE_CATEGORY_ID.services,
    INCOME: INCOME_CATEGORY_ID.refund,
  },
  '07020000': {
    description: 'Education',
    EXPENSE: EXPENSE_CATEGORY_ID.education,
  },
  '07030000': {
    description: 'Wellness and fitness',
    EXPENSE: EXPENSE_CATEGORY_ID.health,
  },
  '07040000': {
    description: 'Tickets',
    EXPENSE: EXPENSE_CATEGORY_ID.leisure,
  },

  '08000000': {
    description: 'Shopping',
    EXPENSE: EXPENSE_CATEGORY_ID.shopping,
    INCOME: INCOME_CATEGORY_ID.refund,
  },
  '08020000': {
    description: 'Electronics',
    EXPENSE: EXPENSE_CATEGORY_ID.electronics,
  },
  '08030000': {
    description: 'Pet supplies and vet',
    EXPENSE: EXPENSE_CATEGORY_ID.pet,
  },
  '08040000': {
    description: 'Clothing',
    EXPENSE: EXPENSE_CATEGORY_ID.clothing,
  },

  '09000000': {
    description: 'Digital services',
    EXPENSE: EXPENSE_CATEGORY_ID.subscriptions,
    INCOME: INCOME_CATEGORY_ID.refund,
  },
  '09010000': {
    description: 'Gaming',
    EXPENSE: EXPENSE_CATEGORY_ID.leisure,
  },

  '10000000': {
    description: 'Groceries',
    EXPENSE: EXPENSE_CATEGORY_ID.groceries,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '11000000': {
    description: 'Food and drinks',
    EXPENSE: EXPENSE_CATEGORY_ID.restaurant,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '12000000': {
    description: 'Travel',
    EXPENSE: EXPENSE_CATEGORY_ID.travel,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '13000000': {
    description: 'Donations',
    EXPENSE: EXPENSE_CATEGORY_ID.other,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '14000000': {
    description: 'Gambling',
    EXPENSE: EXPENSE_CATEGORY_ID.leisure,
    INCOME: INCOME_CATEGORY_ID.prize,
  },

  '15000000': {
    description: 'Taxes',
    EXPENSE: EXPENSE_CATEGORY_ID.tax,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '16000000': {
    description: 'Bank fees',
    EXPENSE: EXPENSE_CATEGORY_ID.services,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '17000000': {
    description: 'Housing',
    EXPENSE: EXPENSE_CATEGORY_ID.home,
    INCOME: INCOME_CATEGORY_ID.refund,
  },
  '17040000': {
    description: 'Urban land and building tax',
    EXPENSE: EXPENSE_CATEGORY_ID.tax,
  },

  '18000000': {
    description: 'Healthcare',
    EXPENSE: EXPENSE_CATEGORY_ID.health,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '19000000': {
    description: 'Transportation',
    EXPENSE: EXPENSE_CATEGORY_ID.transport,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '20000000': {
    description: 'Insurance',
    EXPENSE: EXPENSE_CATEGORY_ID.services,
    INCOME: INCOME_CATEGORY_ID.refund,
  },
  '200200000': {
    description: 'Home insurance',
    EXPENSE: EXPENSE_CATEGORY_ID.home,
  },
  '200300000': {
    description: 'Health insurance',
    EXPENSE: EXPENSE_CATEGORY_ID.health,
  },
  '200400000': {
    description: 'Vehicle insurance',
    EXPENSE: EXPENSE_CATEGORY_ID.transport,
  },

  '21000000': {
    description: 'Leisure',
    EXPENSE: EXPENSE_CATEGORY_ID.leisure,
    INCOME: INCOME_CATEGORY_ID.refund,
  },

  '99999999': {
    description: 'Other',
  },
};

export const getCategoryIdFromPluggy = (
  pluggyCategoryId: string | null | undefined,
  type: CategoryType,
) => {
  if (!pluggyCategoryId) {
    return;
  }

  const groupId = pluggyCategoryId.slice(0, 4) + '0000';
  const parentId = pluggyCategoryId.slice(0, 2) + '000000';

  return [pluggyCategoryId, groupId, parentId]
    .map((id) => PLUGGY_CATEGORY_MAPPING[id]?.[type])
    .find(Boolean);
};
