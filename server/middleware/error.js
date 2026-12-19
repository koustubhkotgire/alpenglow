export const notFound = (req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });

// Central error handler: turns Mongoose/JWT/custom errors into clean JSON responses.
export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Server error';

  if (err.name === 'CastError') { status = 400; message = 'Invalid id'; }
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  if (err.code === 11000) {
    status = 409;
    message = err.keyPattern?.mobile ? 'That mobile number is already registered' : 'That email is already registered';
  }
  if (status === 500) console.error(err);

  res.status(status).json({ message });
};
