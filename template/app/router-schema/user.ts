module.exports = {
  "/api/user": {
    get: {
      query: {
        type: "object",
        properties: {
          proj_key: {
            type: "string",
          },
        },
        required: ["id"],
      },
    },
    put: {
      body: {
        type: "object",
        properties: {
          id: {
            type: "string",
          },
          age: {
            type: "number",
          },
          role: {
            type: "string",
          },
          time_start: {
            type: "string",
          },
          time_end: {
            type: "string",
          },
        },
        required: ["id"],
      },
    },
    delete: {
      body: {
        type: "object",
        properties: {
          role: {
            type: "string",
          },
        },
        required: ["role"],
      },
    },
    post: {
      body: {
        type: "object",
        properties: {
          age: {
            type: "number",
          },
          role: {
            type: "string",
          },
          time_start: {
            type: "string",
          },
          time_end: {
            type: "string",
          },
        },
        required: ["role"],
      },
    },
  },
  "/api/user/list": {
    get: {
      query: {
        type: "object",
        properties: {
          proj_key: {
            type: "string",
          },
          role: {
            type: "string",
          },
          id: {
            type: "string",
          },
          age: {
            type: "number",
          },
          time_start: {
            type: "string",
          },
          time_end: {
            type: "string",
          },
        },
      },
    },
  },
};
