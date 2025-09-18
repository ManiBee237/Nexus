// src/api/studentsApi.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // <-- change if needed
});

// list students with query params
export async function fetchStudents({ page = 1, limit = 10, q = "", className = "", section = "" }) {
  const res = await api.get("/students", {
    params: { page, limit, q, class: className, section },
  });
  return res.data; // { data: [], total, page, pages }
}

export async function createStudent(payload) {
  const res = await api.post("/students", payload);
  return res.data;
}

export async function updateStudent(id, payload) {
  const res = await api.put(`/students/${id}`, payload);
  return res.data;
}

export async function deleteStudent(id) {
  const res = await api.delete(`/students/${id}`);
  return res.data;
}
