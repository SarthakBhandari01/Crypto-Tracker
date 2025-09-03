import { Route, Routes } from "react-router-dom";
import MainLayout from "../Pages/Layout.jsx";
import { lazy, Suspense } from "react";
import PageLoader from "../components/PageLoader/PageLoader.jsx";
import CustomErrorBoundary from "../components/CustomErrorBoundary/CustomErrorBoundary.jsx";

const Home = lazy(() => import("../Pages/Home"));
const CoinDetailsPage = lazy(() => import("../Pages/CoinDetailsPage"));

function Routing() {
  return (
    <CustomErrorBoundary>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<PageLoader />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="/details/:coinId"
            element={
              <Suspense fallback={<PageLoader />}>
                <CoinDetailsPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </CustomErrorBoundary>
  );
}

export default Routing;
