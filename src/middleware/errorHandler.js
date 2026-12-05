import AppError from '../utils/AppError.js';


const normalizeError = (err) => {
  if (err instanceof AppError) return err;
  if (err.type === 'entity.parse.failed') return new AppError('Invalid JSON in request body', 400);
  switch (err.code) {
    case '23505': return new AppError('A record with this value already exists', 409);
    case '23503': return new AppError('Related record does not exist', 400);
    case '23514': return new AppError('A value is outside the allowed range', 400);
    case '22P02': return new AppError('Invalid value format in request', 400);
    case '23502': return new AppError('A required field is missing', 400);
    default: return err;
  }
};


const errorHandler = (err, req, res, next) => {
  const error = normalizeError(err);
  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) console.error('[error]', err);

  const body = {
    success: false,
    message: statusCode >= 500 && process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message,
  };
  if (error.errors) body.errors = error.errors;
  if (process.env.NODE_ENV === 'development' && statusCode >= 500) body.stack = err.stack;

  res.status(statusCode).json(body);
};

export default errorHandler;
