export async function onRequest(context) {
  const incomingUrl = new URL(context.request.url);
  const upstreamUrl = new URL(
    incomingUrl.pathname + incomingUrl.search,
    "https://bharat-business-all.firebaseapp.com"
  );

  const upstreamRequest = new Request(upstreamUrl.toString(), context.request);
  return fetch(upstreamRequest, { redirect: "manual" });
}
