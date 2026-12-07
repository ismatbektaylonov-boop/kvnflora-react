import { ThemeProvider } from '@mui/material/styles';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';
import theme from './app/MaterialTheme';
import { memberService } from './app/services/MemberService';
import { orderService } from './app/services/OrderService';
import { productService } from './app/services/ProductService';
import { store } from './app/store';
import { MemberType } from './lib/enums/member.enum';
import { OrderStatus } from './lib/enums/order.enum';
import { ProductCollection, ProductStatus } from './lib/enums/product.enum';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(memberService, 'getMember').mockResolvedValue(null);
  vi.spyOn(memberService, 'getTopUsers').mockResolvedValue([]);
  vi.spyOn(memberService, 'getRestaurant').mockResolvedValue(null);
  vi.spyOn(productService, 'getProducts').mockResolvedValue([]);
});

afterEach(() => vi.restoreAllMocks());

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
  ['/products', 'Shop Flowers'],
  ['/orders', 'My Orders'],
  ['/member-page', 'My Account'],
  ['/help', 'Help'],
  ['/unknown', 'Find Your Perfect Bloom'],
])('renders the %s route as %s', async (path, page) => {
  renderApp(path);

  expect(await screen.findByRole('heading', { name: page })).toBeInTheDocument();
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

test.each([
  ['Bouquets', 'bouquets', ProductCollection.DISH],
  ['Plants', 'plants', ProductCollection.DESERT],
])('opens the filtered catalog from the %s card', async (name, slug, productCollection) => {
  const user = userEvent.setup();
  renderApp('/');

  const categories = screen.getByRole('region', { name: 'Categories' });
  await user.click(within(categories).getByRole('link', { name: `Shop ${name}` }));
  expect(await screen.findByRole('combobox', { name: 'Collection' })).toHaveValue(slug);
  await screen.findByText('No products are available in this collection right now.');
  expect(productService.getProducts).toHaveBeenLastCalledWith(
    expect.objectContaining({ page: 1, productCollection }),
    expect.any(AbortSignal),
  );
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

test('adds a catalog flower to the bag and sends only its ID and quantity at checkout', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    _id: '507f1f77bcf86cd799439011', productName: 'Garden Tulips', productPrice: 32,
    productLeftCount: 2, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.OTHER, createdAt: date, updatedAt: date,
  };
  const order = {
    _id: '507f1f77bcf86cd799439022', orderStatus: OrderStatus.PAUSE, orderTotal: 69,
    orderDelivery: 5, createdAt: date, updatedAt: date,
  };
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: '507f1f77bcf86cd799439033', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  });
  vi.mocked(productService.getProducts).mockResolvedValue([product]);
  vi.spyOn(productService, 'getProduct').mockResolvedValue(product);
  const checkout = vi.spyOn(orderService, 'createOrder').mockResolvedValue(order);
  vi.spyOn(orderService, 'getMyOrders').mockResolvedValue([order]);

  const user = userEvent.setup();
  renderApp('/products');
  await user.click(await screen.findByRole('link', { name: /Garden Tulips/ }));
  await user.click(await screen.findByRole('button', { name: 'Add to bag' }));
  await user.click(screen.getByRole('button', { name: 'Shopping bag' }));
  const bag = within(await screen.findByRole('dialog', { name: 'Shopping bag' }));
  await user.click(bag.getByRole('button', { name: 'Increase Garden Tulips quantity' }));
  expect(bag.getByRole('button', { name: 'Increase Garden Tulips quantity' })).toBeDisabled();
  await user.click(bag.getByRole('button', { name: 'Place order' }));
  expect(await screen.findByRole('heading', { name: 'Order 99439022' })).toBeInTheDocument();
  expect(checkout).toHaveBeenCalledWith([{ productId: product._id, itemQuantity: 2 }]);
  expect(JSON.parse(localStorage.getItem('kvnflora.basket') ?? 'null')).toEqual([]);
});

test('restores a legacy bag and clears it from the same shared basket', async () => {
  const item = { _id: '509f1f77bcf86cd799439011', name: 'Garden Roses', price: 30, quantity: 2, image: '' };
  localStorage.setItem('cartData', JSON.stringify([item]));
  const user = userEvent.setup();
  renderApp('/');

  await user.click(screen.getByRole('button', { name: 'Shopping bag' }));
  const bag = within(await screen.findByRole('dialog', { name: 'Shopping bag' }));
  expect(bag.getByText('Garden Roses')).toBeInTheDocument();
  expect(bag.getByText('$65.00')).toBeInTheDocument();
  await user.click(bag.getByRole('button', { name: 'Clear bag' }));
  expect(bag.getByText('Your bag is empty.')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('kvnflora.basket') ?? 'null')).toEqual([]);
});

test('uses the shared account dialog from the homepage header', async () => {
  const user = userEvent.setup();
  renderApp('/');

  await user.click(await screen.findByRole('button', { name: 'Account' }));
  const login = within(await screen.findByRole('dialog', { name: 'Sign In' }));
  await user.click(login.getByRole('button', { name: 'Create a KvnFlora account' }));
  const signup = within(await screen.findByRole('dialog', { name: 'Create an Account' }));
  expect(signup.getByLabelText('Phone')).toBeInTheDocument();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog', { name: 'Create an Account' })).not.toBeInTheDocument();
});
