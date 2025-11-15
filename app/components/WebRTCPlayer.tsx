"use client";

import React, { useEffect, useRef } from "react";

export default function WebRTCPlayer({ streamUrl, isSwapped }: {streamUrl: string, isSwapped: boolean}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const startWebRTC = async () => {
      try {
        const pc = new RTCPeerConnection();

        // 设置远程视频流显示
        pc.ontrack = (event) => {
          if (videoRef.current) {
            videoRef.current.srcObject = event.streams[0];
          }
        };

        // 创建 SDP offer
        const offer = await pc.createOffer({
          offerToReceiveAudio: true,
          offerToReceiveVideo: true,
        });
        await pc.setLocalDescription(offer);

        // 发送 offer 给 MediaMTX
        const res = await fetch(streamUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/sdp",
          },
          body: offer.sdp ?? "",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch answer SDP: ${res.statusText}`);
        }

        // 接收 answer SDP
        const answer = await res.text();
        await pc.setRemoteDescription({
          type: "answer",
          sdp: answer,
        });

        console.log("WebRTC connection established");
      } catch (err) {
        console.error("WebRTC connection error:", err);
      }
    };

    startWebRTC();
  }, [streamUrl]);

  return (
    <div className={`flex bg-black rounded-lg overflow-hidden items-center mt-3 ${isSwapped ? 'h-full' : 'h-3/5'}`}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        controls
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          backgroundColor: "black",
        }}
      />
    </div>
  );
}
