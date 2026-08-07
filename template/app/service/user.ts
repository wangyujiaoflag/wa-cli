import { randomUUID } from "node:crypto";
const { Service } = require("@wyj-fe/web-admin");

module.exports = app => {
  const BaseService = Service.Base(app);
  const list = [
    {
      role: "admin",
      id: randomUUID(),
      age: 16,
      time_start: "2020-07-16",
      time_end: "2026-09-16",
    },
    {
      role: "admin1",
      id: randomUUID(),
      age: 45,
      time_start: "2023-05-16",
      time_end: "2026-09-16",
    },
    {
      role: "admin2",
      id: randomUUID(),
      age: 23,
      time_start: "2025-07-16",
      time_end: "2026-09-16",
    },
    {
      role: "user",
      id: randomUUID(),
      age: 16,
      time_start: "2023-07-16",
      time_end: "2026-09-16",
    },
    {
      role: "zhangsan",
      id: randomUUID(),
      age: 30,
      time_start: "2025-08-16",
      time_end: "2026-09-16",
    },
  ];

  function findTarget(list, key, value, compare) {
    const compareMap = {
      "=": item => item[key] == value,
      "<=": item => new Date(item[key]) <= new Date(value),
      ">=": item => new Date(item[key]) >= new Date(value),
      includes: item => item[key].includes(value),
    };

    return list.filter(item => compareMap[compare]?.(item) ?? false);
  }
  /**
   * 根据 projKey 获取项目配置
   */
  return class UserService extends BaseService {
    async get({ projKey, id }: { projKey: string; id: string }) {
      return list.find(item => item.id == id);
    }

    async change({ id, ...otherParams }: Record<string, any>) {
      const index = list.findIndex(item => item.id == id);
      list[index] = {
        ...list[index],
        ...otherParams,
      } as any;
      return {
        id,
        update_time: new Date(),
      };
    }

    async delete({ role }: Record<string, any>) {
      const index = list.findIndex(item => item.role == role);
      const id = list[index]?.id;
      list.splice(index, 1);
      return {
        id,
      };
    }

    async addUser(userInfo: Record<string, any>) {
      const info: any = {
        ...userInfo,
        id: randomUUID(),
      };
      list.push(info);
      return {
        id: info.id,
      };
    }

    /**
     * 获取统一模型下的项目列表 如果无 projKey 就取全量
     * @param {object} param0
     * @returns
     */
    async getList({ projKey, ...otherParams }: Record<string, any>) {
      const { role, id, age, time_start, time_end } = otherParams;
      let temp = list;
      if (role) {
        temp = findTarget(temp, "role", role, "includes");
      }
      if (id) {
        temp = findTarget(temp, "id", id, "includes");
      }
      if (age) {
        temp = findTarget(temp, "age", age, "=");
      }
      if (time_start) {
        temp = findTarget(temp, "time_start", time_start, ">=");
      }
      if (time_end) {
        temp = findTarget(temp, "time_end", time_end, "<=");
      }

      return temp;
    }
  };
};
