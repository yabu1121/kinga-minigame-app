import { Link } from "react-router";

export const TopPage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 bg-green-500 px-4 py-16">
      <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
        Kinga!!
      </h1>
      <p className="font-semibold text-white">
        -
        <span className="animate-typing">
          アソバナイと新年が始まらないアプリ
        </span>
        -
      </p>
      <Link
        to="/choice"
        className="rounded bg-black px-4 py-2 text-white transition-colors hover:bg-red-800"
      >
        始める
      </Link>
    </main>
  );
};
