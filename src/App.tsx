/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AppProvider } from "./context/AppContext";
import { LandingPage } from "./components/LandingPage";
import { AdminPanel } from "./components/AdminPanel";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<"home" | "admin">("home");

  return (
    <AppProvider>
      {currentRoute === "home" ? (
        <LandingPage onNavigateToAdmin={() => setCurrentRoute("admin")} />
      ) : (
        <AdminPanel onNavigateToHome={() => setCurrentRoute("home")} />
      )}
    </AppProvider>
  );
}

