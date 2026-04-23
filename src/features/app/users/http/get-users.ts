import axios from "axios";

import { userSchema, type User } from "../schemas/user.schema";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export async function getUsers(): Promise<User> {
  const { data } = await api.get<unknown>("/users");
  const parsed = userSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error("Invalid users response from API");
  }

  return parsed.data;
}
