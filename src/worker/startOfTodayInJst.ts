const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

// サーバーの時刻は UTC なので、日本時間の 0 時を自分で求める
export const startOfTodayInJst = (now: Date = new Date()): Date => {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  jst.setUTCHours(0, 0, 0, 0);
  return new Date(jst.getTime() - JST_OFFSET_MS);
};
