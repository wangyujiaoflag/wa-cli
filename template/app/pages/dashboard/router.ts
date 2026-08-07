export default function dashboardRouteConfig({ routes, sideRoutes }) {
  routes.push({
    path: "/view/dashboard/source",
    component: () => import("./source/source.vue"),
  });

  sideRoutes.push({
    path: "source",
    component: () => import("./source/source.vue"),
  });
}
