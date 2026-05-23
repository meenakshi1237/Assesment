export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile/:username',
  CREATE_POST: '/create',
};

export const getProfilePath = (username) => `/profile/${username}`;
