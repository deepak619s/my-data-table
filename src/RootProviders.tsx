"use client";

import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store";
import ThemeToggleProvider from "./components/ThemeToggle";

export default function RootProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeToggleProvider>{children}</ThemeToggleProvider>
      </PersistGate>
    </Provider>
  );
}
