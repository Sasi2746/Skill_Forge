const API_URL = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000')
  : 'http://localhost:5000';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string; pagination?: any }> {
  const token = getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    return { success: false, error: 'Network error. Please check your connection.' };
  }
}

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiRequest('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  register: (data: any) =>
    apiRequest('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  getMe: () => apiRequest('/api/auth/me'),
};

// DSA API
export const dsaApi = {
  getTopics: (category?: string) =>
    apiRequest(`/api/dsa/topics${category ? `?category=${category}` : ''}`),

  getQuestions: (params: { topicSlug?: string; difficulty?: string; page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params.topicSlug) searchParams.set('topicSlug', params.topicSlug);
    if (params.difficulty) searchParams.set('difficulty', params.difficulty);
    if (params.page) searchParams.set('page', params.page.toString());
    if (params.limit) searchParams.set('limit', params.limit.toString());
    return apiRequest(`/api/dsa/questions?${searchParams}`);
  },

  getQuestion: (slug: string) =>
    apiRequest(`/api/dsa/questions/${slug}`),

  submitAnswer: (data: { questionId: string; code?: string; language?: string; selectedOption?: number; timeTaken?: number }) =>
    apiRequest('/api/dsa/submit', { method: 'POST', body: JSON.stringify(data) }),
};

// Analytics API
export const analyticsApi = {
  getOverview: () => apiRequest('/api/analytics/overview'),
  getHeatmap: () => apiRequest('/api/analytics/heatmap'),
};

// Mentor API
export const mentorApi = {
  sendMessage: (message: string, sessionId?: string) =>
    apiRequest('/api/mentor/chat', {
      method: 'POST',
      body: JSON.stringify({ message, sessionId }),
    }),

  getSessions: () => apiRequest('/api/mentor/sessions'),
  getSession: (id: string) => apiRequest(`/api/mentor/sessions/${id}`),
};

// Roadmap API
export const roadmapApi = {
  getAll: () => apiRequest('/api/roadmap'),

  generate: (data: { targetCompany?: string; targetRole?: string; durationDays?: number }) =>
    apiRequest('/api/roadmap/generate', { method: 'POST', body: JSON.stringify(data) }),

  getDetail: (id: string) => apiRequest(`/api/roadmap/${id}`),

  completeStep: (roadmapId: string, stepId: string) =>
    apiRequest(`/api/roadmap/${roadmapId}/step/${stepId}`, { method: 'PUT' }),
};

// Companies API
export const companiesApi = {
  getAll: () => apiRequest('/api/companies'),
  getDetail: (slug: string) => apiRequest(`/api/companies/${slug}`),
};

// User API
export const userApi = {
  getProfile: () => apiRequest('/api/users/profile'),
  updateProfile: (data: any) =>
    apiRequest('/api/users/profile', { method: 'PUT', body: JSON.stringify(data) }),
};

export default apiRequest;
