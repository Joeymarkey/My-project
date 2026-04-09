/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, GraduationCap, Calendar, Star, Trash2 } from 'lucide-react';
import { StudentData } from '../types';

interface StudentCardProps {
  key?: React.Key;
  student: StudentData;
  onDelete: (id: string) => void;
}

export default function StudentCard({ student, onDelete }: StudentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'On Leave': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Graduated': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Withdrawn': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card rounded-xl p-5 group relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
            <User size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 leading-tight">{student.fullName}</h3>
            <p className="text-xs text-slate-500 font-mono">ID: {student.id}</p>
          </div>
        </div>
        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${getStatusColor(student.status)}`}>
          {student.status}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Mail size={14} className="text-slate-400" />
          <span className="truncate">{student.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <GraduationCap size={14} className="text-slate-400" />
          <span>{student.major}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Calendar size={14} className="text-slate-400" />
            <span>Class of {student.enrollmentYear + 4}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="font-semibold">{student.gpa.toFixed(2)} GPA</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onDelete(student.id)}
        className="absolute top-2 right-2 p-2 text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
        title="Delete Record"
      >
        <Trash2 size={16} />
      </button>
    </motion.div>
  );
}
