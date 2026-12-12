# Nudge each walkthrough photo toward one shared look (warm cream, soft light).
# Shifts color balance (Lab a/b) and brightness partway toward a target taken from the photos that already match.
import sys, os, numpy as np, cv2
SRC = '/home/claude/ahead-prototype/'
OUT = SRC + 'assets/feeding/fw/g/'
os.makedirs(OUT, exist_ok=True)
REF = ['assets/feeding/burp-tummy.jpg', 'assets/feeding/fw/real-wait.jpg', 'assets/feeding/nb-burp.jpg', 'assets/feeding/fw/real-offer.jpg']
def lab(p):
    im = cv2.imread(SRC + p, cv2.IMREAD_COLOR); return cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
T = np.mean([lab(p).reshape(-1, 3).mean(0) for p in REF], 0)
def grade(p, k_ab=0.65, k_l=0.5):
    L = lab(p); m = L.reshape(-1, 3).mean(0)
    L[..., 0] += (T[0] - m[0]) * k_l
    L[..., 1] += (T[1] - m[1]) * k_ab; L[..., 2] += (T[2] - m[2]) * k_ab
    out = cv2.cvtColor(np.clip(L, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)
    h, w = out.shape[:2]; s = min(1, 900 / max(h, w))
    if s < 1: out = cv2.resize(out, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
    name = os.path.splitext(os.path.basename(p))[0] + '.jpg'
    cv2.imwrite(OUT + name, out, [cv2.IMWRITE_JPEG_QUALITY, 86]); return 'assets/feeding/fw/g/' + name
if __name__ == '__main__':
    for p in sys.argv[1:]: print(grade(p))
