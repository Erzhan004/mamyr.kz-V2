from pathlib import Path

out = Path(__file__).resolve().parents[1] / "assets" / "images" / "real"
out.mkdir(parents=True, exist_ok=True)

svgs = {
    "cat-stone.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E8EEE9"/><stop offset="1" stop-color="#D7E0D9"/></linearGradient>
<linearGradient id="pack" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6B7368"/><stop offset="1" stop-color="#3F463F"/></linearGradient>
<pattern id="fiber" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8 L8 0" stroke="#B9C0B4" stroke-width="1" opacity=".35"/></pattern>
</defs>
<rect width="640" height="480" rx="28" fill="url(#bg)"/>
<rect x="110" y="90" width="420" height="300" rx="18" fill="url(#pack)"/>
<rect x="130" y="110" width="380" height="210" rx="10" fill="#9AA297"/>
<rect x="130" y="110" width="380" height="210" rx="10" fill="url(#fiber)"/>
<rect x="150" y="340" width="180" height="28" rx="6" fill="#9A7B45"/>
<text x="160" y="360" font-family="Manrope,Arial,sans-serif" font-size="16" fill="#FFF" font-weight="700">STONE WOOL</text>
</svg>""",
    "cat-glass.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F2EFE6"/><stop offset="1" stop-color="#E4DFD2"/></linearGradient>
<linearGradient id="roll" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#E8C84A"/><stop offset="1" stop-color="#C9A62E"/></linearGradient>
</defs>
<rect width="640" height="480" rx="28" fill="url(#bg)"/>
<ellipse cx="320" cy="250" rx="210" ry="120" fill="#1C3324" opacity=".08"/>
<rect x="140" y="150" width="360" height="170" rx="85" fill="url(#roll)"/>
<rect x="165" y="175" width="310" height="120" rx="60" fill="#F3E08A" opacity=".55"/>
<path d="M180 230c40-30 90-30 130 0s90 30 130 0" stroke="#8A7020" stroke-width="8" stroke-linecap="round" opacity=".35"/>
<path d="M180 260c40-30 90-30 130 0s90 30 130 0" stroke="#8A7020" stroke-width="6" stroke-linecap="round" opacity=".25"/>
<text x="200" y="380" font-family="Manrope,Arial,sans-serif" font-size="22" fill="#1C3324" font-weight="700">GLASS WOOL ROLL</text>
</svg>""",
    "cat-vapor.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#EAF1F4"/><stop offset="1" stop-color="#D8E4EA"/></linearGradient>
</defs>
<rect width="640" height="480" rx="28" fill="url(#bg)"/>
<rect x="120" y="120" width="400" height="240" rx="16" fill="#2B4A63"/>
<path d="M140 170c70 24 110-24 180 0s110-24 180 0v40c-70-24-110 24-180 0s-110 24-180 0v-40z" fill="#79A7C8" opacity=".85"/>
<path d="M140 230c70 24 110-24 180 0s110-24 180 0v40c-70-24-110 24-180 0s-110 24-180 0v-40z" fill="#A9C9DD" opacity=".7"/>
<path d="M140 290c70 24 110-24 180 0s110-24 180 0" stroke="#E8F2F8" stroke-width="3" opacity=".5"/>
<text x="170" y="400" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">VAPOR / HYDRO MEMBRANE</text>
</svg>""",
    "cat-xps.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F3EEE6"/><stop offset="1" stop-color="#E7DED1"/></linearGradient>
</defs>
<rect width="640" height="480" rx="28" fill="url(#bg)"/>
<g transform="translate(90 90)">
  <rect x="40" y="40" width="340" height="220" rx="12" fill="#E07A2F" transform="rotate(-8 210 150)"/>
  <rect x="90" y="70" width="340" height="220" rx="12" fill="#F09645" transform="rotate(4 260 180)"/>
  <rect x="120" y="100" width="300" height="40" rx="6" fill="#FFF4E8" opacity=".75"/>
  <text x="140" y="128" font-family="Manrope,Arial,sans-serif" font-size="22" fill="#7A3A10" font-weight="700">XPS BOARD</text>
</g>
</svg>""",
    "cat-rubber.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<rect width="640" height="480" rx="28" fill="#E8EEE9"/>
<path d="M120 300c0-90 70-150 160-150s160 60 160 150" stroke="#1C1C1C" stroke-width="54" stroke-linecap="round"/>
<path d="M150 295c0-65 50-110 130-110s130 45 130 110" stroke="#333" stroke-width="28" stroke-linecap="round"/>
<path d="M190 290c0-35 30-60 90-60s90 25 90 60" stroke="#9A7B45" stroke-width="10" stroke-linecap="round" opacity=".55"/>
<text x="160" y="390" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">RUBBER PIPE INSULATION</text>
</svg>""",
    "cat-tech.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<rect width="640" height="480" rx="28" fill="#EAF0EB"/>
<circle cx="320" cy="230" r="120" fill="#1C3324" opacity=".1"/>
<circle cx="320" cy="230" r="78" stroke="#2A4634" stroke-width="34"/>
<circle cx="320" cy="230" r="34" fill="#9A7B45"/>
<path d="M320 90v36M320 334v36M160 230h36M444 230h36" stroke="#2A4634" stroke-width="10" stroke-linecap="round" opacity=".45"/>
<text x="170" y="400" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">TECHNICAL INSULATION</text>
</svg>""",
    "cat-cover.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<rect width="640" height="480" rx="28" fill="#F1EEE6"/>
<path d="M110 330 L320 120 L530 330 Z" fill="#2A4634" opacity=".85"/>
<path d="M170 330 L320 180 L470 330 Z" fill="#9A7B45" opacity=".55"/>
<path d="M210 330 L320 230 L430 330 Z" fill="#D5E0D8" opacity=".5"/>
<text x="170" y="390" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">COVERING MATERIALS</text>
</svg>""",
    "cat-dowel.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<rect width="640" height="480" rx="28" fill="#E8EEEA"/>
<rect x="292" y="90" width="56" height="260" rx="14" fill="#1C3324"/>
<rect x="268" y="78" width="104" height="48" rx="12" fill="#9A7B45"/>
<path d="M308 180h24M308 230h24M308 280h24" stroke="#D5E0D8" stroke-width="6" stroke-linecap="round"/>
<text x="190" y="400" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">DOWELS &amp; FIXINGS</text>
</svg>""",
    "cat-other.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none">
<rect width="640" height="480" rx="28" fill="#E7EEE9"/>
<rect x="120" y="140" width="140" height="170" rx="20" fill="#1C3324" opacity=".85"/>
<rect x="250" y="120" width="140" height="170" rx="20" fill="#9A7B45" opacity=".7"/>
<rect x="380" y="150" width="140" height="170" rx="20" fill="#2A4634" opacity=".8"/>
<text x="180" y="390" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">RELATED PRODUCTS</text>
</svg>""",
    "prod-hero.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E7EEE9"/><stop offset="1" stop-color="#D5E0D8"/></linearGradient>
<pattern id="fiber" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 L10 0" stroke="#C2C9BD" stroke-width="1.2" opacity=".4"/></pattern>
</defs>
<rect width="800" height="600" rx="36" fill="url(#bg)"/>
<rect x="150" y="90" width="360" height="420" rx="28" fill="#1C3324" transform="rotate(-7 330 300)"/>
<rect x="175" y="130" width="300" height="250" rx="16" fill="#8F978C" transform="rotate(-7 325 255)"/>
<rect x="175" y="130" width="300" height="250" rx="16" fill="url(#fiber)" transform="rotate(-7 325 255)"/>
<rect x="340" y="140" width="300" height="360" rx="28" fill="#2A4634" opacity=".75" transform="rotate(8 490 320)"/>
<rect x="200" y="420" width="180" height="36" rx="8" fill="#9A7B45" transform="rotate(-7 290 438)"/>
<text x="220" y="444" font-family="Manrope,Arial,sans-serif" font-size="18" fill="#FFF" font-weight="700" transform="rotate(-7 290 438)">URSA GEO</text>
</svg>""",
    "prod-1.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none"><rect width="640" height="480" rx="28" fill="#E7EEE9"/><rect x="150" y="90" width="250" height="300" rx="22" fill="#1C3324" transform="rotate(-6 275 240)"/><rect x="175" y="130" width="190" height="170" rx="12" fill="#9AA297" transform="rotate(-6 270 215)"/><rect x="300" y="120" width="220" height="280" rx="22" fill="#2A4634" opacity=".7" transform="rotate(7 410 260)"/><text x="220" y="420" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">URSA GEO P-15</text></svg>""",
    "prod-2.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none"><rect width="640" height="480" rx="28" fill="#EAF1ED"/><rect x="170" y="110" width="300" height="250" rx="18" fill="#5C655B"/><rect x="190" y="130" width="260" height="180" fill="#A7AFA4"/><path d="M210 180h220M210 210h180M210 240h200" stroke="#6E776D" stroke-width="8" opacity=".4"/><text x="200" y="420" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">ECOVER LIGHT 35</text></svg>""",
    "prod-3.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none"><rect width="640" height="480" rx="28" fill="#F3EEE6"/><rect x="120" y="120" width="280" height="200" rx="12" fill="#E07A2F" transform="rotate(-5 260 220)"/><rect x="220" y="150" width="280" height="200" rx="12" fill="#F09645" transform="rotate(6 360 250)"/><rect x="250" y="180" width="200" height="36" rx="6" fill="#FFF4E8"/><text x="170" y="420" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">PENOPLEK FOUNDATION</text></svg>""",
    "prod-4.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" fill="none"><rect width="640" height="480" rx="28" fill="#EAF1F4"/><rect x="140" y="130" width="360" height="210" rx="14" fill="#2B4A63"/><path d="M160 180c60 20 100-20 160 0s100-20 160 0v50c-60-20-100 20-160 0s-100 20-160 0v-50z" fill="#79A7C8"/><path d="M160 250c60 20 100-20 160 0s100-20 160 0" stroke="#E8F2F8" stroke-width="4" opacity=".55"/><text x="220" y="420" font-family="Manrope,Arial,sans-serif" font-size="20" fill="#1C3324" font-weight="700">ISOSPAN A / B</text></svg>""",
}

for name, content in svgs.items():
    path = out / name
    path.write_text(content)
    print(f"wrote {name} ({path.stat().st_size}b)")
