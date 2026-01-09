import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center gap-2 p-24">
      <h1 className="font-bold text-3xl">Docs Started</h1>
      <p>
        You can open{" "}
        <Link className="font-medium underline" href="/docs">
          /docs
        </Link>{" "}
        and see the documentation.
      </p>
    </main>
  );
}
