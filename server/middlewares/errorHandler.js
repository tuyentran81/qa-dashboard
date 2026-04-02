export const notFoundHandler = (req, res) => {
  res.status(404).json({ error: 'Route not found' });
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  console.error('Server error:', {
    message: err.message,
    path: req.path,
    method: req.method,
  });

  res.status(statusCode).json({
    error: err.message || 'Internal server error',
  });
};
