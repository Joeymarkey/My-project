/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Search, GraduationCap, Users, TrendingUp, BookOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Student, StudentData } from './types';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';

// Initial Mock Data using the Student class
const initialStudents: StudentData[] = [
  new Student('STU-8821', 'Alice', 'Johnson', 'alice.j@college.edu', 'Computer Science', 2023, 3.85, 'Active').toPlainObject(),
  new Student('STU-4412', 'Marcus', 'Chen', 'm.chen@college.edu', 'Mechanical Engineering', 2022, 3.92, 'Active').toPlainObject(),
  new Student('STU-9903', 'Sarah', 'Williams', 'sarah.w@college.edu', 'Biology', 2021, 3.70, 'Graduated').toPlainObject(),
  new Student('STU-1254', 'David', 'Miller', 'd.miller@college.edu', 'Business Administration', 2024, 3.45, 'On Leave').toPlainObject(),
];

export default function App() {
  const [students, setStudents] = useState<StudentData[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.major.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  const stats = useMemo(() => {
    const active = students.filter(s => s.status === 'Active').length;
    const avgGpa = students.length > 0 
      ? students.reduce((acc, s) => acc + s.gpa, 0) / students.length 
      : 0;
    return { active, avgGpa, total: students.length };
  }, [students]);

  const handleAddStudent = (student: Student) => {
    setStudents(prev => [student.toPlainObject(), ...prev]);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg text-white">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">EduTrack <span className="text-brand-600">SIS</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-brand-500 rounded-full text-sm outline-none transition-all w-64"
              />
            </div>
            <StudentForm onAdd={handleAddStudent} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4"
          >
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Students</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.total}</h3>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4"
          >
            <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Active Enrollment</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.active}</h3>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4"
          >
            <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Average GPA</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.avgGpa.toFixed(2)}</h3>
            </div>
          </motion.div>
        </div>

        {/* Search Bar Mobile */}
        <div className="sm:hidden mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Student Grid */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Student Directory
            <span className="text-xs font-normal bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
              {filteredStudents.length} {filteredStudents.length === 1 ? 'Record' : 'Records'}
            </span>
          </h2>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredStudents.map((student) => (
                <StudentCard 
                  key={student.id} 
                  student={student} 
                  onDelete={handleDeleteStudent}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200"
          >
            <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Search size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No records found</h3>
            <p className="text-slate-500">Try adjusting your search or add a new student.</p>
          </motion.div>
        )}
      </main>

    </div>
  );
}

