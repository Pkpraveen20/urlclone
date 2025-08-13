import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import App from "../App";
import Home from "../pages/home";
import Redirect from "../pages/redirect";
import Login from "../pages/login";
import Link from "../sidebar/link";
import Qrlink from "../sidebar/qrLink";
import Analytics from "../sidebar/analystics";
import Campaigns from "../sidebar/campaiges";
import CustomDomin from "../sidebar/customDomin";
import Pages from "../sidebar/pages";
import Settings from "../sidebar/setting";

const rootRoute = createRootRoute({ component: App });

const loginRoute = createRoute({
  path: "/login",
  getParentRoute: () => rootRoute,
  component: Login,
});

const homeRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  component: Home,
});

const redirectRoute = createRoute({
  path: "/$shortCode",
  getParentRoute: () => rootRoute,
  component: Redirect,
});

const linkRoute = createRoute({
  path: "/links",
  getParentRoute: () => rootRoute,
  component: Link,
});
const analytics = createRoute({
  path: "/analytics",
  getParentRoute: () => rootRoute,
  component: Analytics,
});
const campaigns = createRoute({
  path: "/campaigns",
  getParentRoute: () => rootRoute,
  component: Campaigns,
});
const customdomin = createRoute({
  path: "/customdomin",
  getParentRoute: () => rootRoute,
  component: CustomDomin,
});
const pages = createRoute({
  path: "/pages",
  getParentRoute: () => rootRoute,
  component: Pages,
});
const setting = createRoute({
  path: "/setting",
  getParentRoute: () => rootRoute,
  component: Settings,
});
const qrRoute = createRoute({
  path: "/qrLink",
  getParentRoute: () => rootRoute,
  component: Qrlink,
});


export const router = createRouter({
  routeTree: rootRoute.addChildren([loginRoute, homeRoute, redirectRoute, linkRoute, qrRoute, analytics,campaigns, customdomin, pages, setting]),
});
