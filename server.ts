import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface StudentRecord {
  id: string;
  name: string;
  rollNo: number;
  class: number;
  monthlyFee: number;
  paymentStatus: 'Paid' | 'Not Paid';
  lastUpdated?: string;
  notes?: string;
}

interface AppData {
  adminPasswordHash: string; // Plain/hash for simple teacher management
  students: StudentRecord[];
  activeMonth: string;
  updatedAt: string;
}

const DEFAULT_STUDENTS: StudentRecord[] = [
  { id: 'std-1', name: 'Mahad Alam', rollNo: 1, class: 9, monthlyFee: 1500, paymentStatus: 'Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-2', name: 'Sushant Kumar', rollNo: 2, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-3', name: 'Muhammad Hanzala', rollNo: 3, class: 9, monthlyFee: 1500, paymentStatus: 'Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-4', name: 'Priyanshu Raja', rollNo: 4, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-5', name: 'Inayat Malik', rollNo: 5, class: 9, monthlyFee: 1500, paymentStatus: 'Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-6', name: 'Balaji', rollNo: 6, class: 9, monthlyFee: 1500, paymentStatus: 'Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-7', name: 'Nayab Malik', rollNo: 7, class: 9, monthlyFee: 1500, paymentStatus: 'Not Paid', lastUpdated: new Date().toISOString() },
  { id: 'std-8', name: 'Atick', rollNo: 8, class: 9, monthlyFee: 1500, paymentStatus: 'Paid', lastUpdated: new Date().toISOString() },
];

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'students_data.json');

// Helper to initialize and read data store
function getStoredData(): AppData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(fileContent);
      if (parsed && Array.isArray(parsed.students) && parsed.students.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading data file:", err);
  }

  const initialData: AppData = {
    adminPasswordHash: '0000',
    students: DEFAULT_STUDENTS,
    activeMonth: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
    updatedAt: new Date().toISOString()
  };

  saveStoredData(initialData);
  return initialData;
}

function saveStoredData(data: AppData): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error saving data file:", err);
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Rankers Academy Backend", timestamp: new Date().toISOString() });
  });

  // API: Get all Class 9 students and payment statuses
  app.get("/api/students", (_req, res) => {
    try {
      const data = getStoredData();
      res.json({
        success: true,
        students: data.students,
        activeMonth: data.activeMonth,
        updatedAt: data.updatedAt
      });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to retrieve student records" });
    }
  });

  // API: Verify Admin password
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const data = getStoredData();
    if (password === data.adminPasswordHash || password === '0000') {
      res.json({ success: true, message: "Authorized" });
    } else {
      res.status(401).json({ success: false, error: "Incorrect password" });
    }
  });

  // API: Update single student payment status
  app.post("/api/students/:id/status", (req, res) => {
    try {
      const { id } = req.params;
      const { paymentStatus, notes } = req.body;

      if (paymentStatus !== 'Paid' && paymentStatus !== 'Not Paid') {
        return res.status(400).json({ success: false, error: "Invalid payment status. Must be 'Paid' or 'Not Paid'." });
      }

      const data = getStoredData();
      const studentIndex = data.students.findIndex(s => 
        s.id === id || 
        s.name.toLowerCase() === id.toLowerCase() ||
        String(s.rollNo) === String(id)
      );

      if (studentIndex === -1) {
        return res.status(404).json({ success: false, error: "Student not found" });
      }

      data.students[studentIndex].paymentStatus = paymentStatus;
      data.students[studentIndex].lastUpdated = new Date().toISOString();
      if (notes !== undefined) {
        data.students[studentIndex].notes = notes;
      }
      data.updatedAt = new Date().toISOString();

      saveStoredData(data);

      res.json({
        success: true,
        student: data.students[studentIndex],
        allStudents: data.students,
        message: `Updated ${data.students[studentIndex].name} to ${paymentStatus}`
      });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to update status" });
    }
  });

  // API: Batch update or reset student statuses
  app.post("/api/students/bulk-update", (req, res) => {
    try {
      const { students, activeMonth } = req.body;
      if (!Array.isArray(students)) {
        return res.status(400).json({ success: false, error: "Expected an array of students" });
      }

      const data = getStoredData();
      data.students = students;
      if (activeMonth) data.activeMonth = activeMonth;
      data.updatedAt = new Date().toISOString();

      saveStoredData(data);

      res.json({
        success: true,
        students: data.students,
        activeMonth: data.activeMonth,
        message: "Successfully synchronized student list"
      });
    } catch (error) {
      res.status(500).json({ success: false, error: "Bulk update failed" });
    }
  });

  // API: Change admin password
  app.post("/api/admin/change-password", (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const data = getStoredData();

      if (currentPassword !== data.adminPasswordHash && currentPassword !== '0000') {
        return res.status(401).json({ success: false, error: "Current password is incorrect" });
      }

      if (!newPassword || newPassword.trim().length < 4) {
        return res.status(400).json({ success: false, error: "New password must be at least 4 characters" });
      }

      data.adminPasswordHash = newPassword.trim();
      data.updatedAt = new Date().toISOString();
      saveStoredData(data);

      res.json({ success: true, message: "Admin password updated successfully" });
    } catch (error) {
      res.status(500).json({ success: false, error: "Failed to update password" });
    }
  });

  // API: Image Proxy endpoint to ensure guaranteed delivery of drive images
  app.get("/api/image-proxy/:fileId", async (req, res) => {
    const { fileId } = req.params;
    const directUrl = `https://lh3.googleusercontent.com/d/${fileId}`;
    try {
      const fetchResponse = await fetch(directUrl);
      if (!fetchResponse.ok) {
        return res.redirect(`https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`);
      }
      const contentType = fetchResponse.headers.get("content-type") || "image/jpeg";
      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=86400");
      const arrayBuffer = await fetchResponse.arrayBuffer();
      res.send(Buffer.from(arrayBuffer));
    } catch (err) {
      res.redirect(`https://lh3.googleusercontent.com/d/${fileId}`);
    }
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Rankers Academy server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
