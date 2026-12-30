import { Link } from "react-router";
import { Share } from "../components/Share";

export const SharePage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-k-dark-white p-6">
      <div className="w-full max-w-md rounded border-2 border-k-yellow bg-k-white p-10 text-center shadow-xl">
        <h2 className="mb-4 text-2xl font-black text-k-red">登録完了</h2>
        <p className="mb-8 leading-relaxed font-bold text-k-light-black">
          あなたの名前が
          <br />
          ランキングに登録されました！
        </p>
        <Share label="友達にもKingaを共有する" />
        <div className="mt-8 flex flex-col gap-4 font-black sm:flex-row">
          <Link
            to="/game"
            className="flex-1 rounded-xl bg-k-red px-6 py-3 text-k-white shadow-md transition-all hover:bg-k-dark-red active:scale-95"
          >
            もう一度遊ぶ
          </Link>
          <Link
            to="/"
            className="flex-1 rounded-xl border-2 border-k-brown px-6 py-3 text-k-brown transition-all hover:bg-k-brown hover:text-k-white active:scale-95"
          >
            Top へ
          </Link>
        </div>
      </div>
      <img src="/image/kadomatu.png" alt="" className="mt-6 w-40" />
    </div>
  );
};
