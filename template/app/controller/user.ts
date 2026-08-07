const { Controller } = require("@wyj-fe/web-admin");

module.exports = app => {
  const BaseController = Controller.Base(app);
  return class UserController extends BaseController {
    /**
     * 根据 id 获取用户详情
     * @param {object} ctx
     */
    async get(ctx) {
      const { proj_key: projKey } = ctx.request.headers;
      const { id } = ctx.request.query;
      const { user: userService } = app.service;
      const info = await userService.get({ projKey, id });

      this.success(ctx, info);
    }

    /**
     * 修改用户信息
     * @param ctx
     */
    async change(ctx) {
      // const { proj_key: projKey } = ctx.request.headers;
      const { user: userService } = app.service;
      const info = await userService.change(ctx.request.body);

      this.success(ctx, info);
    }

    /**
     * 修改用户信息
     * @param ctx
     */
    async delete(ctx) {
      const { proj_key: projKey } = ctx.request.headers;
      const { role } = ctx.request.body;
      const { user: userService } = app.service;
      const info = await userService.delete({ projKey, role });

      this.success(ctx, info);
    }

    async addUser(ctx) {
      const { proj_key: projKey } = ctx.request.headers;
      const { user: userService } = app.service;
      const info = await userService.addUser({ projKey, ...ctx.request.body });

      this.success(ctx, info);
    }

    /**
     * 条件筛选获取用户数据
     * @param {object} ctx
     */
    async getList(ctx) {
      const { proj_key: projKey } = ctx.request.headers;
      const { user: userService } = app.service;
      const userList = await userService.getList({ projKey, ...ctx.request.query });
      this.success(ctx, userList, { total: userList.length });
    }
  };
};
