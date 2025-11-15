"use client";
import React, { useState } from "react";
import {
    Battery,
    Gauge,
    Plane,
    Timer,
    Signal,
    Wind,
    ArrowUp,
    RotateCcw,
    AlertTriangle,
    Square,
    Navigation,
    MapPin,
    Compass
} from "lucide-react";

export default function VideoBottom() {
    const direct = ['N', 'E', 'S', 'W']
    
    return (
        <div className="flex justify-between mt-4  border-t border-gray-700 pt-4">
            {/* 左侧：无人机信息 */}
            <div className="flex flex-col px-4 w-1/3 text-white ml-4">
                {/* 无人机图标 + 型号 */}
                <div className="flex items-center gap-3 mb-4">
                    <img src="/DJI_Drone.png" alt="drone" className="w-20 h-20 object-contain" />
                    <div>
                        <p className="text-base font-semibold">无人机编号：Holy-001</p>
                        <p className="text-sm text-gray-400">型号：Holybro x650</p>
                    </div>
                </div>

                {/* 状态信息 */}
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <Battery className="w-4 h-4 text-green-400" />
                        <span>电量：87%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4 text-blue-400" />
                        <span>速度：5.32 m/s</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Gauge className="w-4 h-4 text-yellow-400" />
                        <span>高度：72.8 m</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4 text-gray-400" />
                        <span>作业：21 min</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Signal className="w-4 h-4 text-purple-400" />
                        <span>延迟：102 ms</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-cyan-400" />
                        <span>定位：RTK</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2 mt-2">
                        <MapPin className="w-4 h-4 text-red-400" />
                        <span>坐标：N 31.24015°，E 120.59714°</span>
                    </div>
                </div>
            </div>

            {/* 中间：偏航角仪表盘 */}
            <div className="flex flex-col items-center justify-center w-1/3 text-white mt-2">
                <div className="relative w-44 h-44 flex items-center justify-center">

                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-xl"
                            style={{
                                transform: `rotate(${i * 90}deg) translateY(-95px) rotate(-${i * 90}deg)`,
                            }}
                        >
                            {direct[i]}
                        </div>
                    ))}

                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-xs"
                            style={{
                                transform: `rotate(${i * 90 + 45}deg) translateY(-90px) rotate(-${i * 90 + 45}deg)`,
                            }}
                        >
                            {`${i * 90 + 45} °`}
                        </div>
                    ))}

                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-gray-400 text-base select-none"
                            style={{
                                transform: `rotate(${i * 30}deg) translateY(-80px)`, // 旋转 + 沿半径方向移动
                            }}
                        >
                            <div
                                className="text-gray-400"
                                style={{
                                    transform: `rotate(90deg)`, // 让短线朝向圆心（垂直放置）
                                }}
                            >
                                -
                            </div>
                        </div>
                    ))}

                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-xs"
                            style={{
                                transform: `rotate(${i * 30}deg) translateY(-58px) rotate(-${i * 30}deg)`,
                            }}
                        >
                            {i * 30}
                        </div>
                    ))}

                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-gray-400 text-base select-none"
                            style={{
                                transform: `rotate(${i * 30}deg) translateY(-33px)`, // 旋转 + 沿半径方向移动
                            }}
                        >
                            <div
                                className="text-gray-400"
                                style={{
                                    transform: `rotate(90deg)`, // 让短线朝向圆心（垂直放置）
                                }}
                            >
                                -
                            </div>
                        </div>
                    ))}

                    {/* === 外层与中层之间的半透明黑色环（显示角度刻度） === */}
                    <div className="absolute w-36 h-36 rounded-full border-1 border-gray-300"></div>

                    {/* === 中层与内层之间的深灰半透明环 === */}
                    <div className="absolute w-21 h-21 rounded-full border-1 border-gray-300"></div>

                    {/* === 内层实心圆 === */}
                    <div className="absolute w-12 h-12 rounded-full border border-gray-300 bg-black"></div>

                    {/* === 中心方向图标（固定北向） === */}
                    <div className="absolute flex items-center justify-center">
                        <img src="/drone.png" alt="drone" className="w-7 h-7 object-contain transform rotate-15" />
                    </div>
                </div>
            </div>

            {/* 右侧：控制按钮 */}
            <div className="flex flex-col items-center justify-start w-1/3 px-8 gap-4 mt-2">
                <ControlButton icon={<ArrowUp />} label="起飞" color="bg-[#292929]" />
                <ControlButton icon={<RotateCcw />} label="返航" color="bg-[#292929]" />
                <ControlButton icon={<AlertTriangle />} label="紧急降落" color="bg-[#920818]" />
                <ControlButton icon={<Square />} label="急停" color="bg-[#920818]" />
            </div>
        </div>
    )
}

function ControlButton({
    icon,
    label,
    color,
}: {
    icon: React.ReactNode;
    label: string;
    color: string;
}) {
    return (
        <button
            className={`w-[80%] py-2 rounded-md flex items-center justify-center gap-2 text-sm ${color}`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
}