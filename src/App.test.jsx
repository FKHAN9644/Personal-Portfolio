import { render, screen } from '@testing-library/react';
import App from './App';
import { safeRedirect } from './routes';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
  };
});

test('redirects only to known pages', () => {
  expect(safeRedirect('/about')).toBe('/about');
  expect(safeRedirect('/privacy/')).toBe('/privacy');
  for (const bad of ['//evil.com', '/\\evil.com', '/\t/evil.com', 'https://evil.com', 'javascript:alert(1)', '', null]) {
    expect(safeRedirect(bad)).toBe('/');
  }
});

test.each([
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Disclaimers'],
])('%s renders and is linked from the footer', (path, title) => {
  window.history.pushState({}, '', path);
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: title })[0]).toHaveAttribute('href', path);
});
