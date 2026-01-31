import { publicProcedure, router } from "./trpc";
import {number, string, z} from 'zod';
import { createHTTPServer } from '@trpc/server/adapters/standalone';

const TodoTypes = z.object({
    title : z.string(),
    discription : z.string()
})



const appRouter  = router({
    SignUp: publicProcedure
            .input(z.object({
                username: z.string(),
                password:z.string()
            }))
            .mutation((opts)=>{
                const username = opts.input.username;
                const password = opts.input.password;

                // do email validation and authentication
                // put this in data base if not present already

                // create a jwt token and return token
                return{
                    token :"1923i2orn",
                }
            }),

    createTodo: publicProcedure
            .input(z.object({
                title:z.string()
            }))
            .output(z.object({
                id:z.string()
            }))
            .mutation(async(opts)=>{
                console.log(opts.ctx.username)
                // check if username exist then create a todo
                return {
                    id:"1"
                }
            })
})


const server = createHTTPServer({
    router: appRouter,
    createContext(opts){
        let authHaeader = opts.req.headers["authorization"];
        console.log(authHaeader);
        // jwt verify
        return{
            username:"sfgrv"
        }
    }
})

server.listen(3000);
export type AppRouter = typeof appRouter;
