// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders mintingwebsitebuilder title', () => {
    render(<App />);
    const titleElement = screen.getByText(/mintingwebsitebuilder/i);
    expect(titleElement).toBeInTheDocument();
});
