"use client";

import React, {useState} from "react";
import { ImageIcon, Eye, Download, X } from "lucide-react";

interface TaskImage {
    id: string;
    name: string;
    uploadTime: string;
    size: string;
    url: string;
}

const taskImages: TaskImage[] = [
    {
        id: "1",
        name: "survey_area_01.jpg",
        uploadTime: "2025-10-24 15:42",
        size: "3.8 MB",
        url: "/picture01.jpg",
    },
    {
        id: "2",
        name: "survey_area_02.jpg",
        uploadTime: "2025-10-24 15:42",
        size: "3.8 MB",
        url: "/picture01.jpg",
    },
    {
        id: "3",
        name: "survey_area_03.jpg",
        uploadTime: "2025-10-24 15:43",
        size: "3.9 MB",
        url: "/picture01.jpg",
    },
    {
        id: "4",
        name: "survey_area_04.jpg",
        uploadTime: "2025-10-24 15:43",
        size: "3.7 MB",
        url: "/picture01.jpg",
    },
    {
        id: "5",
        name: "survey_area_05.jpg",
        uploadTime: "2025-10-24 15:45",
        size: "3.6 MB",
        url: "/picture01.jpg",
    },
    {
        id: "6",
        name: "survey_area_06.jpg",
        uploadTime: "2025-10-24 15:45",
        size: "3.8 MB",
        url: "/picture01.jpg",
    },
];

export default function TaskImageList() {
    const [selectedImage, setSelectedImage] = useState<TaskImage | null>();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 查看图片 - 放大显示
    const handleViewImage = (img: TaskImage) => {
        setSelectedImage(img);
        setIsModalOpen(true);
    };

    // 下载图片
    const handleDownloadImage = async (img: TaskImage) => {
        try {
            const response = await fetch(img.url); // 假设 img.url 是图片的完整URL
            const blob = await response.blob();

            // 创建下载链接
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = img.name || `image-${img.id}`; // 设置下载文件名

            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('下载失败:', error);
            alert('下载失败，请稍后重试');
        }
    };

    // 关闭模态框
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedImage(null);
    };

    return (
        <>
            {/* 图片列表 */}
            <div className="space-y-2">
                {taskImages.map((img) => (
                    <div
                        key={img.id}
                        className="flex items-center justify-between bg-[#1f1f1f] px-3 py-2 rounded-lg text-gray-300 hover:bg-[#2a2a2a] transition"
                    >
                        {/* 左侧：图片logo + 信息 */}
                        <div className="flex items-center space-x-4">
                            <ImageIcon className="w-5 h-5 text-gray-400" />
                            <div className="flex flex-col">
                                <span className="font-medium text-sm text-gray-200 mb-1">{img.name}</span>
                                <div className="flex flex-row">
                                    <span className="text-xs text-gray-500 mr-2">{img.uploadTime}</span>
                                    <span className="text-xs text-gray-500">{img.size}</span>
                                </div>
                            </div>
                        </div>

                        {/* 右侧：操作按钮 */}
                        <div className="flex">
                            <button
                                onClick={() => handleViewImage(img)}
                                title="查看"
                                className="p-1 mr-1 rounded hover:bg-white/5 active:bg-white/10 transition"
                            >
                                <Eye className="w-4 h-4 text-gray-300" />
                            </button>
                            <button
                                onClick={() => handleDownloadImage(img)}
                                title="下载"
                                className="p-1 rounded hover:bg-white/5 active:bg-white/10 transition"
                            >
                                <Download className="w-4 h-4 text-gray-300" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* 图片查看模态框 */}
            {isModalOpen && selectedImage && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="relative max-w-4xl max-h-full">
                        {/* 关闭按钮 */}
                        <button
                            onClick={closeModal}
                            className="absolute -top-10 right-0 text-white hover:text-gray-300 transition z-10"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* 图片容器 */}
                        <div className="bg-white rounded-lg overflow-hidden">
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.name}
                                className="max-w-full max-h-[80vh] object-contain"
                                onClick={closeModal} // 点击图片也可关闭
                            />

                            {/* 图片信息 */}
                            <div className="bg-gray-800 text-white p-3">
                                <div className="text-sm font-medium">{selectedImage.name}</div>
                                <div className="text-xs text-gray-400 mt-1">
                                    {selectedImage.uploadTime} • {selectedImage.size}
                                </div>
                            </div>
                        </div>

                        {/* 导航按钮（多张图片时使用） */}
                        {taskImages.length > 1 && (
                            <>
                                <button
                                    onClick={() => {
                                        const currentIndex = taskImages.findIndex(img => img.id === selectedImage.id);
                                        const prevIndex = (currentIndex - 1 + taskImages.length) % taskImages.length;
                                        setSelectedImage(taskImages[prevIndex]);
                                    }}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
                                >
                                    ‹
                                </button>
                                <button
                                    onClick={() => {
                                        const currentIndex = taskImages.findIndex(img => img.id === selectedImage.id);
                                        const nextIndex = (currentIndex + 1) % taskImages.length;
                                        setSelectedImage(taskImages[nextIndex]);
                                    }}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
                                >
                                    ›
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
