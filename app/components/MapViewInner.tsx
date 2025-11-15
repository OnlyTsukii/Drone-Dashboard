// app/components/MapViewInner.tsx
"use client";

import React, { useEffect, useRef } from "react";
import AMapLoader from "@amap/amap-jsapi-loader";

export default function MapViewInner() {
 const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const initialPos = { lng: 120.587139, lat: 31.240155 };

  useEffect(() => {
    // 设置高德安全密钥（可选）
    (window as any)._AMapSecurityConfig = {
      securityJsCode: process.env.NEXT_PUBLIC_AMAP_SECURITY_JS_CODE || "",
    };

    let destroyed = false;

    // 加载高德地图
    AMapLoader.load({
      key: process.env.NEXT_PUBLIC_AMAP_KEY || "",
      version: "2.0",
      plugins: ["AMap.Scale"],
    })
      .then((AMap) => {
        if (destroyed) return;

        // 创建地图实例
        const map = new AMap.Map(mapContainer.current as HTMLDivElement, {
          viewMode: "3D",
          zoom: 15,
          center: [initialPos.lng, initialPos.lat],
        });

        // 添加卫星图层
        try {
          const satellite = new AMap.TileLayer.Satellite();
          map.add(satellite);
        } catch (err) {
          console.warn("添加卫星图层失败：", err);
        }

        // 添加无人机图标
        const marker = new AMap.Marker({
          position: [initialPos.lng, initialPos.lat],
          title: "drone",
          icon: new AMap.Icon({
            image: "/drone.png", // 放在 public 目录下
            size: new AMap.Size(30, 30),
            imageSize: new AMap.Size(30, 30),
          }),
        });

        marker.setMap(map);

        mapRef.current = map;
        markerRef.current = marker;
      })
      .catch((e) => {
        console.error("高德地图加载失败:", e);
      });

    // 清理函数
    return () => {
      destroyed = true;
      mapRef.current?.destroy();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // 支持动态更新无人机位置（测试或未来实时数据）
  useEffect(() => {
    const handleUpdate = (ev: CustomEvent) => {
      const { lng, lat } = ev.detail || {};
      if (!lng || !lat) return;

      if (markerRef.current) {
        markerRef.current.setPosition([lng, lat]);
      }
      if (mapRef.current) {
        mapRef.current.setCenter([lng, lat]);
      }
    };

    window.addEventListener("updateDronePos", handleUpdate as EventListener);
    return () => {
      window.removeEventListener("updateDronePos", handleUpdate as EventListener);
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      className="w-full h-full rounded-lg border border-[#2a2a2a] overflow-hidden bg-black"
    />
  );
}
