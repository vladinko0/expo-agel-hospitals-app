import {fireEvent, render, waitFor} from '@testing-library/react-native';
import {HospitalFilters} from '../HospitalFilters';

describe('HospitalFilters', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  it('renders correctly', () => {
    const mockOnFiltersChange = jest.fn();
    const {getByPlaceholderText} = render(
      <HospitalFilters onFiltersChange={mockOnFiltersChange} />,
    );

    // Placeholdery musia sedieť s komponentom
    expect(getByPlaceholderText('Názov nemocnice, oddelenia…')).toBeTruthy();
    expect(getByPlaceholderText('Napr. Bratislava')).toBeTruthy();
    expect(getByPlaceholderText('Napr. ortopédia, gynekológia…')).toBeTruthy();
  });

  it('calls onFiltersChange when city input changes', async () => {
    const mockOnFiltersChange = jest.fn();
    const {getByPlaceholderText} = render(
      <HospitalFilters onFiltersChange={mockOnFiltersChange} />,
    );

    const cityInput = getByPlaceholderText('Napr. Bratislava');
    fireEvent.changeText(cityInput, 'Bratislava');

    // posunieme čas o 300 ms kvôli debounce v useEffect
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(mockOnFiltersChange).toHaveBeenCalledWith(
        expect.objectContaining({
          city: 'Bratislava',
        }),
      );
    });
  });
});
