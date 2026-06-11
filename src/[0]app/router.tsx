import { HomePage } from "pages/HomePage";

import { createBrowserRouter } from "react-router-dom";
import { ROUTER_PATHS } from "shared/config/routes";
import { Provider } from "./provider";
import { AppLayout } from "./AppLayout/AppLayout";
import { AppProvider } from "./AppProvider";

export const router = createBrowserRouter([
  {
    element: (
      <AppProvider>
        <Provider>
          <AppLayout />
        </Provider>
      </AppProvider>
    ),
    children: [
      {
        element: <HomePage />,
        path: ROUTER_PATHS.HOME,
      },
    ],
  },
]);
