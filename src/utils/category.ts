import { Category, CategoryType } from '../models';
import light from '../theme/light';

const PRESET_CATEGORY_ID_PREFIX = 'finance-app-category-';

export const UNCATEGORIZED_ID = 'UNCATEGORIZED';

export const EXPENSE_CATEGORY_ID = {
  creditCard: PRESET_CATEGORY_ID_PREFIX + 'expense-1',
  home: PRESET_CATEGORY_ID_PREFIX + 'expense-2',
  shopping: PRESET_CATEGORY_ID_PREFIX + 'expense-3',
  education: PRESET_CATEGORY_ID_PREFIX + 'expense-4',
  electronics: PRESET_CATEGORY_ID_PREFIX + 'expense-5',
  leisure: PRESET_CATEGORY_ID_PREFIX + 'expense-6',
  other: PRESET_CATEGORY_ID_PREFIX + 'expense-7',
  pet: PRESET_CATEGORY_ID_PREFIX + 'expense-8',
  gift: PRESET_CATEGORY_ID_PREFIX + 'expense-9',
  restaurant: PRESET_CATEGORY_ID_PREFIX + 'expense-10',
  health: PRESET_CATEGORY_ID_PREFIX + 'expense-11',
  services: PRESET_CATEGORY_ID_PREFIX + 'expense-12',
  groceries: PRESET_CATEGORY_ID_PREFIX + 'expense-13',
  transport: PRESET_CATEGORY_ID_PREFIX + 'expense-14',
  clothing: PRESET_CATEGORY_ID_PREFIX + 'expense-16',
  travel: PRESET_CATEGORY_ID_PREFIX + 'expense-17',
  payments: PRESET_CATEGORY_ID_PREFIX + 'expense-18',
  maintenance: PRESET_CATEGORY_ID_PREFIX + 'expense-19',
  investment: PRESET_CATEGORY_ID_PREFIX + 'expense-20',
  tax: PRESET_CATEGORY_ID_PREFIX + 'expense-21',
  work: PRESET_CATEGORY_ID_PREFIX + 'expense-22',
  subscriptions: PRESET_CATEGORY_ID_PREFIX + 'expense-23',
  construction: PRESET_CATEGORY_ID_PREFIX + 'expense-24',
};

export const INCOME_CATEGORY_ID = {
  salary: PRESET_CATEGORY_ID_PREFIX + 'income-1',
  investment: PRESET_CATEGORY_ID_PREFIX + 'income-2',
  gift: PRESET_CATEGORY_ID_PREFIX + 'income-3',
  prize: PRESET_CATEGORY_ID_PREFIX + 'income-4',
  yield: PRESET_CATEGORY_ID_PREFIX + 'income-5',
  refund: PRESET_CATEGORY_ID_PREFIX + 'income-6',
  other: PRESET_CATEGORY_ID_PREFIX + 'income-7',
};

export const getCategoryById = (id?: string) => {
  if (!id || !id.startsWith(PRESET_CATEGORY_ID_PREFIX)) {
    return;
  }

  if (id.includes('expense')) {
    return expensePresetCategories.find((item) => item.id === id);
  }

  if (id.includes('income')) {
    return incomePresetCategories.find((item) => item.id === id);
  }
};

export const getDefaultCategoryByType = (type: CategoryType) => {
  return {
    id: UNCATEGORIZED_ID,
    name: 'Sem categoria',
    icon: type === 'EXPENSE' ? 'shopping-cart' : 'attach-money',
    color: type === 'EXPENSE' ? light.colors.expense : light.colors.income,
    type: type,
  } as Category;
};

export const getPresetCategoriesByType = (type: CategoryType) => {
  switch (type) {
    case 'INCOME':
      return incomePresetCategories;
    case 'EXPENSE':
      return expensePresetCategories;
  }
};

export const expensePresetCategories: Category[] = [
  {
    id: EXPENSE_CATEGORY_ID.creditCard,
    name: 'Cartão de crédito',
    icon: 'credit-card',
    color: '#1f77b4',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.home,
    name: 'Casa',
    icon: 'home',
    color: '#aec7e8',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.shopping,
    name: 'Compras',
    icon: 'shopping-bag',
    color: '#ffbb78',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.education,
    name: 'Educação',
    icon: 'menu-book',
    color: '#9edae5',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.electronics,
    name: 'Eletrônicos',
    icon: 'monitor',
    color: '#2ca02c',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.leisure,
    name: 'Lazer',
    icon: 'beach-access',
    color: '#98df8a',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.other,
    name: 'Outros',
    icon: 'more-horiz',
    color: '#7f7f7f',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.pet,
    name: 'Pet',
    icon: 'pets',
    color: '#ff9896',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.gift,
    name: 'Presente',
    icon: 'card-giftcard',
    color: '#9467bd',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.restaurant,
    name: 'Restaurante',
    icon: 'restaurant',
    color: '#d62728',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.health,
    name: 'Saúde',
    icon: 'medical-services',
    color: '#8c564b',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.services,
    name: 'Serviços',
    icon: 'assignment',
    color: '#c49c94',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.groceries,
    name: 'Supermercado',
    icon: 'shopping-cart',
    color: '#e377c2',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.transport,
    name: 'Transporte',
    icon: 'directions-car',
    color: '#f7b6d2',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.clothing,
    name: 'Vestuário',
    icon: 'checkroom',
    color: '#c5b0d5',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.travel,
    name: 'Viagem',
    icon: 'airplanemode-active',
    color: '#c7c7c7',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.payments,
    name: 'Pagamentos',
    icon: 'payments',
    color: '#bcbd22',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.maintenance,
    name: 'Manutenção',
    icon: 'handyman',
    color: '#ff7f0e',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.investment,
    name: 'Investimento',
    icon: 'trending-up',
    color: '#7f7f7f',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.tax,
    name: 'Imposto',
    icon: 'request-quote',
    color: '#8c564b',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.work,
    name: 'Trabalho',
    icon: 'business-center',
    color: '#17becf',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.subscriptions,
    name: 'Assinaturas',
    icon: 'subscriptions',
    color: '#1f77b4',
    type: 'EXPENSE',
  },
  {
    id: EXPENSE_CATEGORY_ID.construction,
    name: 'Obra',
    icon: 'construction',
    color: '#e66f0c',
    type: 'EXPENSE',
  },
];

export const incomePresetCategories: Category[] = [
  {
    id: INCOME_CATEGORY_ID.salary,
    name: 'Salário',
    icon: 'payments',
    color: '#2ca02c',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.investment,
    name: 'Investimento',
    icon: 'trending-up',
    color: '#17becf',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.gift,
    name: 'Presente',
    icon: 'card-giftcard',
    color: '#ffbb78',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.prize,
    name: 'Prêmio',
    icon: 'military-tech',
    color: '#ff7f0e',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.yield,
    name: 'Rendimento',
    icon: 'account-balance',
    color: '#98df8a',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.refund,
    name: 'Reembolso',
    icon: 'assignment',
    color: '#aec7e8',
    type: 'INCOME',
  },
  {
    id: INCOME_CATEGORY_ID.other,
    name: 'Outros',
    icon: 'more-horiz',
    color: '#7f7f7f',
    type: 'INCOME',
  },
];
