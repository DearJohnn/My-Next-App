
import { NextRequest, NextResponse } from "next/server";
import {fetchRequestHandler} from "@trpc/server/adapters/fetch"
import { createTRPCContext, testRouter } from "@/src/utils/trpc";
import { getServerSession } from "@/src/app/server/auth";

const handler = (request:NextRequest) =>{
        return fetchRequestHandler({
            endpoint:'/api/trpc',
            req:request,
            router:testRouter,
            createContext:createTRPCContext
        })
}

export {handler as GET,handler as POST};