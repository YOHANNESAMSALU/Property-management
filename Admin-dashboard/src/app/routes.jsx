import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Units from './pages/Units';
import Tenants from './pages/Tenants';
import TenantDetails from './pages/TenantDetails';
import Payments from './pages/Payments';
import RentTracking from './pages/RentTracking';
import Maintenance from './pages/Maintenance';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'properties', Component: Properties },
      { path: 'properties/:id', Component: PropertyDetails },
      { path: 'units', Component: Units },
      { path: 'tenants', Component: Tenants },
      { path: 'tenants/:id', Component: TenantDetails },
      { path: 'payments', Component: Payments },
      { path: 'rent-tracking', Component: RentTracking },
      { path: 'maintenance', Component: Maintenance },
      { path: '*', Component: NotFound },
    ],
  },
]);