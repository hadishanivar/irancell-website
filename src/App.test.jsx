import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders Irancell homepage sections including lazy-loaded sections', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(
    screen.getByRole('heading', { name: /تازه‌ترین‌ها در ایرانسل/i })
  ).toBeInTheDocument();
  expect(
    await screen.findByRole('heading', { name: /فروشگاه اینترنتی ایرانسل/i })
  ).toBeInTheDocument();
  expect(
    await screen.findByRole('heading', { name: /ایرانسل در اینستاگرام/i })
  ).toBeInTheDocument();
});
