import { departments } from "../data/department";

let departmentList = [...departments];
let nextId = departmentList.length + 1;

export const departmentService = {
  async getAll({search = ""}) {
      const filtered = departmentList.filter((dept) => 
        [dept.name, dept.faculty].join(" ").toLowerCase().includes(search.toLowerCase())
      );
      return {
        data: filtered,
        total: filtered.length
      };
  },

  async create(payload) {
    const newDept = {
      id: nextId++,
      ...payload,
    };

    departmentList.push(newDept);

    return newDept; //update table immediately
  },

  async update(id, payload) {
    departmentList = departmentList.map((dept) => 
      dept.id === id ? {...dept, ...payload} : dept
    );
    return departmentList.find((dept) => dept.id === id)
  },
   async delete(id) {
    departmentList = departmentList.filter(
      (dept) => dept.id !== id
    );

    return true;
  },

  async getAllList() {
    return [...departmentList];
  },
}

