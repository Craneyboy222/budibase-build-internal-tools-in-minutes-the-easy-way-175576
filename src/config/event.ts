export const EVENT_CONFIG = {
  eventTypes: ['USER_LOGIN', 'USER_LOGOUT', 'PROJECT_CREATED', 'TEMPLATE_UPDATED'],
  maxListeners: 100, // Maximum number of listeners for events
  logging: true, // Enable logging of events
  errorHandling: {
    notifyAdmin: true, // Notify admin on critical error events
    adminEmail: 'admin@enterprise.com'
  }
};