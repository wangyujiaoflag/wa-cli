import type { Model } from "@wyj-fe/web-admin/types";

const config: Model = {
  mode: "dashboard",
  name: "慕课",
  description: "慕课官方网站",
  homePage: "?proj_key=mook&key=source",
  menu: [
    {
      key: "game",
      name: "边玩边学",
      menuType: "module",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/game",
        schema: {
          type: "object",
          properties: {
            enter: {
              type: "string",
              label: "进入游戏",
            },
          },
        },
      },
    },
    {
      key: "source",
      name: "课程资料",
      menuType: "module",
      moduleType: "side",
      sideConfig: {
        menu: [
          {
            key: "program",
            name: "编程",
            menuType: "group",
            subMenu: [
              {
                key: "web",
                name: "前端",
                menuType: "module",
                moduleType: "custom",
                customConfig: {
                  path: "/source?sort=web",
                },
              },
            ],
          },
        ],
      },
    },
  ],
};

module.exports = config;
