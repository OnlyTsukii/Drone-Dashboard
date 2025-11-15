"use client";
import React, { useState } from "react";
import WebRTCPlayer from "./WebRTCPlayer";
import VideoBottom from "./VideoBottom";
import MapView from "./MapView";
import { Maximize2, Minimize2 } from "lucide-react";

export default function VideoPanel({ 
    isSwapped, 
    setIsSwapped,
}: { 
    isSwapped: boolean, 
    setIsSwapped: Function,
}) {
    return (
        <div className="flex flex-col w-full h-full bg-black">
            {/* 标题 */}
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-700">
                <h2 className="text-lg font-semibold text-white">{isSwapped ? '任务地图' : '实时视频'}</h2>
                <button
                    onClick={() => setIsSwapped(!isSwapped)}
                    className="text-gray-400 hover:text-white transition"
                    title={isSwapped ? "缩小地图" : "缩小视频"}
                >
                    <Minimize2 className="w-5 h-5" />
                </button>
            </div>

            {isSwapped ? (
                <div className="flex bg-black rounded-lg overflow-hidden items-center mt-3 h-3/5">
                    <MapView />
                </div>
            ) : (
                <WebRTCPlayer streamUrl="http://localhost:8889/mystream/whep" isSwapped={isSwapped}/>
            )}

            <VideoBottom></VideoBottom>
        </div>
    );
}
