// BrickBase API Service Layer — Connected to Express Backend
// Dev: Vite proxies /api → http://localhost:3001 (see vite.config.js).
// Prod: set VITE_API_URL to your API origin, e.g. https://example.com/api

const rawEnv = import.meta.env.VITE_API_URL;
const API_BASE =
  typeof rawEnv === 'string' && rawEnv.trim()
    ? rawEnv.trim().replace(/\/$/, '')
    : import.meta.env.DEV
      ? '/api'
      : 'http://localhost:3001/api';

const getToken = () => localStorage.getItem('brickbase_token');

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

const request = async (url, options = {}) => {
  let res;
  try {
    res = await fetch(`${API_BASE}${url}`, {
      headers: headers(),
      ...options,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(
      msg === 'Failed to fetch'
        ? 'Cannot reach the BrickBase server. Start it with: cd server && npm start'
        : msg
    );
  }
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(text.slice(0, 120) || 'Invalid server response');
  }
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
};

// ═══════════ Auth ═══════════
export const authAPI = {
  login: async ({ email, password }) => {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) localStorage.setItem('brickbase_token', data.token);
    localStorage.setItem('brickbaseUser', JSON.stringify(data.user));
    return data.user;
  },

  signup: async (userData) => {
    const data = await request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (data.token) localStorage.setItem('brickbase_token', data.token);
    localStorage.setItem('brickbaseUser', JSON.stringify(data.user));
    return data.user;
  },

  getUser: () => {
    try {
      const stored = localStorage.getItem('brickbaseUser');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  },

  saveUser: async (user) => {
    localStorage.setItem('brickbaseUser', JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem('brickbase_token');
    localStorage.removeItem('brickbaseUser');
  },
};

// ═══════════ Properties ═══════════
export const propertiesAPI = {
  /** @returns {Promise<{ data: any[], error: string | null }>} */
  getAll: async () => {
    try {
      const data = await request('/properties');
      return { data: Array.isArray(data) ? data : [], error: null };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Could not load properties';
      console.warn('[BrickBase]', msg);
      return { data: [], error: msg };
    }
  },

  getById: async (id) => {
    return await request(`/properties/${id}`);
  },

  create: async (prop) => {
    return await request('/properties', {
      method: 'POST',
      body: JSON.stringify(prop),
    });
  },
};

// ═══════════ Recommendations ═══════════
export const recommendationsAPI = {
  recommend: async ({ budget, city, propertyType, bhk, preferences }) => {
    return await request('/recommend-properties', {
      method: 'POST',
      body: JSON.stringify({ budget, city, propertyType, bhk, preferences }),
    });
  },
};

// ═══════════ My Listings ═══════════
export const myListingsAPI = {
  getAll: async () => {
    try {
      return await request('/properties/my-listings');
    } catch {
      return [];
    }
  },

  create: async (listing) => {
    return await request('/properties', {
      method: 'POST',
      body: JSON.stringify(listing),
    });
  },

  remove: async (id) => {
    return await request(`/properties/${id}`, { method: 'DELETE' });
  },
};

// ═══════════ Wishlist ═══════════
export const wishlistAPI = {
  getAll: async () => {
    try {
      return await request('/wishlist');
    } catch {
      return [];
    }
  },

  add: async (propertyId) => {
    return await request(`/wishlist/${propertyId}`, { method: 'POST' });
  },

  remove: async (propertyId) => {
    return await request(`/wishlist/${propertyId}`, { method: 'DELETE' });
  },

  clearAll: async () => {
    return await request('/wishlist', { method: 'DELETE' });
  },
};

// ═══════════ Professionals ═══════════
export const professionalsAPI = {
  /** @returns {Promise<{ data: any[], error: string | null }>} */
  getAll: async (category) => {
    try {
      const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
      const data = await request(`/professionals${query}`);
      return { data: Array.isArray(data) ? data : [], error: null };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Could not load professionals';
      console.warn('[BrickBase]', msg);
      return { data: [], error: msg };
    }
  },

  getById: async (id) => {
    return await request(`/professionals/${id}`);
  },

  updateMe: async (updates) => {
    return await request('/professionals/me', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  // Keep create for local fallback during signup
  create: async (prof) => {
    // Professional is auto-created during signup on the backend
    // This is only used for the local professionals listing display
    try {
      const all = JSON.parse(localStorage.getItem('professionals') || '[]');
      prof.id = prof.id || 'prof_' + Date.now();
      all.push(prof);
      localStorage.setItem('professionals', JSON.stringify(all));
      return all;
    } catch { return []; }
  },

  updateByEmail: async (email, updates) => {
    try {
      const all = JSON.parse(localStorage.getItem('professionals') || '[]');
      const idx = all.findIndex(p => p.email === email || p.addedBy === email);
      if (idx >= 0) {
        all[idx] = { ...all[idx], ...updates };
        localStorage.setItem('professionals', JSON.stringify(all));
      }
      return all;
    } catch { return []; }
  },

  remove: async (email) => {
    try {
      let all = JSON.parse(localStorage.getItem('professionals') || '[]');
      all = all.filter(p => p.email !== email && p.addedBy !== email);
      localStorage.setItem('professionals', JSON.stringify(all));
      return all;
    } catch { return []; }
  },
};

// ═══════════ Enquiries ═══════════
export const enquiriesAPI = {
  create: async (enquiry) => {
    return await request('/enquiries', {
      method: 'POST',
      body: JSON.stringify(enquiry),
    });
  },

  getMyEnquiries: async () => {
    try {
      return await request('/enquiries/my');
    } catch {
      return [];
    }
  },
};

// ═══════════ Messaging ═══════════
export const conversationsAPI = {
  getForUser: async (userId) => {
    try {
      return await request(`/conversations/${userId}`);
    } catch {
      return [];
    }
  },
};

export const messagesAPI = {
  send: async ({ receiver_id, message_text, property_id }) => {
    return await request('/messages', {
      method: 'POST',
      body: JSON.stringify({ receiver_id, message_text, property_id }),
    });
  },

  getChat: async (userId, otherUserId) => {
    return await request(`/messages/${userId}/${otherUserId}`);
  },
};

// ═══════════ Professional Leads ═══════════
export const professionalLeadsAPI = {
  create: async ({ professional_id, name, phone, message }) => {
    return await request('/professional-leads', {
      method: 'POST',
      body: JSON.stringify({ professional_id, name, phone, message }),
    });
  },

  getMy: async () => {
    try {
      return await request('/professional-leads/my');
    } catch {
      return [];
    }
  },
};
