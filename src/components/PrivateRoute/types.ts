export type TPrivateRouteProps = {
  Component: () => JSX.Element;
};

export const onlyAdminRoutes = [
 'products',
 'sales',
 'dashboard',
 'users',
 'services',
 'proposal'
]