import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { HomeNavbar } from './app/components/headers/HomeNavbar';
import { store } from './app/store';
import App from './App';

test.each([
  ['/', 'HomePage'],
  ['/products', 'ProductsPage'],
  ['/orders', 'OrdersPage'],
  ['/member-page', 'UserPage'],
  ['/help', 'HelpPage'],
  ['/unknown', 'HomePage'],
])('renders the %s route as %s', (path, page) => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  expect(screen.getByText(page)).toBeInTheDocument();
});

test('marks only the current navigation link as active', () => {
  render(
    <MemoryRouter initialEntries={['/products']}>
      <HomeNavbar />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', { name: 'Products' })).toHaveClass('active');
  expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active');
});
