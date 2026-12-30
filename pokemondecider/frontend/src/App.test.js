import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import handleButtonClick from './sendButton';
import getRandomData from './sendRandTeam';

jest.mock('./sendTeam', () => jest.fn(() => Promise.resolve()));
jest.mock('./sendRandTeam', () => jest.fn());
jest.mock('./sendButton', () => jest.fn());

afterEach(() => {
  jest.clearAllMocks();
});

test('renders Pokemon Decider heading and action buttons', () => {
  render(<App />);
  expect(screen.getByText(/Pokemon Decider/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Random/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Submit/i })).toBeInTheDocument();
});

test('displays multiple Pokemon results when open slots + 1 are returned', async () => {
  const results = ['Manaphy', 'Zapdos', 'Honchkrow', 'Aromatisse'];
  handleButtonClick.mockResolvedValueOnce(results);

  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

  await waitFor(() => {
    const cards = container.querySelectorAll('#elementContainer .sixthholder');
    expect(cards).toHaveLength(4);
  });

  for (const name of results) {
    expect(screen.getByAltText(name)).toBeInTheDocument();
  }
});

test('displays a full team of 6 Pokemon and clears/updates on Random and re-Submit', async () => {
  const fullTeam = ['Bulbasaur', 'Charmander', 'Squirtle', 'Pikachu', 'Eevee', 'Snorlax'];
  handleButtonClick.mockResolvedValueOnce(fullTeam);
  handleButtonClick.mockResolvedValueOnce(['Gengar']);
  getRandomData.mockResolvedValueOnce([]);

  const { container } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

  await waitFor(() => {
    const cards = container.querySelectorAll('#elementContainer .sixthholder');
    expect(cards).toHaveLength(6);
  });

  for (const name of fullTeam) {
    expect(screen.getByAltText(name)).toBeInTheDocument();
  }

  // Clicking Random clears previous result cards
  fireEvent.click(screen.getByRole('button', { name: /Random/i }));
  await waitFor(() => {
    expect(container.querySelectorAll('#elementContainer .sixthholder')).toHaveLength(0);
  });

  // Subsequent Submit renders updated result instead of stale state
  fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
  await waitFor(() => {
    const cards = container.querySelectorAll('#elementContainer .sixthholder');
    expect(cards).toHaveLength(1);
    expect(screen.getByAltText('Gengar')).toBeInTheDocument();
  });
});
