import {createInsertSchema} from "drizzle-zod"
import { users } from "./schema"
import { z } from "zod"

export const createUserSchema = createInsertSchema(users,{
    email:z.string().email()
});