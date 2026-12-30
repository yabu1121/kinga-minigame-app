import { desc, gte } from "drizzle-orm";
import { z } from "zod";
import { startOfTodayInJst } from "~/server/startOfTodayInJst";
import { ranking } from "./db/schema";
import { publicProcedure, router } from "./trpc";

// 1 秒 20 回を 10 秒続けても平均 4 万円弱なので、余裕を見て 10 万円まで
const MAX_SCORE = 100_000;

export const appRouter = router({
  ranking: router({
    getAllRanking: publicProcedure.query(({ ctx }) => {
      return ctx.db
        .select()
        .from(ranking)
        .orderBy(desc(ranking.score))
        .limit(100);
    }),

    getTopFiveRanking: publicProcedure.query(({ ctx }) => {
      const todayStart = startOfTodayInJst();
      return ctx.db
        .select()
        .from(ranking)
        .where(gte(ranking.created_at, todayStart))
        .orderBy(desc(ranking.score))
        .limit(5);
    }),

    postScore: publicProcedure
      .input(
        z.object({
          name: z
            .string()
            .min(1, "名前を入力してください")
            .max(10, "名前は10文字までです"),
          score: z.number().int().nonnegative().max(MAX_SCORE),
        }),
      )
      .mutation(async ({ ctx, input }) => {
        await ctx.db.insert(ranking).values(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
