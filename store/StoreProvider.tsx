"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { hydrateAuth } from "./slices/authSlice";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const stored = localStorage.getItem("nexadmin_user");
    if (stored) {
      try {
        const user = JSON.parse(stored);
        store.dispatch(hydrateAuth(user));
      } catch (e) {
        // Handle error
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
