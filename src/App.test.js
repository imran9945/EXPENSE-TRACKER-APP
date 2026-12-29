import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import App from './App';

function addTransaction({ getByLabelText, getByText }, description, amount) {
  fireEvent.change(getByLabelText(/enter description/i), { target: { value: description } });
  fireEvent.change(getByLabelText(/enter amount/i), { target: { value: amount } });
  fireEvent.submit(getByText(/enter description/i).closest('form'));
}

const heading = ({ getByText }, name) => getByText(name).closest('h3').textContent;

test('starts with the sample transactions and their totals', () => {
  const app = render(<App />);
  expect(heading(app, /your balance/i)).toContain('$ 640');
  expect(heading(app, /^income/i)).toContain('$ 840');
  expect(heading(app, /^expense \$/i)).toContain('$ -200');
});

test('a negative amount counts as an expense', () => {
  const app = render(<App />);
  addTransaction(app, 'Shoes', '-140');
  expect(app.getByText('Shoes')).toBeInTheDocument();
  expect(heading(app, /your balance/i)).toContain('$ 500');
});

test('deleting a transaction updates the balance', () => {
  const app = render(<App />);
  fireEvent.click(app.getByText('Camera').closest('li').querySelector('button'));
  expect(app.queryByText('Camera')).toBeNull();
  expect(heading(app, /your balance/i)).toContain('$ 840');
});
