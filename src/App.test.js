import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { formatYears } from './components/Skills';

test('skill years are calculated from the start year', () => {
  expect(formatYears(2017, 2026)).toBe('9 years');
  expect(formatYears(2017, 2030)).toBe('13 years');
  expect(formatYears(2025, 2026)).toBe('1 year');
  expect(formatYears(2026, 2026)).toBe('1 year');
});

test('skills show live years, Diamond rank and climbing grades', () => {
  renderAt('/');
  const years = new Date().getFullYear() - 2017;
  expect(screen.getByText(`${years} years`)).toBeInTheDocument();
  expect(screen.getByText('Diamond')).toBeInTheDocument();
  expect(screen.getByText('V7 / 5.12a')).toBeInTheDocument();
});

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

test('renders the name and labelled social links', () => {
  renderAt('/');
  expect(
    screen.getByRole('heading', { level: 1, name: /john eamon duffy/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
});

test('renders a readable not-found page for unknown routes', () => {
  renderAt('/does-not-exist');
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /go back to the homepage/i })
  ).toBeInTheDocument();
});
