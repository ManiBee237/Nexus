// src/pages/StudentsList.jsx
import React from "react";
import {
  fetchStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../../api/studentApi";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const initialForm = {
  name: "",
  email: "",
  class: "",
  section: "",
  rollNo: "",
  phone: "",
};

export default function StudentsList() {
  // filters
  const [q, setQ] = React.useState("");
  const [className, setClassName] = React.useState("");
  const [section, setSection] = React.useState("");

  // pagination
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(10);

  // data
  const [rows, setRows] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const [pages, setPages] = React.useState(1);
  const [loading, setLoading] = React.useState(false);

  // modals
  const [showForm, setShowForm] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState(initialForm);
  const [saving, setSaving] = React.useState(false);

  const [confirmId, setConfirmId] = React.useState(null);
  const [deleting, setDeleting] = React.useState(false);

  // fetch data
  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchStudents({ page, limit, q, className, section });
      setRows(res.data || []);
      setTotal(res.total || 0);
      setPages(res.pages || 1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [page, limit, q, className, section]);

  React.useEffect(() => {
    load();
  }, [load]);

  // handlers
  const onOpenCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const onOpenEdit = (row) => {
    setEditing(row._id);
    setForm({
      name: row.name || "",
      email: row.email || "",
      class: row.class || "",
      section: row.section || "",
      rollNo: row.rollNo || "",
      phone: row.phone || "",
    });
    setShowForm(true);
  };

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateStudent(editing, form);
      } else {
        await createStudent(form);
      }
      setShowForm(false);
      setEditing(null);
      setForm(initialForm);
      load();
    } catch (e) {
      console.error(e);
      alert("Save failed. Check console.");
    } finally {
      setSaving(false);
    }
  };

  const onConfirmDelete = async () => {
    if (!confirmId) return;
    setDeleting(true);
    try {
      await deleteStudent(confirmId);
      setConfirmId(null);
      load();
    } catch (e) {
      console.error(e);
      alert("Delete failed. Check console.");
    } finally {
      setDeleting(false);
    }
  };

  // pagination helpers
  const canPrev = page > 1;
  const canNext = page < pages;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800">Students</h2>
        <button
          onClick={onOpenCreate}
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-3 py-2 rounded-md"
        >
          <FaPlus /> Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="col-span-2">
          <label className="text-xs text-slate-500">Search</label>
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or email…"
              className="w-full border rounded-md px-3 py-2 pl-9 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-500">Class</label>
          <select
            value={className}
            onChange={(e) => {
              setClassName(e.target.value);
              setPage(1);
            }}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">All</option>
            {["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs text-slate-500">Section</label>
          <select
            value={section}
            onChange={(e) => {
              setSection(e.target.value);
              setPage(1);
            }}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">All</option>
            {["A","B","C","D"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-4 flex items-center gap-3">
          <button
            onClick={() => { setPage(1); load(); }}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-md"
          >
            Apply
          </button>
          <button
            onClick={() => {
              setQ(""); setClassName(""); setSection(""); setPage(1);
            }}
            className="text-slate-500 hover:text-slate-700 text-sm"
          >
            Reset
          </button>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-slate-500">Rows per page</span>
            <select
              value={limit}
              onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
              className="border rounded-md px-2 py-1"
            >
              {[10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="text-left px-4 py-2">Roll No</th>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Email</th>
                <th className="text-left px-4 py-2">Class</th>
                <th className="text-left px-4 py-2">Section</th>
                <th className="text-left px-4 py-2">Phone</th>
                <th className="text-right px-4 py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    No students found.
                  </td>
                </tr>
              ) : (
                rows.map((s) => (
                  <tr key={s._id} className="border-t">
                    <td className="px-4 py-2">{s.rollNo || "-"}</td>
                    <td className="px-4 py-2 font-medium text-slate-800">{s.name}</td>
                    <td className="px-4 py-2">{s.email}</td>
                    <td className="px-4 py-2">{s.class}</td>
                    <td className="px-4 py-2">{s.section}</td>
                    <td className="px-4 py-2">{s.phone || "-"}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => onOpenEdit(s)}
                        className="inline-flex items-center gap-1 text-teal-600 hover:underline mr-3"
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        onClick={() => setConfirmId(s._id)}
                        className="inline-flex items-center gap-1 text-rose-600 hover:underline"
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="flex items-center justify-between p-3 bg-slate-50">
          <div className="text-xs text-slate-500">
            Showing {(rows.length && (page - 1) * limit + 1) || 0}–
            {(page - 1) * limit + rows.length} of {total}
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={!canPrev}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className={`px-3 py-1 rounded-md ${canPrev ? "bg-white border hover:bg-slate-100" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
            >
              Prev
            </button>
            <span className="text-sm text-slate-600">
              Page {page} / {pages}
            </span>
            <button
              disabled={!canNext}
              onClick={() => setPage((p) => p + 1)}
              className={`px-3 py-1 rounded-md ${canNext ? "bg-white border hover:bg-slate-100" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <form
            onSubmit={onSave}
            className="bg-white rounded-lg shadow-xl w-full max-w-lg p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">
                {editing ? "Edit Student" : "Add Student"}
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-xs text-slate-500">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-slate-500">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">Class</label>
                <select
                  value={form.class}
                  onChange={(e) => setForm({ ...form, class: e.target.value })}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select</option>
                  {["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500">Section</label>
                <select
                  value={form.section}
                  onChange={(e) => setForm({ ...form, section: e.target.value })}
                  required
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select</option>
                  {["A","B","C","D"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-500">Admission No</label>
                <input
                  value={form.rollNo}
                  onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-3 py-2 rounded-md bg-teal-600 hover:bg-teal-500 text-white disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirm */}
      {confirmId && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-5 space-y-3">
            <h3 className="text-lg font-semibold text-slate-800">Delete Student</h3>
            <p className="text-sm text-slate-600">
              Are you sure you want to delete this student? This action cannot be undone.
            </p>
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => setConfirmId(null)}
                className="px-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={onConfirmDelete}
                disabled={deleting}
                className="px-3 py-2 rounded-md bg-rose-600 hover:bg-rose-500 text-white disabled:opacity-60"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
