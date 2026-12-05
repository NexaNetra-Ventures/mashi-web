"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

// Minimal typings for the parts of the Naver Maps v3 API used here.
// For full typings: npm i -D @types/navermaps
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    naver: any;
    navermap_authFailure?: () => void;
  }
}

const KEY_ID = process.env.NEXT_PUBLIC_NAVER_MAP_KEY_ID;

// Seoul City Hall
const CENTER = { lat: 37.5666805, lng: 126.9784147 };

type Status = "loading" | "ready" | "auth-failed" | "load-failed";

export default function NaverMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [clicked, setClicked] = useState<string | null>(null);

  // Naver calls this global when the key or the registered web service URL is rejected
  useEffect(() => {
    window.navermap_authFailure = () => setStatus("auth-failed");
    return () => {
      delete window.navermap_authFailure;
    };
  }, []);

  function initMap() {
    if (!mapRef.current) return;
    const { maps } = window.naver;
    const center = new maps.LatLng(CENTER.lat, CENTER.lng);

    const map = new maps.Map(mapRef.current, {
      center,
      zoom: 15,
      zoomControl: true,
    });

    new maps.Marker({ position: center, map });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    maps.Event.addListener(map, "click", (e: any) => {
      setClicked(`${e.coord.lat().toFixed(6)}, ${e.coord.lng().toFixed(6)}`);
    });

    setStatus("ready");
  }

  if (!KEY_ID) {
    return (
      <p className="text-red-600">
        Set <code>NEXT_PUBLIC_NAVER_MAP_KEY_ID</code> in <code>.env.local</code>{" "}
        and restart the dev server.
      </p>
    );
  }

  return (
    <>
      <Script
        src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${KEY_ID}`}
        strategy="afterInteractive"
        onReady={initMap}
        onError={() => setStatus("load-failed")}
      />
      <p className="text-sm">
        Status: <strong>{status}</strong>
        {status === "auth-failed" &&
          " — check the key, and that this origin (e.g. http://localhost:3000) is registered as a Web service URL in the NCP console."}
      </p>
      <div ref={mapRef} className="h-125 w-full rounded border" />
      <p className="text-sm">Clicked: {clicked ?? "click the map"}</p>
    </>
  );
}
