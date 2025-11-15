// app/components/MapView.tsx
import dynamic from "next/dynamic";

const MapViewInner = dynamic(() => import("./MapViewInner"), {
  ssr: false, // 禁用服务端渲染
});

export default function MapView() {
  return <MapViewInner />;
}