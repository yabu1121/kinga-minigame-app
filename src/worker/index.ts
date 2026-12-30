// /api/* だけがここに来る。画面のファイルは Cloudflare が直接返す
export default {
  fetch(): Response {
    return new Response("Not Found", { status: 404 });
  },
};
