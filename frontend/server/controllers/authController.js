import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Student from '../models/User.js';

// GET /api/students?page=&limit=&q=&class=&section=
export async function listStudents(req, res) {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const q = (req.query.q || '').trim();
    const className = (req.query.class || '').trim();
    const section = (req.query.section || '').trim();

    const filter = {};
    if (q) {
      filter.$or = [
        { name:   { $regex: q, $options: 'i' } },
        { email:  { $regex: q, $options: 'i' } },
        { rollNo: { $regex: q, $options: 'i' } },
      ];
    }
    if (className) filter.class = className;
    if (section)   filter.section = section;

    const total = await Student.countDocuments(filter);
    const pages = Math.max(Math.ceil(total / limit), 1);
    const data = await Student.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ data, total, page, pages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list students' });
  }
}

// POST /api/students
export async function createStudent(req, res) {
  try {
    const { name, email, class: cls, section, rollNo, phone } = req.body;
    if (!name || !email || !cls || !section) {
      return res.status(400).json({ error: 'name, email, class, section are required' });
    }
    const student = await Student.create({
      name, email, class: cls, section, rollNo, phone,
    });
    res.status(201).json({ success: true, student });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) return res.status(409).json({ error: 'Email already exists' });
    res.status(500).json({ error: 'Failed to create student' });
  }
}

// PUT /api/students/:id
export async function updateStudent(req, res) {
  try {
    const { id } = req.params;
    const payload = req.body;
    const student = await Student.findByIdAndUpdate(id, payload, { new: true });
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update student' });
  }
}

// DELETE /api/students/:id
export async function removeStudent(req, res) {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete student' });
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, error: 'User not found' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: 'Invalid password' });
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_KEY, {
      expiresIn: '1d',
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user,   // include user info so frontend can store it
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
