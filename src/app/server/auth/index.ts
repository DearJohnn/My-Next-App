import { AuthOptions ,getServerSession as nextAuthGetServerSession} from "next-auth"
import GitlabProvider from "next-auth/providers/gitlab";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/src/db";

export const authOptions:AuthOptions = {
  adapter:DrizzleAdapter(db),
  // Configure one or more authentication providers
  providers: [
    // ...add more providers here
    GitlabProvider({
      clientId: "2f30c14aace6b73253fc62b39ef3f5ea49e332d2811915e26c97f2f7a2ca41f3",
      clientSecret: "gloas-ae32c4994ce7c7062b3ea25b5c31e3e6746acca8d7a41369317ceca780d1c5d4"
    })
  ],
}

export function getServerSession(){
    return nextAuthGetServerSession(authOptions)
}