"use client";

import React from "react";
import { RotateCw } from "lucide-react";
import TaskImageList from "./TaskImageList";

export default function TaskImageSection() {
  const handleRefresh = () => {
    console.log("刷新任务图片列表");
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* 标题栏 */}
      <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">任务影像回传</h2>
        <button
          title="刷新"
          className="p-1 rounded hover:bg-white/5 active:bg-white/10 transition"
        >
          <RotateCw className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* 图片列表 */}
      <div className="flex-1 overflow-y-auto pr-2 pb-2 drone-list-scroll">
        <TaskImageList />
      </div>
    </div>
  );
}
