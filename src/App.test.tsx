import { ThemeProvider } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import theme from './app/MaterialTheme';
import { HomeNavbar } from './app/components/headers/HomeNavbar';
import { store } from './app/store';
import App from './App';

test.each([
  ['/', 'Popular Flowers'],
  ['/products', 'ProductsPage'],
  ['/orders', 'OrdersPage'],
  ['/member-page', 'UserPage'],
  ['/help', 'HelpPage'],
  ['/unknown', 'Popular Flowers'],
])('renders the %s route as %s', (path, page) => {
  render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </ThemeProvider>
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
