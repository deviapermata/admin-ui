import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signUp";
import ErrorPage from "./pages/error";
import DashboardPage from "./pages/dashboard";
import BalancePage from "./pages/balance";
import PageDashboard from "./latihan/pages/PageDashboard";

const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <SignInPage />,
  },
  {
    path: "/register",
    element: <SignUpPage />,
  },
  {
    path: "/balance",
    element: <BalancePage />,
  },
  {
    path: "/latihan",
    element: <PageDashboard />,
  },
]);

const App = () => {
  return <RouterProvider router={myRouter} />;
};

export default App;