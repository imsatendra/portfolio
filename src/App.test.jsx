import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom'; // Wrapped in main.jsx but not App.jsx now
import App from './App';
import store from './store/store';

// Mock ResizeObserver
global.ResizeObserver = class {
    observe() { }
    unobserve() { }
    disconnect() { }
};

// Mock Scroll functionality
window.HTMLElement.prototype.scrollIntoView = jest.fn();

test('renders App header', async () => {
    render(
        <Provider store={store}>
            <App />
        </Provider>
    );

    // Use waitFor because App uses Suspense/Lazy
    await waitFor(() => {
        const linkElement = screen.getByText(/Satendra/i);
        expect(linkElement).toBeInTheDocument();
    });
});

test('renders navigation links', async () => {
    render(
        <Provider store={store}>
            <App />
        </Provider>
    );

    await waitFor(() => {
        expect(screen.getByText(/Home/i)).toBeInTheDocument();
        expect(screen.getByText(/Projects/i)).toBeInTheDocument();
        expect(screen.getByText(/Contact/i)).toBeInTheDocument();
    });
});
