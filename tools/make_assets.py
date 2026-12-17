#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#fda4af"; ACCENT2 = "#fb923c"; HERO = "floating"; TITLE = "ARA 1177 · Neurodiversity Diary"; SUB = "Days as floating cards"
CARDS = [('AVG MOOD', '6.08'), ('AVG SLEEP', '6.83 h'), ('TREND', '+1.5')]
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), hx("#2b1218")); d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([-200, -240, 460, 340], fill=hx(ACCENT) + (52,))
    d.ellipse([800, 430, 1380, 920], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 36, 620, 92], 28, fill=(255,255,255,18), outline=(255,255,255,45))
    d.text((72, 50), TITLE, font=font(25, True), fill=(245,245,255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i*72
        d.rounded_rectangle([x, 36, x+60, 92], 28, fill=hx(ACCENT) if i == 0 else (255,255,255,20))
        d.text((x+15, 52), lab, font=font(20, True), fill=(20,16,30) if i == 0 else (230,230,240))
    d.text((52, 118), SUB, font=font(29, True), fill=(248,248,255))
    d.rounded_rectangle([48, 180, 700, 690], 32, fill=(255,255,255,15), outline=(255,255,255,48), width=2)
    if HERO == "spiral":
        pts = []
        for i in range(220):
            a = i/219*math.pi*5.2 + t*0.5; r = 14 + i/219*205
            pts.append((374 + r*math.cos(a), 435 + r*math.sin(a)))
        d.line(pts, fill=hx(ACCENT), width=9, joint="curve")
        for i, v in enumerate([13, 9, 6, 4, 2]):
            a = (i+1)/6*math.pi*5.2 + t*0.5; r = 40 + v*15
            x, y = 374 + r*math.cos(a), 435 + r*math.sin(a); rr = 13 + v
            d.ellipse([x-rr, y-rr, x+rr, y+rr], fill=hx(ACCENT2) + (215,), outline=(255,255,255), width=3)
        d.ellipse([340, 401, 408, 469], fill=hx(ACCENT))
        d.text((356, 418), "58", font=font(30, True), fill=(27,15,56))
    elif HERO == "heatmap":
        labels = [("WORK","FOCUS",3),("WORK","SENSORY",9),("WORK","COMM.",5),("WORK","ROUTINE",4),
                  ("SCHOOL","FOCUS",7),("SCHOOL","SENSORY",6),("SCHOOL","COMM.",8),("SCHOOL","ROUTINE",5),
                  ("HOME","FOCUS",2),("HOME","SENSORY",7),("HOME","COMM.",3),("HOME","ROUTINE",6)]
        for i, (a, b, v) in enumerate(labels):
            x = 84 + (i % 4)*150; y = 224 + (i//4)*148
            alpha = int(50 + 19*v*(0.85+0.15*t))
            d.rounded_rectangle([x, y, x+134, y+130], 20, fill=hx(ACCENT) + (alpha,), outline=(255,255,255,60))
            d.text((x+14, y+12), a, font=font(16, True), fill=(235,255,250))
            d.text((x+14, y+34), b, font=font(16, True), fill=(235,255,250))
            d.text((x+14, y+66), str(v), font=font(42, True), fill=(255,255,255))
    elif HERO == "floating":
        days = [("12-10", "5.0"), ("12-11", "6.5"), ("12-12", "4.5"), ("12-13", "7.0"), ("12-14", "6.0"), ("12-15", "7.5")]
        for i, (day, v) in enumerate(days):
            x = 84 + (i % 3)*202; y = 232 + (i//3)*220 + int(10*math.sin(t*6.28 + i))
            d.rounded_rectangle([x, y, x+182, y+178], 28, fill=(255,255,255,26), outline=hx(ACCENT) + (200,), width=3)
            d.text((x+20, y+18), day, font=font(20, True), fill=hx(ACCENT))
            d.text((x+20, y+58), v, font=font(56, True), fill=(255,255,255))
            d.text((x+20, y+130), "MOOD / HUMOR", font=font(15, True), fill=(245,220,224))
    else:  # thermometer
        x0, y0, x1, y1 = 300, 230, 380, 600
        d.rounded_rectangle([x0, y0, x1, y1], 40, fill=(255,255,255,22), outline=(255,255,255,120), width=4)
        fill = 0.55 + 0.23*t
        d.rounded_rectangle([x0+10, y1-(y1-y0)*fill, x1-10, y1-6], 30, fill=hx(ACCENT) + (235,))
        d.ellipse([282, 566, 398, 682], fill=hx(ACCENT2), outline=(255,255,255), width=4)
        for i in range(6):
            yy = y1 - i*(y1-y0)/5
            d.line([(x1+16, yy), (x1+52, yy)], fill=(255,255,255,170), width=4)
            d.text((x1+62, yy-13), str(i*20), font=font(20), fill=(230,245,210))
        d.text((120, 300), "70%", font=font(64, True), fill=(255,255,255))
        d.text((122, 378), "COVERAGE", font=font(22, True), fill=hx(ACCENT))
    for i, (lab, val) in enumerate(CARDS):
        y = 180 + i*132
        d.rounded_rectangle([732, y, 1152, y+112], 28, fill=(255,255,255,17), outline=(255,255,255,45))
        d.text((762, y+18), lab, font=font(19, True), fill=hx(ACCENT))
        d.text((762, y+48), val, font=font(38, True), fill=(255,255,255))
    return img
def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.35).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i/11) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
if __name__ == "__main__":
    main()
