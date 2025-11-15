"use client";

import React, { useState } from "react";
import { Battery, Wifi, Clock } from "lucide-react";

interface DroneInfo {
    id: string;
    name: string;
    model: string;
    status: "online" | "offline" | "busy";
    battery: number;
    duration: number;
    latency: number;
}

const drones: DroneInfo[] = [
    { id: "1", name: "Holybro x650", model: "P4P", status: "busy", battery: 87, duration: 21, latency: 102 },
    { id: "2", name: "DJI Matrice 4", model: "X-1", status: "online", battery: 98, duration: 0, latency: 96 },
    { id: "3", name: "Matrice 350 RTK", model: "Z5", status: "offline", battery: 0, duration: 0, latency: 0 },
];

function StatusBadge({ status }: { status: DroneInfo["status"] }) {
    const color =
        status === "online" ? "text-green-400" : status === "busy" ? "text-yellow-400" : "text-gray-500";
    const label = status === "online" ? "在线" : status === "busy" ? "作业中" : "离线";
    return <span className={`text-sm font-semibold ${color}`}>{label}</span>;
}

export default function DroneList() {
    const [selectedDroneId, setSelectedDroneId] = useState(String);
    return (
        <div className="space-y-3">
            {drones.map((drone) => (
                <div
                    key={drone.id}
                    onClick={() => setSelectedDroneId(drone.id)}
                    className={`
                        bg-[#1f1f1f] rounded-xl p-3 flex flex-col text-gray-200 shadow-md hover:bg-[#2a2a2a]
                        border-2 transition-all duration-200 cursor-pointer
                        ${selectedDroneId === drone.id ? 'border-[#2c73d1]' : 'border-transparent'}
                    `}
                >
                    {/* 第一行：状态（左） + 可扩展右侧信息（占位） */}
                    <div className="flex justify-between items-center mb-1">
                        <StatusBadge status={drone.status} />
                        {/* 右侧可以放小图标或时间戳等 */}
                        <div className="text-xs text-gray-400">{/* optional */}</div>
                    </div>

                    {/* 第二行：名称与型号 */}
                    <div className="text-base font-semibold mb-2">
                        {drone.name} <span className="text-gray-400 text-sm">({drone.model})</span>
                    </div>

                    {/* 第三行：电量 / 作业时间 / 延迟 */}
                    <div className="flex items-center text-sm text-gray-400 space-x-4">
                        <div className="flex items-center space-x-1">
                            <Battery size={16} className={`${drone.battery <= 20 ? "text-red-400" : "text-gray-300"}`} />
                            <span className={`${drone.battery <= 20 ? "text-red-400" : ""}`}>{drone.battery}%</span>
                        </div>

                        <div className="flex items-center space-x-1">
                            <Clock size={16} />
                            <span>{drone.duration} min</span>
                        </div>

                        <div className="flex items-center space-x-1">
                            <Wifi size={16} />
                            <span>{drone.latency} ms</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
