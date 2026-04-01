export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
export const DASHBOARD_ENDPOINT = `${API_BASE_URL}/dashboard`;
export const NOTIFICATIONS_ENDPOINT = `${API_BASE_URL}/notifications`;
export const USER_SETTINGS_ENDPOINT = `${API_BASE_URL}/user/settings`;