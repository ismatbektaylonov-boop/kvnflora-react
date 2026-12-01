import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { store } from './app/store';
import App from './App';

test.each([
  ['/', 'Home'],
  ['/about', 'About'],
  ['/users', 'Users'],
  ['/unknown', 'Home'],
])('renders the %s route as %s', (path, page) => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  expect(screen.getByText(page, { ignore: 'nav a' })).toBeInTheDocument();
});
