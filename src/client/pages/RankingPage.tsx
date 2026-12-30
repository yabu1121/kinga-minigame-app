import { Link } from "react-router";
import { CURRENT_VERSION } from "~/gameVersion";
import { api } from "../api";

const getMedalClass = (index: number) => {
  if (index === 0) return "bg-k-yellow text-k-brown";
  if (index === 1) return "bg-slate-300 text-slate-700";
  if (index === 2) return "bg-orange-300 text-orange-900";
  return "border border-k-brown/20 text-k-brown";
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

const RankingList = () => {
  const { data, error } = api.ranking.getAllRanking.useQuery({
    version: CURRENT_VERSION,
  });

  if (error) {
    return <p className="p-10 text-center">ランキングを読み込めませんでした</p>;
  }
  if (!data) {
    return <p className="p-10 text-center">読み込み中...</p>;
  }
  if (data.length === 0) {
    return <p className="p-10 text-center">まだ誰もいません</p>;
  }

  return (
    <ol className="divide-y divide-k-brown/10">
      {data.map((item, index) => (
        <li key={item.id} className="flex items-center gap-3 p-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-black ${getMedalClass(index)}`}
          >
            {index + 1}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold sm:text-base text-k-light-black">
              {item.name}
            </span>
            <span className="text-xs text-k-brown/60">
              {formatDate(item.created_at)}
            </span>
          </span>
          <span className="text-lg font-black text-k-red">
            {item.score.toLocaleString()}
            <span className="ml-1 text-xs text-k-brown">円</span>
          </span>
        </li>
      ))}
    </ol>
  );
};

export const RankingPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center bg-k-dark-white px-4 pt-10 pb-28">
      <h1 className="mb-6 text-2xl font-black text-k-brown">
        🏮 {CURRENT_VERSION}年 お年玉ランキング 🏮
      </h1>
      <div className="w-full max-w-xl rounded-4xl border-2 border-k-brown bg-k-white p-2 shadow-xl">
        <RankingList />
      </div>
      <Link
        to="/choice"
        className="fixed bottom-8 rounded-full bg-k-brown px-8 py-3 font-bold text-k-light-white shadow-lg transition-all hover:bg-k-light-black active:scale-95"
      >
        戻る
      </Link>
    </div>
  );
};
