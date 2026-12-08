"""Cut three 9:16 Conviction ads (30-45 s, their ambassador spec) from their own product clips
and site captures. Silent, captioned, 1080x1920, 30 fps."""
import os, subprocess, sys
FF = r"C:\D\tools\scrapling-venv\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
D = os.path.dirname(os.path.abspath(__file__))
os.chdir(D)
os.makedirs("seg", exist_ok=True); os.makedirs("txt", exist_ok=True); os.makedirs("out", exist_ok=True)
B700, B500, MONO, SERIF = "fonts/it700.ttf", "fonts/it500.ttf", "fonts/fmono.ttf", "fonts/iserif-it.ttf"
INK, PAPER, NAVY, GREEN, GRAY = "0x0b0b0c", "0xf3f3f1", "0x101b46", "0x16a34a", "0x6b6b70"
W, H, FPS = 1080, 1920, 30
n = [0]


def tf(s):
    n[0] += 1
    p = f"txt/t{n[0]}.txt"
    open(p, "w", encoding="utf-8").write(s)
    return p


def text(lines, y0, size, color, font=B700, delay=0.15, step=0.12, gap=1.12, x="(w-text_w)/2"):
    out = []
    for i, ln in enumerate(lines):
        d = delay + i * step
        p = f"clip((t-{d})/0.55\\,0\\,1)"
        y = f"{y0 + int(i * size * gap)}+50*pow(1-{p}\\,3)"
        out.append(f"drawtext=fontfile={font}:textfile={tf(ln)}:fontsize={size}:fontcolor={color}:x={x}:y={y}:alpha={p}")
    return out


def label(s, color=GRAY, y=1790):
    return f"drawtext=fontfile={MONO}:textfile={tf(s)}:fontsize=30:fontcolor={color}:x=(w-text_w)/2:y={y}:alpha=clip((t-0.4)/0.5\\,0\\,1)"


def run(args, name):
    r = subprocess.run([FF, "-v", "error", "-y", *args, "-r", str(FPS), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-preset", "medium", f"seg/{name}.mp4"], capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[:2500]); sys.exit(1)
    return f"seg/{name}.mp4"


def card(name, dur, lines, bg=INK, fg="white", size=128, lab=None, sub=None, y0=None):
    total = len(lines) * size * 1.12 + (90 if sub else 0)
    y0 = y0 or int((H - total) / 2) - 60
    f = text(lines, y0, size, fg)
    if sub:
        f += text([sub], int(y0 + len(lines) * size * 1.12 + 40), 54, "0xb8b8bc" if bg in (INK, NAVY) else GRAY, font=B500, delay=0.15 + len(lines) * 0.12 + 0.2)
    if lab:
        f.append(label(lab, "0x8a8a8e", 300))
    vf = ",".join(f)
    return run(["-f", "lavfi", "-i", f"color=c={bg}:s={W}x{H}:d={dur}:r={FPS}", "-vf", vf, "-t", str(dur)], name)


def clipscene(name, dur, cap, src, crop, speed=1.0, lab="CONVICTION · PAPER TRADE, SIMULATED MONEY"):
    cw, ch, cx, cy = crop
    pw = 1040; ph = int(pw * ch / cw) // 2 * 2
    py = 720
    fc = (f"[1:v]setpts=PTS/{speed},fps={FPS},loop=-1:size=2000,trim=duration={dur},setpts=PTS-STARTPTS,"
          f"crop={cw}:{ch}:{cx}:{cy},scale={int(pw*1.07)//2*2}:{int(ph*1.07)//2*2},"
          f"crop={pw}:{ph}:x='(iw-ow)*(0.5+0.5*sin(t/{dur}*3.1416-1.5708))':y='(ih-oh)/2',"
          f"pad={pw+4}:{ph+4}:2:2:color=0xdcdcd8[c];"
          f"[0:v][c]overlay=x=(W-w)/2:y={py}+60*pow(1-clip(t/0.6\\,0\\,1)\\,3):format=auto,"
          + ",".join(text(cap, 300, 92, INK) + [label(lab)]) + "[v]")
    return run(["-f", "lavfi", "-i", f"color=c={PAPER}:s={W}x{H}:d={dur}:r={FPS}", "-i", src, "-filter_complex", fc, "-map", "[v]", "-t", str(dur)], name)


def stillscene(name, dur, cap, img, box, lab="CONVICTION · CONVICTIONTRADE.AI"):
    x0, y0, x1, y1 = box
    bw, bh = x1 - x0, y1 - y0
    pw = 1000; ph = int(pw * bh / bw)
    py = 1640 - ph if ph > 760 else 820
    fc = (f"[1:v]crop={bw}:{bh}:{x0}:{y0},scale={pw*2}:{ph*2},"
          f"zoompan=z='1+0.0016*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={int(dur*FPS)}:s={pw}x{ph}:fps={FPS},"
          f"pad={pw+4}:{ph+4}:2:2:color=0xdcdcd8[c];"
          f"[0:v][c]overlay=x=(W-w)/2:y={py}+60*pow(1-clip(t/0.6\\,0\\,1)\\,3):format=auto,"
          + ",".join(text(cap, 300, 92, INK) + [label(lab)]) + "[v]")
    return run(["-f", "lavfi", "-i", f"color=c={PAPER}:s={W}x{H}:d={dur}:r={FPS}", "-loop", "1", "-i", img, "-filter_complex", fc, "-map", "[v]", "-t", str(dur)], name)


def endcard(name, dur, line1, line2, line3=None):
    f = [f"[1:v]scale=640:-1[l];[0:v][l]overlay=x=(W-w)/2:y=640+40*pow(1-clip((t-0.1)/0.6\\,0\\,1)\\,3):format=auto"]
    ls = [x for x in (line1, line2, line3) if x]
    f += text(ls, 900, 84, INK, font=B700, delay=0.45)
    f += text(["Free to start · convictiontrade.ai"], 900 + int(len(ls) * 84 * 1.12) + 80, 46, NAVY, font=B500, delay=0.9)
    f.append(f"drawtext=fontfile={MONO}:textfile={tf('Paper trading shown. Backtests use past data and do not predict results.')}:fontsize=21:fontcolor={GRAY}:x=(w-text_w)/2:y=1760")
    f.append(f"drawtext=fontfile={MONO}:textfile={tf('Not investment advice. Trading involves risk.')}:fontsize=21:fontcolor={GRAY}:x=(w-text_w)/2:y=1800")
    fc = f[0] + "," + ",".join(f[1:]) + "[v]"
    return run(["-f", "lavfi", "-i", f"color=c={PAPER}:s={W}x{H}:d={dur}:r={FPS}", "-loop", "1", "-i", "logo.png", "-filter_complex", fc, "-map", "[v]", "-t", str(dur)], name)


def join(name, segs, xf=0.35):
    durs = [float(subprocess.run([FF, "-i", s], capture_output=True, text=True).stderr.split("Duration: ")[1].split(",")[0].split(":")[2]) for s in segs]
    ins = sum([["-i", s] for s in segs], [])
    fc, last, off = "", "[0:v]", 0.0
    for i in range(1, len(segs)):
        off += durs[i - 1] - xf
        fc += f"{last}[{i}:v]xfade=transition=fade:duration={xf}:offset={off:.3f}[x{i}];"
        last = f"[x{i}]"
    total = sum(durs) - xf * (len(segs) - 1)
    # thin navy progress bar along the top: a live element for sound-off viewing
    fc += f"color=c={NAVY}:s={W}x10:d={total:.2f}:r={FPS}[bar];{last}[bar]overlay=x=-W+W*t/{total:.2f}:y=0[v]"
    r = subprocess.run([FF, "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", "[v]", "-r", str(FPS), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", f"out/{name}.mp4"], capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[:2500]); sys.exit(1)
    print(name, round(total, 2), "s")


C1, C2, C3, C4 = "clips/01-strategy-builder.mp4", "clips/02-backtesting.mp4", "clips/03-paper-deployment.mp4", "clips/04-connect-brokerage.mp4"
K1, K2, K3, K4 = (784, 490, 240, 60), (816, 510, 230, 95), (832, 520, 180, 70), (1120, 700, 80, 50)

which = sys.argv[1:] or ["a", "b", "c"]
if "a" in which:  # 23/5 market hours
    join("conviction-23-5", [
        card("a1", 4.2, ["US stocks now", "trade at 3 AM."], lab="NEW MARKET HOURS · 23/5"),
        card("a2", 3.4, ["You'll be", "asleep."], bg=NAVY, sub="Your trade idea won't be."),
        clipscene("a3", 6.0, ["Say the trade", "in plain words."], C1, K1, speed=0.9),
        clipscene("a4", 5.2, ["It tests it on", "past years first."], C2, K2, speed=0.6),
        clipscene("a5", 5.2, ["Try it with", "fake money."], C3, K3, speed=0.8),
        stillscene("a6", 5.2, ["Then it watches", "the market all night."], "m_00.png", (180, 1380, 1000, 2160)),
        endcard("a7", 5.0, "Got an idea?", "Turn it into a trade."),
    ])
if "b" in which:  # TradingView switchers (their own banner line)
    join("conviction-tradingview", [
        card("b1", 4.2, ["Paying for", "TradingView", "to stare at charts?"], size=112),
        card("b2", 3.2, ["Describe the", "setup instead."], bg=NAVY),
        clipscene("b3", 6.0, ["Type it the way", "you'd say it."], C1, K1, speed=0.9),
        clipscene("b4", 5.0, ["It builds it and", "backtests it."], C2, K2, speed=0.6),
        stillscene("b5", 5.0, ["Stocks, options, crypto,", "odds. One chat."], "m_02.png", (40, 1300, 1130, 2200)),
        clipscene("b6", 5.0, ["On the broker you", "already use."], C4, K4, speed=0.6),
        endcard("b7", 5.0, "Overpaying for", "TradingView?", "Try Conviction free."),
    ])
if "c" in which:  # a hunch becomes a strategy
    join("conviction-hunch", [
        card("c1", 4.6, ["“When Anthropic", "goes public, buy", "Nvidia calls.”"], size=112, lab="A HUNCH, TYPED INTO CONVICTION"),
        card("c2", 3.2, ["That's a whole", "trade now."], bg=NAVY, sub="Entry, exit, worst case. Written for you."),
        clipscene("c3", 6.6, ["Your hunch,", "as a strategy."], C1, K1, speed=0.85),
        clipscene("c4", 5.0, ["See how it would", "have done."], C2, K2, speed=0.6),
        stillscene("c5", 5.4, ["Use one market", "to trade another."], "m_04.png", (60, 660, 1110, 1490)),
        clipscene("c6", 5.0, ["Paper trade it.", "Go live when ready."], C3, K3, speed=0.8),
        endcard("c7", 5.0, "Say what you think", "will happen."),
    ])
