import { Link } from "react-router";

const steps = [
  {
    src: "/image/howtoplay1.png",
    text: "「ゲーム開始」を押そう。その日の上位5人が、上のランキングに載ります。",
  },
  {
    src: "/image/howtoplay2.png",
    text: "画面が切り替わり、3秒間のカウントダウンが始まります。",
  },
  {
    src: "/image/howtoplay3.png",
    text: "10秒間、ポチ袋を連打！両手でも叩けます。たくさんのお年玉をもらおう！",
  },
];

export const HowToPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center bg-k-light-white px-6 py-10">
      <h1 className="mb-10 text-3xl font-bold text-k-light-red">遊び方説明</h1>
      <ol className="flex w-full max-w-md flex-col gap-12">
        {steps.map((step) => (
          <li
            key={step.src}
            className="flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm"
          >
            <img
              src={step.src}
              alt=""
              className="mb-6 h-48 w-48 object-contain"
            />
            <p className="leading-relaxed font-medium text-gray-700">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
      <Link
        to="/choice"
        className="mt-12 rounded-full bg-gray-200 px-8 py-3 font-bold text-gray-600 transition hover:bg-gray-300"
      >
        戻る
      </Link>
    </div>
  );
};
