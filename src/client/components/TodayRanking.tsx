import { CURRENT_VERSION } from "~/gameVersion";
import { api } from "../api";

export const TodayRanking = () => {
  const { data, error } = api.ranking.getTopFiveRanking.useQuery({
    version: CURRENT_VERSION,
  });

  if (error) {
    return <p className="py-10 text-center">ランキングを読み込めませんでした</p>;
  }
  if (!data) {
    return <p className="py-10 text-center">読み込み中...</p>;
  }
  if (data.length === 0) {
    return <p className="py-10 text-center">今日はまだ誰もいません</p>;
  }

  return (
    <table className="w-full overflow-hidden rounded-lg text-center text-sm text-k-light-black">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-2 py-2">順位</th>
          <th className="px-2 py-2">名前</th>
          <th className="px-2 py-2">金額</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {data.map((item, index) => (
          <tr key={item.id}>
            <td className="px-2 py-2 font-bold">{index + 1}位</td>
            <td className="px-2 py-2">{item.name}</td>
            <td className="px-2 py-2">¥{item.score.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
