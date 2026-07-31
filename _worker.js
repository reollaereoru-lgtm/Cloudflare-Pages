export default {
  async fetch(request) {
    const targetHost = "puke-1.vercel.app";
    const url = new URL(request.url);
    url.host = targetHost;
    const newReq = new Request(url, request);
    return fetch(newReq);
  },
};
