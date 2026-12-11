import { render } from '@testing-library/react';
import { createMemoryRouter, type RouteObject } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes as appRoutes } from '../app/router';

/** Renders the application routes (or the given ones) at the given URL. */
export function renderWithRouter(url: string, routes: RouteObject[] = appRoutes) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  const result = render(<RouterProvider router={router} />);
  return { ...result, router };
}
