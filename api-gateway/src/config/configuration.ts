export default () => ({
  port: Number(process.env.PORT) || 3000,
  userServiceUrl: process.env.USER_SERVICE_URL,
  taskServiceUrl: process.env.TASK_SERVICE_URL,
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 200,
});
