function apiError(code: string, message: string, details?: object): ApiError {
  const correlationId = getCorrelationId();
  logger.error({ code, message, details, correlationId });
  return {
    error: { code, message, correlationId, details: details || {} }
  };
}
