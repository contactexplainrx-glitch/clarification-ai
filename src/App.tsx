/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import { MobileLayout } from './components/layout/MobileLayout';
import { HomeScreen } from './screens/HomeScreen';
import { InsightsScreen } from './screens/InsightsScreen';
import { DataScreen } from './screens/DataScreen';
import { TestsScreen } from './screens/TestsScreen';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <MobileLayout>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/insights" element={<InsightsScreen />} />
            <Route path="/data" element={<DataScreen />} />
            <Route path="/tests" element={<TestsScreen />} />
          </Routes>
        </MobileLayout>
      </BrowserRouter>
    </AppProvider>
  );
}
