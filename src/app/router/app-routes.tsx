import { RouterProvider } from "react-router-dom";

import { router } from "./index";

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
