module.exports = app => {
  // 业务全局中间件，在框架内置中间件之后注册
  // 例如：app.use(async (ctx, next) => { ... await next(); });
  // 例如：app.use(app.middlewares.xxx);
};
