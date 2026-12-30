import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { CURRENT_VERSION } from "~/gameVersion";
import { useGameStore } from "~/store/useGameStore";
import { api } from "../api";
import { Share } from "../components/Share";

const backLinkClass = "text-sm font-bold text-k-brown hover:text-k-red";

export const ResultPage = () => {
  const navigate = useNavigate();
  const score = useGameStore((state) => state.score);
  const [name, setName] = useState("");

  const postScore = api.ranking.postScore.useMutation({
    onSuccess: () => navigate("/game/share"),
    onError: () =>
      toast.error("登録できませんでした。もう一度押してください"),
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error("名前を入力してください");
      return;
    }
    postScore.mutate({ name: trimmed, score, version: CURRENT_VERSION });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-k-light-white p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border-4 border-k-brown bg-k-white text-center shadow-2xl">
        <h1 className="bg-k-red py-6 text-2xl font-black tracking-[0.2em] text-k-yellow">
          結果
        </h1>

        <div className="py-10 text-k-light-black">
          <p className="mb-2 text-sm font-bold">獲得金額</p>
          <p className="text-6xl font-black tracking-tighter italic">
            <span className="text-3xl text-k-red">¥</span>
            {score.toLocaleString()}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 px-8 pb-10">
          <label className="block space-y-2 text-left text-sm font-bold text-k-brown">
            <span>
              <span className="text-k-red">◆</span> ユーザー名
            </span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="お名前（10文字まで）"
              maxLength={10}
              disabled={postScore.isPending}
              className="w-full rounded-lg border-2 border-k-brown/20 bg-k-dark-white px-4 py-3 text-base font-normal text-k-black outline-none focus:border-k-red"
            />
          </label>
          <button
            disabled={postScore.isPending}
            className="w-full rounded-full border-b-4 border-k-dark-red bg-k-red py-4 font-bold text-k-yellow shadow-lg transition-all hover:bg-k-dark-red active:scale-95 disabled:bg-k-light-black/50"
          >
            {postScore.isPending ? "登録中..." : "ランキングに載せる"}
          </button>
        </form>

        <div className="flex flex-col items-center gap-4 border-t-2 border-dashed border-k-brown/30 bg-k-dark-white p-6">
          <Share label="結果を自慢しよう!" score={score} />
          <Link to="/game" className={backLinkClass}>
            ← 最初から遊ぶ
          </Link>
          <Link to="/" className={backLinkClass}>
            ← topに戻る
          </Link>
        </div>
      </div>
    </div>
  );
};
