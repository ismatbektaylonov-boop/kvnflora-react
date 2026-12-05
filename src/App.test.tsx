import { ThemeProvider } from '@mui/material/styles';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import theme from './app/MaterialTheme';
import { store } from './app/store';
import App from './App';

function renderApp(path: string) {
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    </Provider>
  );
}

test.each([
  ['/', 'Find Your Perfect Bloom'],
  ['/products', 'ProductsPage'],
  ['/orders', 'OrdersPage'],
  ['/member-page', 'UserPage'],
  ['/help', 'HelpPage'],
  ['/unknown', 'Find Your Perfect Bloom'],
])('renders the %s route as %s', (path, page) => {
  renderApp(path);

  expect(screen.getByText(page)).toBeInTheDocument();
});

test('opens navigation from the header and marks the current route in the drawer', async () => {
  const user = userEvent.setup();
  renderApp('/');

  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));

  expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  expect(navigation.getByRole('link', { name: 'Shop' })).not.toHaveAttribute('aria-current');
});

test('searches flower edits and shows a saved edit in favorites', async () => {
  const user = userEvent.setup();
  renderApp('/');

  await user.click(screen.getByRole('button', { name: 'Search' }));
  await user.type(screen.getByRole('searchbox'), 'tulip');
  const search = within(screen.getByRole('dialog', { name: 'Search Flower Edits' }));
  expect(search.getByRole('link', { name: 'Seasonal Blooms' })).toHaveAttribute('href', '#seasonal-blooms');
  expect(search.queryByRole('link', { name: 'Peace Lily' })).not.toBeInTheDocument();
  await user.keyboard('{Escape}');

  const save = await screen.findByRole('button', { name: 'Save Peace Lily' });
  await user.click(save);
  expect(save).toHaveAttribute('aria-pressed', 'true');
  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const drawer = within(screen.getByRole('dialog', { name: 'Site navigation' }));
  await user.click(drawer.getByRole('button', { name: 'Favorites' }));
  const favorites = within(await screen.findByRole('dialog', { name: 'Saved Flower Edits' }));
  expect(favorites.getByRole('link', { name: 'Peace Lily' })).toHaveAttribute('href', '#peace-lily');
});
