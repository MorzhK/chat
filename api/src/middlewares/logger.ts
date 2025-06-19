import { RequestHandler } from 'express';

const logger = (): RequestHandler => (req, res, next) => {
  next();
};

export default logger;
