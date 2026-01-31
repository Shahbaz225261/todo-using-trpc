import { createTRPCClient,httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../server";


const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000',
      async headers(){
        return {
          authorization:"Brarer 123",
        }
      }
    }),
  ],
});


async function main(){
    let resOfSignup = await trpc.SignUp.mutate({
      username:"Shahbaz",
      password:"op[wkfm",
    })
    console.log(resOfSignup.token);

    let resofcreatetodo = await trpc.createTodo.mutate({
      title:"Roxx",
    })

    console.log(resofcreatetodo.id)
}

main(); 