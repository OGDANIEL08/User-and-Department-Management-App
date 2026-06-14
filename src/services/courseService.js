import { courses } from "../data/courses";

let courseList = [...courses];
let nextId = courseList.length + 1;

export const courseService = {
  async getAll({ page = 1, pageSize = 6, search = "" }) {
    const filtered = courseList.filter((course) =>
      [course.code, course.title]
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
    const newCourse = {
      id: nextId++,
      ...payload,
    };

    courseList.push(newCourse);

    return newCourse;
  },

  async update(id, payload) {
    courseList = courseList.map((course) =>
      course.id === id
        ? { ...course, ...payload }
        : course
    );

    return courseList.find(
      (course) => course.id === id
    );
  },

  async delete(id) {
    courseList = courseList.filter(
      (course) => course.id !== id
    );

    return true;
  },
};