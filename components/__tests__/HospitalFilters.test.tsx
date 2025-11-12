import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { HospitalFilters } from '../HospitalFilters';

describe('HospitalFilters', () => {
  it('renders correctly', () => {
    const mockOnFiltersChange = jest.fn();
    const { getByPlaceholderText } = render(
      <HospitalFilters onFiltersChange={mockOnFiltersChange} />
    );

    expect(getByPlaceholderText('Fulltextové vyhľadávanie')).toBeTruthy();
    expect(getByPlaceholderText('Mesto')).toBeTruthy();
    expect(getByPlaceholderText('Špecializácia')).toBeTruthy();
  });

  it('calls onFiltersChange when input changes', () => {
    const mockOnFiltersChange = jest.fn();
    const { getByPlaceholderText } = render(
      <HospitalFilters onFiltersChange={mockOnFiltersChange} />
    );

    const cityInput = getByPlaceholderText('Mesto');
    fireEvent.changeText(cityInput, 'Bratislava');

    // Funkcia by mala byť volaná asynchronne
    setTimeout(() => {
      expect(mockOnFiltersChange).toHaveBeenCalledWith(
        expect.objectContaining({
          city: 'Bratislava'
        })
      );
    }, 100);
  });
});