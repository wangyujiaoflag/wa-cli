import type { Model } from "@wyj-fe/web-admin/types";

const config: Model = {
  mode: "dashboard",
  name: "教育系统",
  description: "教育系统基类",
  homePage: "/",
  menu: [
    {
      key: "user",
      name: "用户管理",
      menuType: "module",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/user",
        schema: {
          type: "object",
          properties: {
            role: {
              type: "string",
              label: "角色",
              searchOption: {
                compType: "select",
                default: "admin",
                clearable: true,
                enumList: [
                  {
                    key: "admin",
                    value: "admin",
                  },
                  {
                    key: "user",
                    value: "user",
                  },
                ],
              },
              tableOption: {},
              createFormOption: {
                compType: "select",
                enumList: [
                  {
                    key: "admin",
                    value: "admin",
                  },
                  {
                    key: "user",
                    value: "user",
                  },
                ],
                default: "user",
              },
              detailPanelOption: {},
              editFormOption: {
                compType: "select",
                enumList: [
                  {
                    key: "admin",
                    value: "admin",
                  },
                  {
                    key: "user",
                    value: "user",
                  },
                ],
                default: "user",
              },
            },
            id: {
              type: "string",
              label: "用户ID",
              searchOption: {
                compType: "input",
              },
              tableOption: {},
              createFormOption: {
                compType: "input",
                visible: false,
              },
              detailPanelOption: {},
              editFormOption: {
                compType: "input",
                visible: false,
              },
            },
            age: {
              type: "number",
              label: "年龄",
              minimum: 15,
              maximum: 70,
              searchOption: {
                compType: "inputNumber",
              },
              tableOption: {},
              createFormOption: {
                compType: "inputNumber",
                clearable: true,
                placeholder: "请输入年龄",
              },
              detailPanelOption: {},
              editFormOption: {
                compType: "inputNumber",
                clearable: true,
                placeholder: "请输入年龄",
              },
            },
            time: {
              type: "string",
              label: "在职时间",
              searchOption: {
                compType: "dateRange",
              },
            },
            time_start: {
              type: "string",
              label: "入职时间",
              tableOption: {},
              detailPanelOption: {},
            },
            time_end: {
              type: "string",
              label: "离职时间",
              tableOption: {},
              detailPanelOption: {},
            },
          },
        },
        searchConfig: {
          buttons: [
            {
              type: "primary",
              event: "search",
            },
            {
              event: "reset",
            },
          ],
        },
        tableConfig: {
          headerButtons: [
            {
              label: "新增",
              type: "primary",
              event: "showComponent",
              eventOption: {
                compName: "createForm",
              },
            },
          ],
          rowButtons: [
            {
              label: "详情",
              type: "primary",
              event: "showComponent",
              eventOption: {
                compName: "detailPanel",
              },
            },
            {
              label: "编辑",
              type: "warning",
              event: "showComponent",
              eventOption: {
                compName: "editForm",
              },
            },
            {
              label: "删除",
              type: "danger",
              event: "remove",
              eventOption: {
                params: {
                  role: "schema::role",
                },
              },
            },
          ],
        },
        componentConfig: {
          createForm: {
            title: "新增用户",
            saveBtnText: "提交",
          },
          detailPanel: {
            title: "查看详情",
            mainKey: "id",
          },
          editForm: {
            title: "编辑用户信息",
            saveBtnText: "更新",
            mainKey: "id",
          },
        },
      },
    },
    {
      key: "course",
      name: "课程管理",
      menuType: "module",
      moduleType: "iframe",
      iframeConfig: {
        path: "https://www.baidu.com/",
      },
    },
    {
      key: "second",
      name: "二级菜单",
      menuType: "group",
      subMenu: [
        {
          key: "child",
          name: "子集",
          menuType: "module",
          moduleType: "iframe",
          iframeConfig: {
            path: "https://www.baidu.com/",
          },
        },
      ],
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
                key: "python",
                name: "python",
                menuType: "module",
                moduleType: "custom",
                customConfig: {
                  path: "/source?sort=python",
                },
              },
              {
                key: "AI",
                name: "AI Agent",
                menuType: "group",
                subMenu: [
                  {
                    key: "RAG",
                    name: "RAG",
                    menuType: "module",
                    moduleType: "custom",
                    customConfig: {
                      path: "/source?sort=RAG",
                    },
                  },
                  {
                    key: "langchain",
                    name: "langchain",
                    menuType: "module",
                    moduleType: "custom",
                    customConfig: {
                      path: "/source?sort=langchain",
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  ],
};

module.exports = config;
