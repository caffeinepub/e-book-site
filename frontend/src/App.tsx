import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import BookDetailPage from './pages/BookDetailPage';
import SeedBooksButton from './components/SeedBooksButton';

// ── Root Route (with Layout) ─────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <SeedBooksButton />
      <Outlet />
    </Layout>
  ),
});

// ── Child Routes ─────────────────────────────────────────────────────────────
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

// No validateSearch — keeps search params untyped so <Link to="/browse"> needs no search prop
const browseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse',
  component: BrowsePage,
});

const bookDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/book/$id',
  component: BookDetailPage,
});

// ── Router ───────────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([homeRoute, browseRoute, bookDetailRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
