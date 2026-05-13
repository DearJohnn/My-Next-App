import { createTRPCContext, serverCaller } from "@/src/utils/trpc";



export default async function Home() {
  const context = await createTRPCContext();
  const data = await serverCaller(context).hello();
  return (
    <div className="h-screen flex justify-center items-center">
      Dashboard {data.hello}
    </div>
  );
}
