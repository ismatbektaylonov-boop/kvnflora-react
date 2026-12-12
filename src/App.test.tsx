import { ThemeProvider } from '@mui/material/styles';
import { fireEvent, render, screen, within } from '@testing-library/react';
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
import { ProductCollection, ProductSize, ProductStatus } from './lib/enums/product.enum';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(memberService, 'getMember').mockResolvedValue(null);
  vi.spyOn(memberService, 'getTopUsers').mockResolvedValue([]);
  vi.spyOn(orderService, 'getMyOrders').mockResolvedValue([]);
  vi.spyOn(productService, 'getProducts').mockResolvedValue([]);
  vi.spyOn(productService, 'getSignatureProducts').mockResolvedValue([]);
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
  ['/', 'Bringing Nature Home'],
  ['/products', 'Shop Flowers'],
  ['/orders', 'My Orders'],
  ['/member-page', 'My Account'],
  ['/help', 'How can we help?'],
  ['/unknown', 'Bringing Nature Home'],
])('renders the %s route as %s', async (path, page) => {
  renderApp(path);

  expect(await screen.findByRole('heading', { name: page })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open navigation' })).toBeInTheDocument();
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
});

test('opens navigation from the header and marks the current route in the drawer', async () => {
  const user = userEvent.setup();
  renderApp('/');

  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));

  expect(navigation.getAllByRole('link').map(link => link.textContent)).toEqual([
    'Home', 'Shop', 'Account', 'Help',
  ]);
  expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  expect(navigation.getByRole('link', { name: 'Shop' })).not.toHaveAttribute('aria-current');
  await user.keyboard('{Escape}');
  expect(await screen.findByRole('button', { name: 'Open navigation' })).toHaveFocus();
});

test('shows Orders between Shop and Account after signing in', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const member = {
    _id: 'member', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  };
  vi.spyOn(memberService, 'login').mockResolvedValue(member);
  const user = userEvent.setup();
  renderApp('/');

  await user.click(screen.getByRole('button', { name: 'Account' }));
  const login = within(await screen.findByRole('dialog', { name: 'Sign In' }));
  await user.type(login.getByLabelText('Name'), member.memberNick);
  await user.type(login.getByLabelText('Password'), 'fixture-password');
  await user.click(login.getByRole('button', { name: 'Sign in' }));
  await screen.findByRole('link', { name: 'Account' });

  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  expect(navigation.getAllByRole('link').map(link => link.textContent)).toEqual([
    'Home', 'Shop', 'Orders', 'Account', 'Help',
  ]);
  await user.click(navigation.getByRole('link', { name: 'Orders' }));
  expect(await screen.findByRole('heading', { name: 'My Orders' })).toBeInTheDocument();
});

test('opens the matching help answer from a support card and keeps ordering guidance available', async () => {
  const user = userEvent.setup();
  renderApp('/help');

  const topics = within(screen.getByRole('navigation', { name: 'Help topics' }));
  const questions = within(screen.getByRole('region', { name: 'Frequently asked questions' }));
  const delivery = questions.getByRole('button', { name: 'How much does delivery cost?' });
  expect(delivery).toHaveAttribute('aria-expanded', 'false');

  await user.click(topics.getByRole('link', { name: 'Delivery' }));
  expect(delivery).toHaveAttribute('aria-expanded', 'true');
  expect(delivery).toHaveFocus();
  expect(questions.getByText(/Delivery costs \$5.00 and is free/)).toBeVisible();
  await user.keyboard('{Enter}');
  expect(delivery).toHaveAttribute('aria-expanded', 'false');

  await user.click(topics.getByRole('link', { name: 'Returns' }));
  expect(questions.getByRole('button', { name: 'What should I have ready for a return inquiry?' }))
    .toHaveAttribute('aria-expanded', 'true');
  const support = within(screen.getByRole('complementary', { name: 'Customer care' }));
  expect(support.getByRole('link', { name: 'example@gmail.com' })).toHaveAttribute('href', 'mailto:example@gmail.com');
  expect(support.getByRole('link', { name: 'My Orders' })).toHaveAttribute('href', '/orders');
  expect(support.getByRole('link', { name: 'My Account' })).toHaveAttribute('href', '/member-page');

  await user.click(questions.getByRole('button', { name: 'How do I place an order?' }));
  expect(questions.getByText('Final prices and availability are confirmed when you place your order.')).toBeVisible();
});

test('shows the four homepage occasions in order without shopping actions', async () => {
  renderApp('/');

  const events = within(await screen.findByRole('region', { name: 'Flowers for Every Moment' }));
  expect(events.getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)).toEqual([
    'Love & Romance', 'Birthday', 'Wedding', 'Thank You',
  ]);
  expect(events.getAllByRole('img')).toHaveLength(4);
  expect(events.queryByRole('link')).not.toBeInTheDocument();
  expect(events.queryByRole('button')).not.toBeInTheDocument();
});

test.each([
  ['Bouquet', 'Bouquets', ProductCollection.DISH],
  ['Flower Box', 'Flower Boxes', ProductCollection.SALAD],
  ['Potted Plant', 'Plants', ProductCollection.DESERT],
  ['Vase', 'Vases', ProductCollection.DRINK],
  ['Other', 'Other', ProductCollection.OTHER],
])('opens the filtered catalog from the %s category', async (name, filterLabel, productCollection) => {
  const user = userEvent.setup();
  renderApp('/');

  const categories = screen.getByRole('region', { name: 'Categories' });
  await user.click(within(categories).getByRole('link', { name }));
  const collections = within(await screen.findByRole('group', { name: 'Collection' }));
  expect(collections.getByRole('button', { name: filterLabel, pressed: true })).toBeInTheDocument();
  await screen.findByText('No products are available in this collection right now.');
  expect(productService.getProducts).toHaveBeenLastCalledWith(
    expect.objectContaining({ page: 1, productCollection }),
    expect.any(AbortSignal),
  );
});

test('sorts and filters the catalog across API pages before paginating', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    productName: 'Garden Roses', productPrice: 40, productLeftCount: 2, productImages: [],
    productStatus: ProductStatus.PROCESS, productCollection: ProductCollection.DISH,
    createdAt: date, updatedAt: date,
  };
  vi.mocked(productService.getProducts).mockImplementation(async ({ page }) => page === 1
    ? Array.from({ length: 100 }, (_, index) => ({ ...product, _id: `rose-${index}` }))
    : [
        { ...product, _id: 'lily', productName: 'Peace Lily', productPrice: 28.5 },
        { ...product, _id: 'tulip', productName: 'Spring Tulips', productPrice: 20 },
      ]);
  const user = userEvent.setup();
  renderApp('/products');

  await screen.findByText('Showing 1–12 of 102 products');
  const sortControl = screen.getByRole('combobox', { name: 'Sort by' });
  vi.spyOn(sortControl.parentElement!, 'getBoundingClientRect').mockReturnValue(new DOMRect(40, 40, 176, 46));
  sortControl.focus();
  await user.keyboard('{Enter}');
  expect(await screen.findByRole('option', { name: 'Newest', selected: true })).toBeInTheDocument();
  await user.keyboard('{End}{ArrowUp}{Enter}');
  expect(within(screen.getAllByRole('article')[0]).getByRole('heading', { name: 'Spring Tulips' })).toBeInTheDocument();

  await user.type(screen.getByRole('spinbutton', { name: 'Minimum' }), '20');
  await user.type(screen.getByRole('spinbutton', { name: 'Maximum' }), '28.50');
  await user.click(screen.getByRole('button', { name: 'Apply price' }));
  expect(screen.getByText('Showing 1–2 of 2 products')).toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(2);
  expect(productService.getProducts).toHaveBeenCalledTimes(2);

  await user.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect(screen.getByText('Showing 1–12 of 102 products')).toBeInTheDocument();
  expect(screen.getByRole('spinbutton', { name: 'Maximum' })).toHaveValue(null);
  expect(sortControl).toHaveTextContent('Newest');

  await user.click(sortControl);
  const options = await screen.findByRole('listbox', { name: 'Sort by' });
  expect(within(options).getByRole('option', { name: 'Newest', selected: true })).toBeInTheDocument();
  await user.keyboard('{Escape}');
  expect(sortControl).toHaveFocus();

  await user.click(sortControl);
  const openOptions = await screen.findByRole('listbox', { name: 'Sort by' });
  await user.click(openOptions.closest('.MuiPopover-root')!.querySelector('.MuiBackdrop-root')!);
  expect(sortControl).toHaveAttribute('aria-expanded', 'false');
  expect(sortControl).toHaveTextContent('Newest');
});

test('places the KvnFlora banner between Categories and Signature Collection', () => {
  renderApp('/');

  const main = within(screen.getByRole('main'));
  const image = main.getByRole('img', { name: 'KvnFlora' });
  const banner = image.parentElement;
  expect(image).toHaveAttribute('src', '/img/kvnflora-banner.png');
  expect(banner).toHaveAttribute('id', 'collections');
  expect(banner?.children).toHaveLength(1);
  expect(banner?.textContent).toBe('');
  expect(banner?.previousElementSibling).toBe(main.getByRole('region', { name: 'Categories' }));
  expect(banner?.nextElementSibling).toBe(main.getByRole('region', { name: 'Signature Collection' }));
  expect(main.queryByRole('heading', { name: 'Find Your Perfect Bloom' })).not.toBeInTheDocument();
});

test('shows categories in search, filters flower edits, and opens a saved edit', async () => {
  const user = userEvent.setup();
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: 'member', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: '', updatedAt: '',
  });
  localStorage.setItem('kvnflora.saved-flower-edits', JSON.stringify(['peace-lily']));
  renderApp('/');

  await user.click(screen.getByRole('button', { name: 'Search flowers' }));
  const search = within(screen.getByRole('dialog', { name: 'Search Flowers' }));
  const categories = within(search.getByRole('list', { name: 'Categories' }));
  expect(categories.getAllByRole('link').map(link => link.textContent)).toEqual([
    'Bouquet', 'Flower Box', 'Potted Plant',
  ]);
  for (const [name, slug, image] of [
    ['Bouquet', 'bouquets', 'category-bouquet.png'],
    ['Flower Box', 'flower-boxes', 'category-flower-box.png'],
    ['Potted Plant', 'plants', 'category-potted-plant.png'],
  ]) {
    const link = categories.getByRole('link', { name });
    expect(link).toHaveAttribute('href', '/products?collection=' + slug);
    expect(link.querySelector('img')).toHaveAttribute('src', '/img/' + image);
  }

  await user.type(search.getByRole('searchbox'), 'tulip');
  expect(search.getByRole('link', { name: 'Seasonal Blooms' })).toHaveAttribute('href', '/#seasonal-blooms');
  expect(search.queryByRole('link', { name: 'Peace Lily' })).not.toBeInTheDocument();
  await user.click(search.getByRole('button', { name: 'Clear search' }));
  expect(search.getByRole('searchbox')).toHaveValue('');
  expect(search.getByRole('searchbox')).toHaveFocus();
  await user.click(search.getByRole('link', { name: 'Potted Plant' }));

  expect(await screen.findByRole('heading', { name: 'Shop Flowers' })).toBeInTheDocument();
  const collections = within(screen.getByRole('group', { name: 'Collection' }));
  expect(collections.getByRole('button', { name: 'Plants', pressed: true })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const drawer = within(screen.getByRole('dialog', { name: 'Site navigation' }));
  await user.click(drawer.getByRole('link', { name: 'Account' }));
  await user.click(await screen.findByRole('link', { name: 'Favorites' }));
  const favorites = within(await screen.findByRole('region', { name: 'Saved Flower Edits' }));
  const savedEdits = favorites.getByRole('link', { name: 'Peace Lily' });
  expect(savedEdits).toHaveAttribute('href', '/#peace-lily');
  await user.click(savedEdits);
  const hero = within(await screen.findByRole('region', { name: 'Bringing Nature Home' }));
  expect(hero.getByRole('img', { name: 'White peace lily blooms and deep green leaves in a white pot' })).toBeInTheDocument();
  expect(hero.getByRole('link', { name: 'Browse plants' })).toHaveAttribute('href', '/products?collection=plants');
});

test('opens the homepage from the shared drawer on Help', async () => {
  const user = userEvent.setup();
  renderApp('/help');

  await user.click(screen.getByRole('button', { name: 'Open navigation' }));
  const drawer = within(screen.getByRole('dialog', { name: 'Site navigation' }));
  expect(drawer.getByRole('link', { name: 'Help' })).toHaveAttribute('aria-current', 'page');
  await user.click(drawer.getByRole('link', { name: 'Home' }));
  expect(await screen.findByRole('region', { name: 'Categories' })).toBeInTheDocument();
});

test('requires sign-in and restores product favorites for the matching account', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const productId = '507f1f77bcf86cd799439011';
  const member = {
    _id: '507f1f77bcf86cd799439033', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  };
  const storageKey = `kvnflora.saved-products.${member._id}`;
  vi.mocked(productService.getProducts).mockResolvedValue([{
    _id: productId, productName: 'Garden Tulips', productPrice: 32,
    productLeftCount: 2, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.DISH, createdAt: date, updatedAt: date,
  }]);
  vi.spyOn(memberService, 'login').mockResolvedValue(member);
  const details = vi.spyOn(productService, 'getProduct');
  const user = userEvent.setup();
  const catalog = renderApp('/products');

  const heart = await screen.findByRole('button', { name: 'Favorite Garden Tulips' });
  expect(heart).toHaveAttribute('aria-pressed', 'false');
  await user.click(heart);
  const login = within(await screen.findByRole('dialog', { name: 'Sign In' }));
  expect(heart).toHaveAttribute('aria-pressed', 'false');
  expect(localStorage.getItem(storageKey)).toBeNull();
  await user.type(login.getByLabelText('Name'), member.memberNick);
  await user.type(login.getByLabelText('Password'), 'fixture-password');
  await user.click(login.getByRole('button', { name: 'Sign in' }));
  await screen.findByRole('link', { name: 'Account' });
  await user.click(heart);
  expect(heart).toHaveAttribute('aria-pressed', 'true');
  expect(details).not.toHaveBeenCalled();
  expect(JSON.parse(localStorage.getItem(storageKey) ?? 'null')).toEqual([productId]);
  catalog.unmount();

  vi.mocked(memberService.getMember).mockResolvedValue({ ...member, _id: '507f1f77bcf86cd799439034' });
  const otherAccount = renderApp('/products');
  await screen.findByRole('link', { name: 'Account' });
  expect(await screen.findByRole('button', { name: 'Favorite Garden Tulips' })).toHaveAttribute('aria-pressed', 'false');
  otherAccount.unmount();

  vi.mocked(memberService.getMember).mockResolvedValue(member);
  renderApp('/products');
  await screen.findByRole('link', { name: 'Account' });
  const restored = await screen.findByRole('button', { name: 'Favorite Garden Tulips' });
  expect(restored).toHaveAttribute('aria-pressed', 'true');
  await user.click(restored);
  expect(restored).toHaveAttribute('aria-pressed', 'false');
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
  vi.mocked(orderService.getMyOrders).mockImplementation(async ({ orderStatus }) =>
    orderStatus === OrderStatus.PAUSE ? [order] : []);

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

test('counts orders across backend pages and refreshes the status tabs after updates', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: 'member', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 3, memberAddress: '10 Garden Lane',
    createdAt: date, updatedAt: date,
  });
  const orders = Array.from({ length: 101 }, (_, index) => ({
    _id: String(10000000 + index), orderStatus: OrderStatus.PAUSE, orderTotal: 69,
    orderDelivery: 5, createdAt: date, updatedAt: date,
  }));
  vi.mocked(orderService.getMyOrders).mockImplementation(async ({ page, limit, orderStatus }) =>
    orders.filter(order => order.orderStatus === orderStatus).slice((page - 1) * limit, page * limit));
  const update = vi.spyOn(orderService, 'updateOrder').mockImplementation(async ({ orderId, orderStatus }) => {
    const index = orders.findIndex(order => order._id === orderId);
    const order = { ...orders[index], orderStatus };
    orders[index] = order;
    return order;
  });
  const user = userEvent.setup();
  renderApp('/orders');

  expect(await screen.findByRole('tab', { name: 'Pending, 101 orders', selected: true })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'In Progress, 0 orders' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Completed, 0 orders' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Edit delivery address' })).toHaveAttribute('href', '/member-page#delivery-address');
  expect(screen.getByText('10 Garden Lane')).toBeInTheDocument();
  expect(screen.getByText('Page 1 of 11')).toBeInTheDocument();

  await user.click(screen.getAllByRole('button', { name: 'Confirm order' })[0]);
  await screen.findByRole('tab', { name: 'In Progress, 1 order', selected: true });
  expect(update).toHaveBeenCalledWith({ orderId: '10000000', orderStatus: OrderStatus.PROCESS });
  expect(screen.getByRole('tab', { name: 'Pending, 100 orders' })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Mark as received' }));
  await screen.findByRole('tab', { name: 'Completed, 1 order', selected: true });
  expect(update).toHaveBeenCalledWith({ orderId: '10000000', orderStatus: OrderStatus.FINISH });
  expect(screen.getByRole('tab', { name: 'In Progress, 0 orders' })).toBeInTheDocument();

  await user.click(screen.getByRole('tab', { name: 'Pending, 100 orders' }));
  await user.click(screen.getAllByRole('button', { name: 'Cancel order' })[0]);
  await screen.findByRole('tab', { name: 'Pending, 99 orders', selected: true });
  expect(update).toHaveBeenCalledWith({ orderId: '10000001', orderStatus: OrderStatus.DELETE });
});

test('loads profile details into the account form and updates the sidebar after saving', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const member = {
    _id: 'member', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 12, memberAddress: '10 Garden Lane',
    memberDesc: 'I grow tulips.', createdAt: date, updatedAt: date,
  };
  vi.mocked(memberService.getMember).mockResolvedValue(member);
  const update = vi.spyOn(memberService, 'updateMember').mockResolvedValue({
    ...member, memberNick: 'Rose Guest',
  });
  const user = userEvent.setup();
  renderApp('/member-page');

  const profile = within(await screen.findByRole('region', { name: 'Profile details' }));
  const sidebar = within(screen.getByRole('complementary', { name: 'Account overview' }));
  expect(sidebar.getByRole('heading', { name: 'Garden Guest' })).toBeInTheDocument();
  expect(sidebar.getByText('12 points')).toBeInTheDocument();
  const address = profile.getByLabelText('Delivery address');
  expect(address).toHaveValue(member.memberAddress);
  await user.clear(address);
  await user.click(profile.getByRole('button', { name: 'Cancel' }));
  expect(address).toHaveValue(member.memberAddress);

  const name = profile.getByLabelText('Name', { exact: true });
  await user.clear(name);
  await user.type(name, 'Rose Guest');
  await user.click(profile.getByRole('button', { name: 'Save profile' }));
  expect(await sidebar.findByRole('heading', { name: 'Rose Guest' })).toBeInTheDocument();
  expect(profile.getByRole('status')).toHaveTextContent('Your profile was saved.');
  const form = update.mock.calls[0][0];
  expect(form.get('memberNick')).toBe('Rose Guest');
  expect(form.get('memberAddress')).toBe(member.memberAddress);
  expect(form.get('memberDesc')).toBe(member.memberDesc);
  expect(form.has('memberImage')).toBe(false);
});

test('places the bouquet video between new flowers and the community', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  vi.mocked(productService.getProducts).mockResolvedValue([{
    _id: '507f1f77bcf86cd799439012', productName: 'Spring Roses', productPrice: 42,
    productLeftCount: 2, productViews: 12, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.DISH, createdAt: date, updatedAt: date,
  }]);
  vi.mocked(memberService.getTopUsers).mockResolvedValue([{
    _id: '507f1f77bcf86cd799439034', memberNick: 'Garden Guest',
  }]);
  renderApp('/');

  const newFlowers = await screen.findByRole('region', { name: 'New Flowers' });
  await within(newFlowers).findByRole('heading', { name: 'Spring Roses' });
  const community = await screen.findByRole('region', { name: 'KvnFlora Community' });
  const video = screen.getByRole('region', { name: 'Bouquet inspiration' });
  expect(newFlowers.nextElementSibling).toBe(video);
  expect(video.nextElementSibling).toBe(community);
  expect(screen.queryByRole('heading', { name: 'Most Viewed New Arrivals' })).not.toBeInTheDocument();
});

test('shows the top four community members in backend order with avatar fallbacks', async () => {
  vi.mocked(memberService.getTopUsers).mockResolvedValue([
    { _id: 'fern', memberNick: 'Zoe Fern', memberImage: 'uploads/members/fern.png' },
    { _id: 'sage', memberNick: 'Ivy Sage' },
    { _id: 'rose', memberNick: 'Rose' },
    { _id: 'lily', memberNick: 'Lily' },
    { _id: 'blossom', memberNick: 'Ava Blossom' },
  ]);
  renderApp('/');

  const community = within(await screen.findByRole('region', { name: 'KvnFlora Community' }));
  expect(community.getByText('Celebrating those who share our love for nature.')).toBeInTheDocument();
  const members = community.getAllByRole('listitem');
  expect(members.map(member => within(member).getByRole('heading').textContent)).toEqual([
    'Zoe Fern', 'Ivy Sage', 'Rose', 'Lily',
  ]);
  expect(members.map(member => within(member).getByText(/^#0[1-4]$/).textContent)).toEqual([
    '#01', '#02', '#03', '#04',
  ]);
  expect(community.getAllByText('Top Member')).toHaveLength(4);

  const first = within(members[0]);
  const photo = first.getByAltText('');
  expect(photo).toHaveAttribute('src', '/api/uploads/members/fern.png');
  expect(within(members[1]).getByText('IS')).toBeInTheDocument();
  fireEvent.error(photo);
  expect(first.queryByAltText('')).not.toBeInTheDocument();
  expect(first.getByText('ZF')).toBeInTheDocument();
});

test('uses shared favorites and bag controls on New Flowers cards', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    _id: '507f1f77bcf86cd799439011', productName: 'Peace Lily', productPrice: 38,
    productLeftCount: 1, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.DESERT, createdAt: date, updatedAt: date,
  };
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: '507f1f77bcf86cd799439033', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  });
  vi.mocked(productService.getProducts).mockResolvedValue([product]);
  vi.spyOn(productService, 'getProduct').mockResolvedValue(product);

  const user = userEvent.setup();
  renderApp('/?campaign=spring');
  const newFlowers = within(await screen.findByRole('region', { name: 'New Flowers' }));
  const heart = newFlowers.getByRole('button', { name: 'Favorite Peace Lily' });
  await user.click(heart);
  expect(heart).toHaveAttribute('aria-pressed', 'true');
  const add = newFlowers.getByRole('button', { name: 'Add Peace Lily to bag' });
  await user.click(add);
  expect(add).toBeDisabled();
  expect(newFlowers.getByRole('status')).toHaveTextContent('1 in bag');

  await user.click(newFlowers.getByRole('link', { name: /Peace Lily/ }));
  const back = await screen.findByRole('link', { name: 'Back to collection' });
  expect(back).toHaveAttribute('href', '/products');
  await user.click(back);
  const catalog = within(await screen.findByRole('region', { name: 'Shop Flowers' }));
  expect(await catalog.findByRole('button', { name: 'Favorite Peace Lily' })).toHaveAttribute('aria-pressed', 'true');
  expect(catalog.getByRole('button', { name: 'Add Peace Lily to bag' })).toBeDisabled();
});

test('shares Signature Collection favorites and bag state and opens the filtered catalog', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    _id: '507f1f77bcf86cd799439011', productName: 'Sample Rose Box', productPrice: 70,
    productLeftCount: 1, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.SALAD, createdAt: date, updatedAt: date,
  };
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: '507f1f77bcf86cd799439033', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  });
  vi.mocked(productService.getProducts).mockResolvedValue([product]);
  vi.mocked(productService.getSignatureProducts).mockResolvedValue([product]);
  const user = userEvent.setup();
  renderApp('/');

  const signature = within(await screen.findByRole('region', { name: 'Signature Collection' }));
  expect(screen.queryByRole('heading', { name: 'More Than Flowers' })).not.toBeInTheDocument();
  const favorite = await signature.findByRole('button', { name: 'Favorite Sample Rose Box' });
  await user.click(favorite);
  const newFlowers = within(await screen.findByRole('region', { name: 'New Flowers' }));
  expect(newFlowers.getByRole('button', { name: 'Favorite Sample Rose Box' })).toHaveAttribute('aria-pressed', 'true');
  await user.click(signature.getByRole('button', { name: 'Add Sample Rose Box to cart' }));
  expect(newFlowers.getByRole('button', { name: 'Add Sample Rose Box to bag' })).toBeDisabled();

  await user.click(signature.getByRole('link', { name: 'Explore Collection' }));
  await screen.findByRole('heading', { name: 'Signature Collection', level: 1 });
  expect(await screen.findByRole('button', { name: 'Favorite Sample Rose Box' })).toHaveAttribute('aria-pressed', 'true');
  await user.click(screen.getByRole('link', { name: 'Account' }));
  await user.click(await screen.findByRole('link', { name: 'Favorites' }));
  expect(await screen.findByRole('heading', { name: 'Favorites', level: 1 })).toBeInTheDocument();
  await user.click(await screen.findByRole('button', { name: 'Favorite Sample Rose Box' }));
  expect(screen.getByText('Save a product to see it here.')).toBeInTheDocument();
});

test('switches product photos and keeps favorites when returning to a filtered collection', async () => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    _id: '507f1f77bcf86cd799439011', productName: 'Peace Lily', productPrice: 38,
    productImages: ['uploads/products/lily.webp', 'uploads/products/lily-close.webp'],
    productLeftCount: 5, productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.DESERT, createdAt: date, updatedAt: date,
  };
  vi.mocked(memberService.getMember).mockResolvedValue({
    _id: '507f1f77bcf86cd799439033', memberNick: 'Garden Guest', memberPhone: '5550100',
    memberType: MemberType.USER, memberPoints: 0, createdAt: date, updatedAt: date,
  });
  vi.mocked(productService.getProducts).mockResolvedValue([product]);
  vi.spyOn(productService, 'getProduct').mockResolvedValue(product);

  const user = userEvent.setup();
  renderApp('/products?collection=plants&maxPrice=40');
  await user.click(await screen.findByRole('link', { name: /Peace Lily/ }));
  const secondPhoto = await screen.findByRole('button', { name: 'Show image 2' });
  await user.click(secondPhoto);
  expect(secondPhoto).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('img', { name: 'Peace Lily' })).toHaveAttribute('src', '/api/uploads/products/lily-close.webp');
  await user.click(screen.getByRole('button', { name: 'Favorite Peace Lily' }));

  const back = screen.getByRole('link', { name: 'Back to collection' });
  expect(back).toHaveAttribute('href', '/products?collection=plants&maxPrice=40');
  await user.click(back);
  expect(await screen.findByRole('button', { name: 'Favorite Peace Lily' })).toHaveAttribute('aria-pressed', 'true');
});

test.each([
  { name: 'all measurements', values: { productWeight: 1.25, productHeight: 42.5, productDiameter: 18 }, expected: ['1.25 kg', '42.5 cm', '18 cm'] },
  { name: 'a single measurement', values: { productWeight: null, productHeight: 42.5 }, expected: ['42.5 cm'] },
  { name: 'a legacy size only', values: {}, expected: [] },
])('shows the description and available measurements for products with $name', async ({ values, expected }) => {
  const date = '2026-01-01T00:00:00.000Z';
  const product = {
    _id: '507f1f77bcf86cd799439011', productName: 'Peace Lily', productPrice: 30,
    productLeftCount: 12, productImages: [], productStatus: ProductStatus.PROCESS,
    productCollection: ProductCollection.DESERT, productSize: ProductSize.NORMAL,
    productDesc: 'Natural elegance for your home', createdAt: date, updatedAt: date,
    ...values,
  };
  vi.spyOn(productService, 'getProduct').mockResolvedValue(product);
  renderApp(`/products/${product._id}`);

  const detail = within(await screen.findByRole('article', { name: 'Peace Lily' }));
  expect(detail.getByText(product.productDesc)).toBeInTheDocument();
  expect(detail.queryByText(/^from /i)).not.toBeInTheDocument();
  expect(detail.queryByText(/^normal$/i)).not.toBeInTheDocument();

  const measurements = detail.queryByRole('region', { name: 'Measurements' });
  if (expected.length) {
    expect(measurements).toBeInTheDocument();
    expect(Array.from(measurements!.querySelectorAll('dd'), item => item.textContent)).toEqual(expected);
  } else {
    expect(measurements).not.toBeInTheDocument();
  }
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
