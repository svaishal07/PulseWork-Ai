import multer from 'multer';

export function errorHandler(err, _req, res, _next) {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File must be 5 MB or smaller' });
  if (err?.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err?.name === 'CastError') return res.status(400).json({ message: 'Invalid resource ID' });
  if (err?.code === 11000) return res.status(409).json({ message: 'Resource already exists' });
  console.error(err);
  res.status(500).json({ message: 'Unexpected server error' });
}
