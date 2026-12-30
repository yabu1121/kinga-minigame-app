import { desc, gte } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";
import { ranking } from "~/db/schema";
import z from "zod";
import { startOfTodayInJst } from "~/server/startOfTodayInJst";

// 1 秒 20 回を 10 秒続けても平均 4 万円弱なので、余裕を見て 10 万円まで
const MAX_SCORE = 100_000;

export const RankingRouter = router({
  
  getAllRanking: publicProcedure.query(async ({ ctx }) => {
    const { db } = ctx;
    return await db
      .select()
      .from(ranking)
      .orderBy(desc(ranking.score))
      .limit(100);
  }),

  getTopFiveRanking: publicProcedure.query( async ({ ctx }) => {
    const { db } = ctx;
    const todayStart = startOfTodayInJst();
    return await db
      .select()
      .from(ranking)
      .where(gte(ranking.created_at, todayStart))
      .orderBy(desc(ranking.score))
      .limit(5);
  }),

  postScore: publicProcedure
  .input(
    z.object({
      name: z.string().min(1, "名前を入力してください").max(10, "名前は10文字までです"),
      score: z.number().nonnegative().max(MAX_SCORE), // nonnegative: 非負
    })
  )
  .mutation( async ({ctx, input}) => {
    const { db } = ctx;
    await db
    .insert(ranking)
    .values({
      name: input.name,
      score: input.score,
    });
    return { success: true, message: "ランキングに登録しました。"}
  })
});