import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { navigationRef } from './navigationRef';
import StackRoutes from './stack.routes';

const Routes: React.FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <StackRoutes />
    </NavigationContainer>
  );
};

export default Routes;
