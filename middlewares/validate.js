module.exports = (schema) => {
  return async (req, res, next) => {
    try {
      const data = ['POST', 'PUT', 'PATCH'].includes(req.method) ? req.body : req.query;
      await schema.validateAsync(data, { abortEarly: false, stripUnknown: true });
      next();
    } catch (err) {
      err.status = 400;
      next(err);
    }
  };
};
