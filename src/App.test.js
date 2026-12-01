import { render, screen } from '@testing-library/react';
import App from './App';

test('muestra el título de la playlist', () => {
  render(<App />);
  expect(screen.getByText(/Mi playlist/i)).toBeInTheDocument();
});