"use client";

import React from "react";
import { RotateCw } from "lucide-react";
import DroneList from "./DroneList";

export default function DroneListSection() {
  const handleRefresh = () => {
    // TODO: 在这里触发实际的刷新逻辑（例如通过 fetch / websocket 请求）
    console.log("刷新无人机列表");
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* 标题栏：标题 + 刷新按钮 */}
      <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">设备列表</h2>

        <button
          aria-label="刷新"
          onClick={handleRefresh}
          className="p-1 rounded hover:bg-white/5 active:bg-white/10 transition"
          title="刷新"
        >
          <RotateCw className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* 列表区域：固定高度，溢出滚动 */}
      <div className="flex-1 overflow-y-auto pr-2 pb-2 drone-list-scroll">
        <DroneList />
      </div>
    </div>
  );
}
