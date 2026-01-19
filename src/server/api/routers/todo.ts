import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

// Mocked DB
interface Todo {
  id: string;
  todo: string;
}
const todos: Todo[] = [
  {
    id: '1',
    todo: "Learn tRPC",
  },
  {
    id: '2',
    todo: "My second post",
  }
];

export const todoRouter = createTRPCRouter({
//   hello: publicProcedure
//     .input(z.object({ text: z.string() }))
//     .query(({ input }) => {
//       return {
//         greeting: `Hello ${input.text}`,
//       };
//     }),

  create: publicProcedure
    .input(z.object({ todo: z.string().min(1) }))
    .mutation(async ({ input }) => {
        const timestamp = Date.now().toString(); 
        const randomNumber = Math.floor(Math.random() * 1000000);
         const uniqueId = timestamp + randomNumber.toString().padStart(6, '0');


      const todo: Todo = {
        // random id
        id: uniqueId,
        todo: input.todo,
        };
      todos.push(todo);
      return todo;
    }),
  getAllTodos: publicProcedure.query(() => {
    return todos;
  }),
  getLatest: publicProcedure.query(() => {
    return todos.at(-1) ?? null;
  }),
  remove: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const index = todos.findIndex((todo) => todo.id === input.id);
      if (index !== -1) {
        const [removedTodo] = todos.splice(index, 1);
        return removedTodo;
      }
      throw new Error("Todo not found");
    }),
});
