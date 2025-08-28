import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Settings,
  BookOpen,
  Users,
  FileText,
  Calendar,
  MoreVertical,
  Eye,
  Copy,
  Download,
  Upload,
  Grid,
  List,
  SortAsc,
  SortDesc,
} from "lucide-react";
import Link from "next/link";

const Card = ({ children, className = "", title, extra, ...props }) => (
  <div
    className={`bg-white rounded-xl border border-gray-100 shadow-sm ${className}`}
    {...props}
  >
    {title && (
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#202938]">{title}</h3>
        {extra && <div>{extra}</div>}
      </div>
    )}
    {children}
  </div>
);

const SubjectCard = ({ subject }) => {
  return (
    <Link href={`/subjects/${subject.code}/units`}>
      <Card
        key={subject.code}
        className="p-6 cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#0F7490] to-[#8B5CF6] rounded-xl flex items-center justify-center text-white font-bold">
            {subject.name.substring(0, 2)}
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#202938] mb-1">
          {subject.name}
        </h3>
        <p className="text-sm text-[#202938]/60 mb-1">Code: {subject.code}</p>
        <p className="text-sm text-[#202938]/80 mb-4 line-clamp-2">
          {subject.description}
        </p>

        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div>
            <p className="text-lg font-bold text-[#0F7490]">
              {subject.units.length}
            </p>
            <p className="text-xs text-[#202938]/60">Units</p>
          </div>
          <div>
            <p className="text-lg font-bold text-[#C9AE6C]">
              {subject.students}
            </p>
            <p className="text-xs text-[#202938]/60">Students</p>
          </div>
          <div>
            <p className="text-lg font-bold text-[#8B5CF6]">
              {subject.questions}
            </p>
            <p className="text-xs text-[#202938]/60">Questions</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-1 text-xs text-[#202938]/60">
            <Calendar className="w-3 h-3" />
            <span>{subject.lastUpdated}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default SubjectCard;
