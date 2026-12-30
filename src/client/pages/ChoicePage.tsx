import { Link } from "react-router";
import { CURRENT_VERSION } from "~/gameVersion";
import { useSoundStore } from "~/store/useSoundStore";
import { TodayRanking } from "../components/TodayRanking";

const subLinkClass =
  "flex items-center justify-center rounded-xl bg-k-brown px-4 py-3 font-bold text-k-light-white transition-colors hover:bg-k-light-black";

export const ChoicePage = () => {
  const { isOn, setIsOn } = useSoundStore();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-k-dark-white p-4">
      <img src="/image/fuji.png" alt="" className="-mb-3 w-32" />
      <div className="w-full max-w-lg overflow-hidden rounded-[2.5rem] border-b-8 border-k-brown/20 bg-k-white shadow-2xl">
        <div className="border-b-2 border-dashed border-k-brown/10 bg-k-light-white p-6">
          <h2 className="flex items-center justify-center gap-2 text-lg font-black text-k-brown">
            <span className="text-k-red">◆</span>
            {CURRENT_VERSION}年 お年玉ランキング
            <span className="text-k-red">◆</span>
          </h2>
          <p className="mb-3 text-center text-sm text-k-brown">今日の上位5人</p>
          <div className="min-h-50 rounded-2xl bg-white p-4 shadow-inner">
            <TodayRanking />
          </div>
        </div>

        <div className="space-y-4 p-8">
          <Link
            to="/game"
            className="flex w-full items-center justify-center rounded-2xl bg-k-red py-5 text-2xl font-black tracking-[0.3em] text-k-yellow shadow-lg transition-all hover:bg-k-dark-red active:scale-95"
          >
            ゲーム開始
          </Link>
          <Link
            to="/custom"
            className="flex w-full flex-col items-center rounded-2xl bg-k-green py-3 font-bold text-k-dark-white shadow-lg transition-all active:scale-95"
          >
            <span className="text-xl font-black">カスタムモード</span>
            <span className="text-sm">連打で本当のお年玉を決める</span>
          </Link>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link to="/ranking" className={subLinkClass}>
              ランキングをもっと見る
            </Link>
            <Link to="/howto" className={subLinkClass}>
              遊び方
            </Link>
          </div>
          <button
            onClick={() => setIsOn(!isOn)}
            className="block w-full text-center text-sm font-bold text-k-brown"
          >
            音：{isOn ? "あり" : "なし"}（押すと切り替え）
          </button>
        </div>
      </div>
    </div>
  );
};
