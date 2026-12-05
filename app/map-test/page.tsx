import NaverMap from "./naver-map";

export const metadata = {
  title: "Naver Maps test",
};

export default function MapTestPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-8">
      <h1 className="text-2xl font-semibold">Naver Maps JS API test</h1>
      <NaverMap />
    </main>
  );
}
