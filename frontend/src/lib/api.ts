import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
});

export const TechEventApi = {
  // Registrants
  registerIndividual: (data: any) => api.post('/registrants', data),
  registerTeam: (data: any) => api.post('/teams', data),
  getProfile: (token: string) => api.get(`/registrants/profile/${token}`),
  authenticateUser: (email: string) => api.post('/registrants/auth', null, { params: { email } }),

  // Events
  getAllEvents: () => api.get('/events'),
  getEventById: (id: number | string) => api.get(`/events/${id}`),
  createEvent: (data: { slug: string; name: string; description: string; type: string; maxParticipants: number; maxXp: number }) =>
    api.post('/events', data),
  registerForEvent: (eventId: number | string, data: { registrantId?: number; teamId?: number }) =>
    api.post(`/events/${eventId}/register`, data),

  // Leaderboard
  getLeaderboard: () => api.get('/leaderboard'),

  // Admin/Results
  recordResult: (data: { participationId: number; position: number; notes: string }) =>
    api.post('/results', data),
  updateEventStatus: (participationId: number, status: string) =>
    api.patch(`/events/participations/${participationId}/status`, { status }),
  // Admin/Dashboard
  getParticipants: (params: { page?: number; size?: number; name?: string; eventId?: number | string; status?: string }) =>
    api.get('/admin/participants', { params }),
  getParticipantDetail: (id: number | string) => api.get(`/admin/participants/${id}`),
  getEventParticipants: (eventId: number | string) => api.get(`/admin/events/${eventId}/participants`),
  updateProgress: (data: { registrantId: number; eventId: number; status: string; position?: number; score?: number; notes?: string }) =>
    api.put('/admin/progress/update', data),

  importCsv: (formData: FormData) =>
    api.post('/admin/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
};

export default TechEventApi;
