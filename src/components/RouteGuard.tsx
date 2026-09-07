"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/resources";
import NotFound from "@/app/not-found";

interface RouteGuardProps {
  children: React.ReactNode;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const pathname = usePathname();

  if (!pathname) {
    return <>{children}</>;
  }

  if (pathname in routes && !routes[pathname as keyof typeof routes]) {
    return <NotFound />;
  }

  const dynamicRoutes = ["/blog", "/work"] as const;
  for (const route of dynamicRoutes) {
    if (pathname.startsWith(route)) {
      return routes[route] ? <>{children}</> : <NotFound />;
    }
  }

  if (!(pathname in routes)) {
    return <NotFound />;
  }

  return <>{children}</>;
};

export { RouteGuard };
