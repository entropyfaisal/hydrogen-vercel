import { WelcomeDialog } from "@/components/welcome-dialog";

export default function Home() {
  return (
    <>
      <WelcomeDialog />
      <h1 className="font-medium text-2xl">Data preparation</h1>
      <p className="text-md mt-4 font-normal">
        It stores and manages vectors used in search and recommendation
        operations and enables information retrieval.
      </p>
    </>
  );
}
