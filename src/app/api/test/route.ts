import { updateUserSchema } from "@/src/db/vaildate-schema";
import { NextRequest, NextResponse } from "next/server";


export function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams;
    // const name = query.get('name');
    const email = query.get('email');
    const id = query.get("id");

    // try {
    //     const result = inputSchema.parse({
    //         name, email
    //     })
    //     return NextResponse.json(result);
    // } catch (err: any) {
    //     return NextResponse.json({
    //         error: err.message
    //     })
    // }

    const result = updateUserSchema.safeParse({
            email,id
    });

    if(result.success){
        return NextResponse.json(result.data)
    }else{
        console.error(result.error);
       return NextResponse.json({error: result.error.message})
    }

    
}

