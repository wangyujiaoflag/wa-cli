// prettier-ignore
module.exports = (app, router) => {
  const { user: userController } = app.controller;

  router.get("/api/user", userController.get.bind(userController));
  router.get(
    "/api/user/list",
    userController.getList.bind(userController),
  );
  router.put("/api/user", userController.change.bind(userController));
  router.delete("/api/user", userController.delete.bind(userController));
  router.post("/api/user", userController.addUser.bind(userController));
};
