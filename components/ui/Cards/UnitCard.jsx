import React from "react";
import { BookOpen, HelpCircle, TrendingUp } from "lucide-react";
import Link from "next/link";

const UnitCard = ({unit}) => {
  return (
    <Link href={`units/${unit.name}/topics`} className="w-full mx-auto">
      {/* Enhanced Card */}
      <div
        className="relative overflow-hidden rounded-3xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group cursor-pointer"
        style={{ backgroundColor: "white" }}
      >
        {/* Gradient Background Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-opacity-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(15, 116, 144, 0.02) 0%, rgba(139, 92, 246, 0.05) 100%)",
          }}
        ></div>

        {/* Decorative Elements */}
        <div
          className="absolute -top-10 -right-10 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300"
          style={{ backgroundColor: "#8B5CF6" }}
        ></div>
        <div
          className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full opacity-5 group-hover:opacity-15 transition-opacity duration-300"
          style={{ backgroundColor: "#0F7490" }}
        ></div>

        {/* Content */}
        <div className="relative p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div
                className="p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: "#0F7490" }}
              >
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: "#202938" }}
              >
                {unit.name}
              </h2>
            </div>

           
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Topics Card */}
            <div className="group/stat">
              <div
                className="text-center p-6 rounded-2xl transition-all duration-300 hover:scale-105 border border-opacity-10"
                style={{
                  backgroundColor: "rgba(15, 116, 144, 0.02)",
                  borderColor: "#0F7490",
                }}
              >
                <div className="mb-3">
                  <span
                    className="text-4xl font-bold bg-gradient-to-r from-current to-opacity-80 bg-clip-text"
                    style={{ color: "#0F7490" }}
                  >
                    3
                  </span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <BookOpen
                    className="w-4 h-4 opacity-60"
                    style={{ color: "#0F7490" }}
                  />
                  <span
                    className="text-sm font-medium opacity-70"
                    style={{ color: "#202938" }}
                  >
                    Topics
                  </span>
                </div>
              </div>
            </div>

            {/* Questions Card */}
            <div className="group/stat">
              <div
                className="text-center p-6 rounded-2xl transition-all duration-300 hover:scale-105 border border-opacity-10"
                style={{
                  backgroundColor: "rgba(139, 92, 246, 0.02)",
                  borderColor: "#8B5CF6",
                }}
              >
                <div className="mb-3">
                  <span
                    className="text-4xl font-bold bg-gradient-to-r from-current to-opacity-80 bg-clip-text"
                    style={{ color: "#8B5CF6" }}
                  >
                    56
                  </span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <HelpCircle
                    className="w-4 h-4 opacity-60"
                    style={{ color: "#8B5CF6" }}
                  />
                  <span
                    className="text-sm font-medium opacity-70"
                    style={{ color: "#202938" }}
                  >
                    Questions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default UnitCard;
