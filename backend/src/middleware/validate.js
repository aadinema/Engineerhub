export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  })

  if (!result.success) {
    return next({
      statusCode: 400,
      message: result.error.issues[0]?.message || 'Invalid request payload',
    })
  }

  req.validated = result.data
  return next()
}
