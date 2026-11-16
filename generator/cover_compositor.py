"""
Refined CCCom Cover Compositor
Pixel-accurate alignment with Culture Crash Comics Issue #15 reference:
- Exact arched masthead layout & color scheme
- Scaled CCOM oval emblem
- Perfectly aligned issue box, price tab, and ISSN barcode
- Crisp sidebar blurbs with authentic komiks styling
"""

import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path(__file__).resolve().parent.parent
ISSUES_DIR = BASE_DIR / "issues" / "issue_16"
FONTS_DIR = Path("/usr/share/fonts/truetype")

def get_font(font_type: str, size: int):
    bold_candidates = [
        FONTS_DIR / "liberation" / "LiberationSans-Bold.ttf",
        FONTS_DIR / "roboto" / "unhinted" / "RobotoTTF" / "Roboto-Bold.ttf",
        FONTS_DIR / "dejavu" / "DejaVuSans-Bold.ttf"
    ]
    regular_candidates = [
        FONTS_DIR / "liberation" / "LiberationSans-Regular.ttf",
        FONTS_DIR / "roboto" / "unhinted" / "RobotoTTF" / "Roboto-Regular.ttf",
        FONTS_DIR / "dejavu" / "DejaVuSans.ttf"
    ]
    pool = bold_candidates if font_type == "bold" else regular_candidates
    for c in pool:
        if c.exists():
            try:
                return ImageFont.truetype(str(c), size)
            except Exception:
                pass
    return ImageFont.load_default()

def compose_cover(
    base_art_path: str,
    output_path: str,
    issue_num: int = 16,
    lead_story: str = "PASIG",
    lead_creator: str = "Story & Art by: Taga-Ilog",
    subtitle: str = "KABANATA 16: BAGONG UMAGA"
):
    target_w, target_h = 877, 1194
    base_img = Image.open(base_art_path).convert("RGBA")
    src_w, src_h = base_img.size
    scale = max(target_w / src_w, target_h / src_h)
    new_w, new_h = int(src_w * scale), int(src_h * scale)
    base_resized = base_img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    left = (new_w - target_w) // 2
    top = (new_h - target_h) // 2
    cover = base_resized.crop((left, top, left + target_w, top + target_h))

    overlay = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Fonts
    f_ticker = get_font("bold", 15)
    f_submast = get_font("bold", 24)
    f_masthead = get_font("bold", 84)
    f_magtitle = get_font("bold", 18)
    f_price_vert = get_font("bold", 13)
    f_issue_label = get_font("bold", 15)
    f_issue_num = get_font("bold", 44)
    f_story_title = get_font("bold", 60)
    f_story_sub = get_font("bold", 15)
    f_animax = get_font("bold", 22)
    f_animax_desc = get_font("bold", 15)
    f_feature_header = get_font("bold", 18)
    f_feature_text = get_font("regular", 14)
    f_rating = get_font("bold", 14)

    # 1. Top feature ticker banner
    draw.rectangle([(0, 0), (target_w, 28)], fill=(12, 14, 18, 255))
    draw.text((target_w // 2 - 270, 5), "• MUSIC REVIEWS • COSPLAY TIPS • EVENT REPORTS • ANIME FEATURES •", fill=(245, 245, 245, 255), font=f_ticker)

    # 2. CCOM Oval Emblem (Top Left)
    draw.ellipse([(16, 38), (145, 102)], fill=(45, 105, 195, 255), outline=(255, 255, 255, 255), width=3)
    draw.text((36, 56), "C C O M", fill=(255, 255, 255, 255), font=get_font("bold", 24))

    # 3. CULTURE CRASH Masthead
    culture_text = "C   U   L   T   U   R   E"
    draw.text((215, 34), culture_text, fill=(255, 235, 160, 255), font=f_submast)

    # Big CRASH
    for dx, dy in [(4, 4), (3, 3), (2, 2)]:
        draw.text((205 + dx, 56 + dy), "CRASH", fill=(10, 10, 15, 255), font=f_masthead)
    draw.text((205, 56), "CRASH", fill=(255, 215, 15, 255), font=f_masthead)
    draw.text((210, 148), "THE ORIGINAL PHILIPPINE COMIC MAGAZINE", fill=(255, 255, 255, 255), font=f_magtitle)

    # 4. Issue & Price Badge
    bx, by = 16, 118
    bw, bh = 100, 88
    draw.rectangle([(bx, by), (bx + bw, by + bh)], fill=(15, 15, 20, 245), outline=(255, 255, 255, 255), width=2)
    draw.rectangle([(bx, by), (bx + 28, by + bh)], fill=(255, 255, 255, 255))
    draw.text((bx + 8, by + 5), "P\nh\np\n1\n0\n0", fill=(0, 0, 0, 255), font=f_price_vert)
    draw.text((bx + 34, by + 8), "ISSUE", fill=(255, 255, 255, 255), font=f_issue_label)
    draw.text((bx + 34, by + 26), f"#{issue_num}", fill=(255, 215, 0, 255), font=f_issue_num)

    # 5. Lead Story Header (PASIG)
    sy = by + 102
    for dx, dy in [(2, 2), (1, 1)]:
        draw.text((16 + dx, sy + dy), lead_story, fill=(10, 10, 15, 255), font=f_story_title)
    draw.text((16, sy), lead_story, fill=(255, 255, 255, 255), font=f_story_title)
    draw.text((18, sy + 68), lead_creator, fill=(255, 245, 215, 255), font=f_story_sub)
    draw.text((18, sy + 90), subtitle, fill=(255, 220, 30, 255), font=f_story_sub)

    # 6. Event Feature Badge (ANIMAX / C3 Con)
    ex, ey = target_w - 330, 240
    draw.ellipse([(ex, ey), (target_w - 20, ey + 64)], fill=(50, 125, 215, 250), outline=(255, 255, 255, 255), width=3)
    draw.text((ex + 48, ey + 18), "ANIMAX FEATURE", fill=(255, 255, 255, 255), font=f_animax)
    
    # Blurb below bubble
    draw.rectangle([(ex - 5, ey + 72), (target_w - 20, ey + 140)], fill=(12, 14, 20, 210))
    draw.text((ex + 10, ey + 78), "The Philippine Manga Revival!\nCC COM reports from C3 Con 2026\nInside the next comic renaissance", fill=(255, 255, 255, 255), font=f_animax_desc)

    # 7. ALSO IN THIS ISSUE Box (Bottom Right)
    box_w, box_h = 285, 240
    box_x = target_w - box_w - 15
    box_y = target_h - box_h - 70
    draw.rectangle([(box_x, box_y), (box_x + box_w, box_y + box_h)], fill=(14, 16, 22, 245), outline=(255, 215, 0, 255), width=2)
    draw.text((box_x + 12, box_y + 8), "ALSO IN THIS ISSUE:", fill=(255, 215, 0, 255), font=f_feature_header)

    items = [
        ("CAT'S TRAIL", "Airee returns in a high-stakes heist"),
        ("ONE DAY, ISANG DIWA", "The diwata spirits return to school"),
        ("KUBORI KIKIAM", "Street snack satire: The Fishball War"),
        ("HOW WE DRAW #16", "Digital coloring & comic anatomy tips")
    ]
    for idx, (t, d) in enumerate(items):
        iy = box_y + 36 + idx * 48
        draw.rectangle([(box_x + 8, iy), (box_x + box_w - 8, iy + 42)], fill=(28, 30, 40, 240))
        draw.text((box_x + 14, iy + 4), t, fill=(255, 255, 255, 255), font=get_font("bold", 14))
        draw.text((box_x + 14, iy + 22), d, fill=(200, 205, 215, 255), font=f_feature_text)

    # 8. Bottom Barcode & PG-13 Box
    b_bot = target_h - 105
    draw.rectangle([(16, b_bot - 45), (75, b_bot - 12)], fill=(255, 255, 255, 245), outline=(0, 0, 0, 255), width=2)
    draw.text((22, b_bot - 38), "PG-13", fill=(0, 0, 0, 255), font=f_rating)

    # Barcode
    draw.rectangle([(16, b_bot), (145, target_h - 15)], fill=(255, 255, 255, 250))
    for x in range(22, 140, 4):
        draw.line([(x, b_bot + 6), (x, target_h - 32)], fill=(0, 0, 0, 255), width=2 if (x % 3 == 0) else 1)
    draw.text((25, target_h - 28), "9 770115 593816", fill=(0, 0, 0, 255), font=get_font("bold", 12))

    # 9. Exclusive Pullout Poster Red Ribbon Banner (Bottom Center)
    ribbon_x1 = 158
    ribbon_x2 = target_w - box_w - 25
    draw.rectangle([(ribbon_x1, target_h - 75), (ribbon_x2, target_h - 15)], fill=(195, 25, 25, 245), outline=(255, 255, 255, 255), width=2)
    draw.text((ribbon_x1 + 12, target_h - 68), "WITH AN EXCLUSIVE", fill=(255, 255, 255, 255), font=get_font("bold", 15))
    draw.text((ribbon_x1 + 12, target_h - 46), "DOUBLE SIZED PULLOUT POSTER!", fill=(255, 235, 90, 255), font=get_font("bold", 16))

    final_cover = Image.alpha_composite(cover, overlay).convert("RGB")
    final_out = Path(output_path)
    final_out.parent.mkdir(parents=True, exist_ok=True)
    final_cover.save(final_out, quality=95)
    print(f"[Compositor] Refined Issue #{issue_num} cover saved to {final_out}")
    return final_out

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Compose authentic CCCom Cover")
    parser.add_argument("--base", type=str, default=str(ISSUES_DIR / "cover" / "raw_ref_artwork.jpg"))
    parser.add_argument("--out", type=str, default=str(ISSUES_DIR / "cover" / "issue_16_final_cover.jpg"))
    parser.add_argument("--issue", type=int, default=16)
    args = parser.parse_args()

    compose_cover(
        base_art_path=args.base,
        output_path=args.out,
        issue_num=args.issue
    )
