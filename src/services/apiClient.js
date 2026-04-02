const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const buildUrl = (endpoint, query = {}) => {
  const url = new URL(`${API_BASE_URL}${endpoint}`);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  return url.toString();
};

export const apiClient = {
  get: async (endpoint, options = {}) => {
    const response = await fetch(buildUrl(endpoint, options.query), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const message = `API error (${response.status}) on ${endpoint}`;
      throw new Error(message);
    }

    return response.json();
  },
};

export { API_BASE_URL };
