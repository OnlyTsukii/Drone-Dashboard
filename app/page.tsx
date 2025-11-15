'use client';

import React, { useState, useMemo } from "react";
import DroneList from '@/app/components/DroneList';
import DroneListSection from '@/app/components/DroneListSection';
import TaskImageSection from '@/app/components/TaskImageSection';
import MapView from '@/app/components/MapView';
import VideoPanel from '@/app/components/VideoPanel';
import { Maximize2, Minimize2 } from "lucide-react";
import WebRTCPlayer from "@/app/components/WebRTCPlayer";

export default function HomePage() {
    const [isSwapped, setIsSwapped] = useState(false);

    return (
        <div className="flex h-screen bg-black text-white overflow-hidden transition-all duration-700 ease-in-out">
            {/* 左侧区域（地图或视频） */}
            <div className="flex flex-col border-r-2 border-gray-700 transition-all duration-700 ease-in-out w-2/5">
                {/* 上半部分 */}
                <div className="flex flex-1 h-[50%] border-b border-gray-700">
                    {/* 左：无人机列表 */}
                    <div className="w-1/2 p-3 overflow-auto border-l border-gray-700">
                        <DroneListSection />
                    </div>

                    {/* 右：任务图片 */}
                    <div className="w-1/2 p-3 overflow-auto border-l border-gray-700">
                        <TaskImageSection />
                    </div>
                </div>

                {/* 下半部分：任务地图 */}
                <div className="flex flex-col flex-1 p-3 overflow-hidden relative">
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="text-lg font-semibold shrink-0"> {!isSwapped ? '任务地图' : '实时视频'} </h2>
                        <button
                            onClick={() => setIsSwapped(!isSwapped)}
                            className="text-gray-400 hover:text-white transition"
                            title={isSwapped ? "放大视频" : "放大地图"}
                        >
                            <Maximize2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 rounded-lg overflow-hidden border border-gray-800">
                        {!isSwapped ? <MapView /> : <WebRTCPlayer streamUrl="http://localhost:8889/mystream/whep" isSwapped={isSwapped} />}
                    </div>
                </div>
            </div>

            {/* 右侧区域（视频或地图） */}
            <div className="flex flex-col p-3 transition-all duration-700 ease-in-out w-3/5">
                <VideoPanel isSwapped={isSwapped} setIsSwapped={setIsSwapped} />
            </div>
        </div>
    );
}
