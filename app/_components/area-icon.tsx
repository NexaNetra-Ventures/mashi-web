const COMMON = { fill: "none", stroke: "#222222", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function AreaIcon({ icon, size = 26 }: { icon: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" {...COMMON}>
      {icon === "Note" && (<><path d="M13 25V9l14-3v16" /><ellipse cx="10" cy="25" rx="3.5" ry="2.8" fill="#F4A6C0" /><ellipse cx="24" cy="22" rx="3.5" ry="2.8" fill="#F4A6C0" /></>)}
      {icon === "Hanok" && (<><path d="M3 15c5 1 9-4 14-6 5 2 9 7 14 6" fill="#C9A77A" /><path d="M7 15v12h20V15" /><path d="M14 27v-7h6v7" /></>)}
      {icon === "Ddp" && (<><path d="M3 26c2-9 8-14 16-14 7 0 12 5 12 14z" fill="#C8C2EE" /><path d="M9 26c1-5 5-8 10-8" /></>)}
      {icon === "Tower" && (<><path d="M17 3v6" /><rect x="13" y="9" width="8" height="5" rx="2" fill="#F7CF5C" /><path d="M15.5 14 14 29M18.5 14 20 29" /><path d="M5 30c4-5 8-6 12-6s8 1 12 6" /></>)}
      {icon === "Gate" && (<><path d="M6 29V15a11 9 0 0 1 22 0v14" fill="#A9D8B4" /><path d="M12 29V18a5 4 0 0 1 10 0v11" fill="#FFFFFF" /><path d="M4 29h26" /></>)}
      {icon === "Mosque" && (<><path d="M10 20a7 7 0 0 1 14 0z" fill="#7FD3A0" /><path d="M17 13v-3" /><rect x="9" y="20" width="16" height="9" fill="#FFFFFF" /><path d="M4 29V12l1.5-3L7 12v17M27 29V12l1.5-3 1.5 3v17" /><path d="M15 29v-4a2 2 0 0 1 4 0v4" /></>)}
      {icon === "Brick" && (<><path d="M4 29V15l7-5v5l7-5v5l7-5v5l5-3v17z" fill="#E8A584" /><path d="M9 21h4M17 21h4M9 25h4M17 25h4" /></>)}
      {icon === "63" && (<><path d="M12 30 14 4h6l2 26z" fill="#F2C863" /><path d="M13.5 12h7M13 20h8" /></>)}
      {icon === "City" && (<><rect x="4" y="14" width="9" height="16" fill="#C9B8EE" /><rect x="13" y="6" width="10" height="24" fill="#FFFFFF" /><rect x="23" y="17" width="7" height="13" fill="#C9B8EE" /><path d="M16 11h4M16 16h4M16 21h4" /></>)}
      {icon === "Lotte" && (<><path d="M17 2 12 30h10z" fill="#9FD0F0" /><path d="M4 30c3-3 6-4 8-4M30 30c-3-3-6-4-8-4" /></>)}
    </svg>
  );
}
