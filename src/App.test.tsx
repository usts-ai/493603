import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders nexus estate', () => {
  const { container } = render(<App />);
  expect(container).toBeTruthy();
});
