import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ClassesFeesSection } from './components/ClassesFeesSection';
import { Class9Section } from './components/Class9Section';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Student, CLASS_9_STUDENTS_INITIAL } from './types';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => {
    // Try localStorage initial cache for instant hydration
    try {
      const cached = localStorage.getItem('rankers_students_cache');
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn("Could not read local storage cache");
    }
    return CLASS_9_STUDENTS_INITIAL.map((s, idx) => ({
      ...s,
      id: `std-${idx + 1}`
    }));
  });

  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  // Session is NOT persisted across browser close or reload
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);

  // Fetch persistent students from Server API
  const fetchStudents = useCallback(async () => {
    try {
      const response = await fetch('/api/students');
      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.students) && data.students.length > 0) {
          setStudents(data.students);
          localStorage.setItem('rankers_students_cache', JSON.stringify(data.students));
        }
      }
    } catch (err) {
      console.warn("Using offline / local storage student data:", err);
    }
  }, []);

  useEffect(() => {
    fetchStudents();

    // Auto-sync every 8 seconds so changes made on mobile show immediately on all viewers' screens
    const interval = setInterval(fetchStudents, 8000);
    
    // Also sync whenever the browser window regains focus
    const handleFocus = () => fetchStudents();
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchStudents]);

  // Handle individual status toggle by teacher (Paid <-> Not Paid)
  const handleUpdateStudentStatus = async (studentId: string, newStatus: 'Paid' | 'Not Paid') => {
    setIsLoading(true);
    setSaveStatusMessage(null);

    // Optimistic update so UI reflects change instantly
    const updatedList = students.map((s) => {
      if (
        s.id === studentId ||
        s.name.toLowerCase() === studentId.toLowerCase() ||
        String(s.rollNo) === String(studentId)
      ) {
        return {
          ...s,
          paymentStatus: newStatus,
          lastUpdated: new Date().toISOString()
        };
      }
      return s;
    });

    setStudents(updatedList);
    localStorage.setItem('rankers_students_cache', JSON.stringify(updatedList));

    try {
      const response = await fetch(`/api/students/${encodeURIComponent(studentId)}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newStatus })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.allStudents && Array.isArray(data.allStudents)) {
          setStudents(data.allStudents);
          localStorage.setItem('rankers_students_cache', JSON.stringify(data.allStudents));
        }
        setSaveStatusMessage(`Saved: Status set to ${newStatus}`);
        setTimeout(() => setSaveStatusMessage(null), 3000);
      } else {
        setSaveStatusMessage(`Updated locally`);
        setTimeout(() => setSaveStatusMessage(null), 3000);
      }
    } catch (err) {
      console.warn("Saved locally due to network fallback");
      setSaveStatusMessage("Saved locally");
      setTimeout(() => setSaveStatusMessage(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle bulk updates if needed
  const handleBatchUpdate = async (updatedStudents: Student[]) => {
    setIsLoading(true);
    setStudents(updatedStudents);
    localStorage.setItem('rankers_students_cache', JSON.stringify(updatedStudents));

    try {
      const response = await fetch('/api/students/bulk-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students: updatedStudents })
      });
      if (response.ok) {
        setSaveStatusMessage("All records synchronized");
        setTimeout(() => setSaveStatusMessage(null), 3000);
      }
    } catch (err) {
      console.warn("Bulk update server fallback");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setIsAdminPanelOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setIsAdminLoginOpen(false);
    setIsAdminPanelOpen(true);
  };

  const handleCloseAdminPanel = () => {
    // When closing the admin panel, lock it immediately so password is required next time
    setIsAdminPanelOpen(false);
    setIsAdminLoggedIn(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9] text-slate-900 selection:bg-slate-900 selection:text-white">
      {/* Navigation */}
      <Navbar onOpenAdmin={handleOpenAdmin} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ClassesFeesSection />
        <Class9Section 
          students={students} 
          onOpenAdmin={handleOpenAdmin}
        />
        <WhyChooseSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={handleOpenAdmin} />

      {/* Teacher Authentication Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={handleAdminLoginSuccess}
      />

      {/* Teacher Private Fee Management Panel */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={handleCloseAdminPanel}
        students={students}
        onUpdateStatus={handleUpdateStudentStatus}
        onBatchUpdate={handleBatchUpdate}
        isLoading={isLoading}
        saveStatusMessage={saveStatusMessage}
      />
    </div>
  );
}
