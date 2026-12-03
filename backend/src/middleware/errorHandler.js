export function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'NotFound',
    message: `Route ${req.method} ${req.originalUrl} does not exist.`,
  });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    return res.status(400).json({
      error: 'InvalidJson',
      message: 'Request body must be valid JSON.',
    });
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'PayloadTooLarge',
      message: 'Request payload exceeds the 256 KB limit.',
    });
  }

  console.error('[CareerOS API Error]', err?.message || err);
  const status = err?.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  return res.status(status).json({
    error: status >= 500 && isProd ? 'ServerError' : err?.name || 'ServerError',
    message:
      status >= 500 && isProd
        ? 'An unexpected error occurred on the CareerOS server.'
        : err?.message || 'An unexpected error occurred on the CareerOS server.',
  });
}
