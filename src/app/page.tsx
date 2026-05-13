'use client'

import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { UserInfo,SessionProvider } from "./UserInfo";
import { useEffect } from "react";
import { trpcClient, trpcClientReact } from "../utils/api";

export default function Home() {

  const {data,isLoading} = trpcClientReact.hello.useQuery();

  return (
    <div className="h-screen flex justify-center items-center">
      <form className="w-full max-w-md flex flex-col gap-4">
        <h1 className="text-center text-2xl font-bold">Create App</h1>
        <Input name="name" placeholder="App Name"></Input>
        <Textarea 
          name="description"
          placeholder="Description"
        ></Textarea>
        <Button type="submit">Submit</Button>
        {data?.hello}
        {isLoading && "Loading..."}
      </form>
      <SessionProvider>
         <UserInfo/>
      </SessionProvider>
    </div>
  );
}
