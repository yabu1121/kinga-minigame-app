import { useState } from "react";
import { toast } from "sonner";

const SITE_URL = "https://kinga.y4bu.net/";

type Props = {
  label: string;
  // 渡すと、金額入りの文で共有する
  score?: number;
};

export const Share = ({ label, score }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const message =
    score === undefined
      ? "君もkingaで遊ぼう!!\nアソバナイと新年が始まらないアプリ！"
      : `kinga!!で${score.toLocaleString()}円のお年玉をもらうことができました！\nアソバナイと新年が始まらないアプリ！`;
  const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(`${message}\n#お年玉ゲーム #kinga`)}&url=${encodeURIComponent(SITE_URL)}`;
  const lineUrl = `https://line.me/R/msg/text/?${encodeURIComponent(`${message}\n${SITE_URL}`)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      toast.success("リンクをコピーしました！");
    } catch {
      toast.error("コピーできませんでした");
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-full bg-k-green px-6 py-2 font-bold text-k-dark-white transition-transform hover:scale-105"
      >
        {label}
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="relative flex w-[85%] max-w-sm flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center font-bold">
            <button
              aria-label="閉じる"
              onClick={() => setIsOpen(false)}
              className="absolute -top-4 -right-4 h-10 w-10 rounded-full bg-k-brown text-white shadow-lg"
            >
              ×
            </button>
            <h2 className="mb-2 text-xl">{label}</h2>
            <a
              href={xUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-xl bg-black py-3 text-white"
            >
              X (Twitter) で自慢する
            </a>
            <a
              href={lineUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-xl bg-[#06C755] py-3 text-white"
            >
              LINE で自慢する
            </a>
            <button
              onClick={copyLink}
              className="w-full rounded-xl bg-gray-200 py-3 text-gray-700"
            >
              リンクをコピーする
            </button>
          </div>
        </div>
      )}
    </>
  );
};
