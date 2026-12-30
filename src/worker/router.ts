import { and, desc, eq, gte } from "drizzle-orm";
import { z } from "zod";
import { GAME_VERSIONS, type GameVersion } from "~/gameVersion";
import { ranking } from "./db/schema";
import { startOfTodayInJst } from "./startOfTodayInJst";
import { publicProcedure, router } from "./trpc";

// 1 秒 20 回を 10 秒続けても平均 4 万円弱なので、余裕を見て 10 万円まで
const MAX_SCORE = 100_000;

const versionSchema = z.custom<GameVersion>((value) =>
  GAME_VERSIONS.some((version) => version === value),
);
const rankingInput = z.object({ version: versionSchema });

export const appRouter = router({
  ranking: router({
    getAllRanking: publicProcedure
      .input(rankingInput)
      .query(({ ctx, input }) => {
        return ctx.db
          .select()
          .from(ranking)
          .where(eq(ranking.version, input.version))
          .orderBy(desc(ranking.score))
          .limit(100);
      }),

    getTopFiveRanking: publicProcedure
      .input(rankingInput)
      .query(({ ctx, input }) => {
        const todayStart = startOfTodayInJst();
        return ctx.db
          .select()
          .from(ranking)
          .where(
            and(
              eq(ranking.version, input.version),
              gte(ranking.created_at, todayStart),
            ),
          )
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
          version: versionSchema,
        }),
      )
      .mutation(async ({ ctx, input }) => {
        await ctx.db.insert(ranking).values(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
