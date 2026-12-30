import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "~/worker/router";

export const api = createTRPCReact<AppRouter>();
