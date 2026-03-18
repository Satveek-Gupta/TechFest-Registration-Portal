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
  importCsv: (formData: FormData) =>
    api.post('/admin/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
};

export default TechEventApi;
