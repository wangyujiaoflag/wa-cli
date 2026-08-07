import type { Model } from "@wyj-fe/web-admin/types";

const config: Model = {
  mode: "dashboard",
  name: "好未来",
  description: "好未来官方网站",
  homePage: "?proj_key=haoweilai&key=user",
  menu: [
    {
      key: "introduce",
      name: "关于我们",
      menuType: "module",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/introduce",
        schema: {
          type: "object",
          properties: {
            join: {
              type: "string",
              label: "加入我们",
            },
            address: {
              type: "string",
              label: "地址",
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
                key: "java",
                name: "java",
                menuType: "module",
                moduleType: "custom",
                customConfig: {
                  path: "/source?sort=java",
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
