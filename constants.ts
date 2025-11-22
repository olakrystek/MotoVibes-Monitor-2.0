export const SAMPLING_RATE_HZ = 100;
export const DATA_GENERATION_INTERVAL_MS = 1000 / SAMPLING_RATE_HZ;
export const UI_UPDATE_INTERVAL_MS = 500;
export const CHART_DATA_POINTS = 150; // Show last ~3 seconds of data

// ISO 2631-1 A(8) compliance thresholds
export const SAFE_THRESHOLD = 0.5;
export const WARNING_THRESHOLD = 1.15;

export const MOCK_LOCATIONS = ['Handlebar', 'Seat', 'Frame'];