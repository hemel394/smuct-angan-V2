export default function errorHandler(err, req, res, next) {
  let status = err.status || err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  if (err.name === 'CastError' || err.name === 'ValidationError' || err.code === 11000) status = 400;
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.message });
}
