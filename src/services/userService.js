import { users } from "../data/users";

let userList = [...users];
let nextId = userList.length + 1;

const delay = () =>
  new Promise((resolve) => setTimeout(resolve, 300));

export const userService = {
  async getAll({ page = 1, pageSize = 6, search = "" }) {
    await delay();

    const filtered = userList.filter((user) =>
      [user.name, user.email, user.role]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return {
      data: filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
      ),
      total: filtered.length,
    };
  },

  async create(payload) {
    await delay();

    const exists = userList.find(
      (u) => u.email === payload.email
    );

    if (exists) {
      throw new Error("Email already exists");
    }

    const newUser = {
      id: nextId++,
      ...payload,
    };

    userList.push(newUser);

    return newUser;
  },

  async update(id, payload) {
    await delay();

    userList = userList.map((user) =>
      user.id === id ? { ...user, ...payload } : user
    );

    return userList.find((u) => u.id === id);
  },

  async delete(id) {
    await delay();

    userList = userList.filter(
      (user) => user.id !== id
    );

    return true;
  },

  async getAllList() {
    return [...userList];
  },
};