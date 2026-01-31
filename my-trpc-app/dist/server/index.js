"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const trpc_1 = require("./trpc");
const zod_1 = require("zod");
const standalone_1 = require("@trpc/server/adapters/standalone");
const TodoTypes = zod_1.z.object({
    title: zod_1.z.string(),
    discription: zod_1.z.string()
});
const appRouter = (0, trpc_1.router)({
    SignUp: trpc_1.publicProcedure
        .input(zod_1.z.object({
        username: zod_1.z.string(),
        password: zod_1.z.string()
    }))
        .mutation((opts) => {
        const username = opts.input.username;
        const password = opts.input.password;
        // do email validation and authentication
        // put this in data base if not present already
        // create a jwt token and return token
        return {
            token: "1923i2orn",
        };
    }),
    createTodo: trpc_1.publicProcedure
        .input(zod_1.z.object({
        title: zod_1.z.string()
    }))
        .mutation((opts) => __awaiter(void 0, void 0, void 0, function* () {
        console.log(opts.ctx.username);
        // check if username exist then create a todo
        return {
            id: "1"
        };
    }))
});
const server = (0, standalone_1.createHTTPServer)({
    router: appRouter,
    createContext(opts) {
        let authHaeader = opts.req.headers["authorization"];
        console.log(authHaeader);
        // jwt verify
        return {
            username: "sfgrv"
        };
    }
});
server.listen(3000);
