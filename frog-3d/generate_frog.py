#!/usr/bin/env python3
"""
Hang ech (frog hide) cho be thuy sinh - tao file STL de in 3D.

Ky thuat: mo ta hinh bang ham khoang cach co dau (SDF), hop nhat muot, khoet
khoang mieng, roi dung marching cubes de ra luoi tam giac.
Chia doi theo mat phang doi xung x=0 -> 2 nua trai/phai, mat cat phang de in.

Don vi: mm.   x = trai-phai (rong), y = truoc-sau (dai, mieng huong -y), z = cao.
Chay:  python3 generate_frog.py [--res 0.6]
"""
import argparse
import os
import numpy as np
import trimesh
from skimage import measure

# ------------------------- THAM SO (chinh o day) -------------------------
P = dict(
    # dau (hop bo tron)
    head_c=(0, -30, 53), head_b=(70, 62, 57), head_r=26,
    # than sau
    rear_c=(0, 40, 47), rear_b=(58, 58, 50), rear_r=35,
    # mat
    eye_c=(36, -50, 111), eye_r=20,
    # khoang mieng (elip x-z, keo dai ve sau roi bo tron)
    cav_cz=55, cav_rx=56, cav_rz=42, cav_y0=-10, cav_tail=55,
    # lo thoat nuoc o san khoang
    drain_r=2.2, drain_pitch=9.0, drain_xmax=27, drain_ymin=-75, drain_ymax=30,
    # dot xanh dam (noi len nhe, chi de trang tri khi in 1 mau)
    spot_h=0.9,
    # chot dinh vi (chot rieng, in rieng)
    pin_d=6.0, pin_len=14.0, pin_clear=0.25,
)
# cac socket chot tren mat cat x=0: (y, z)
PIN_POS = [(60, 28), (60, 72), (82, 50), (80, 82)]

# dot: (huong tu tam than, ban kinh)  -- chi khai bao x>0, tu dong doi xung
SPOTS = [
    ((0.55, 0.25, 1.00), 13),
    ((1.00, 0.55, 0.65), 14),
    ((0.95, 1.15, 0.15), 12),
    ((0.35, 1.00, 0.95), 11),
    ((1.00, -0.55, 0.45), 11),
    ((0.65, 0.05, 0.95), 7),
]
# ------------------------------------------------------------------------


def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25


def rbox(X, Y, Z, c, b, r):
    qx = np.abs(X - c[0]) - (b[0] - r)
    qy = np.abs(Y - c[1]) - (b[1] - r)
    qz = np.abs(Z - c[2]) - (b[2] - r)
    out = np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qy, 0) ** 2 + np.maximum(qz, 0) ** 2)
    return out + np.minimum(np.maximum(np.maximum(qx, qy), qz), 0) - r


def ell(X, Y, Z, c, r):
    d = np.sqrt(((X - c[0]) / r[0]) ** 2 + ((Y - c[1]) / r[1]) ** 2 + ((Z - c[2]) / r[2]) ** 2)
    return (d - 1) * min(r)


def sph(X, Y, Z, c, r):
    return np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - r


def body_sdf(X, Y, Z):
    """Than ech (chua khoet mieng). Doi xung qua x=0 bang |x|."""
    X = np.abs(X)
    p = P
    d = smin(rbox(X, Y, Z, p['head_c'], p['head_b'], p['head_r']),
             rbox(X, Y, Z, p['rear_c'], p['rear_b'], p['rear_r']), 20)
    # dui sau + ban chan sau + ngon
    d = smin(d, ell(X, Y, Z, (60, 52, 32), (17, 40, 30)), 14)
    d = smin(d, ell(X, Y, Z, (62, 14, 9), (16, 32, 9)), 8)
    for dx in (-10, 0, 10):
        d = smin(d, sph(X, Y, Z, (62 + dx, -22, 6.5), 6.5), 6)
    # chan truoc + ngon
    d = smin(d, ell(X, Y, Z, (58, -70, 10), (21, 22, 10)), 8)
    for dx in (-14, 0, 14):
        d = smin(d, sph(X, Y, Z, (58 + dx, -93, 7), 7), 6)
    # vien moi quanh mieng (ong elip)
    e = (np.sqrt((X / 63.0) ** 2 + ((Z - 55) / 50.0) ** 2) - 1) * 50.0
    d = smin(d, np.sqrt(e * e + (Y + 85) ** 2) - 8, 8)
    # mat + con ngươi noi
    ec = p['eye_c']
    d = smin(d, sph(X, Y, Z, ec, p['eye_r']), 10)
    d = smin(d, sph(X, Y, Z, (ec[0] - 3, ec[1] - 11, ec[2] + 2), 12.5), 3)
    return d


def find_surface(o, dirs):
    """Tim diem tren be mat than theo tia tu o (bisect)."""
    pts = []
    for d in dirs:
        d = np.asarray(d, float)
        d /= np.linalg.norm(d)
        lo, hi = 0.0, 200.0
        for _ in range(40):
            mid = (lo + hi) / 2
            q = o + d * mid
            v = body_sdf(np.array([q[0]]), np.array([q[1]]), np.array([q[2]]))[0]
            if v < 0:
                lo = mid
            else:
                hi = mid
        pts.append(o + d * lo)
    return pts


def build_field(X, Y, Z, spot_pts, half=True):
    p = P
    d = body_sdf(X, Y, Z)
    # dot noi
    for (c, (_, r)) in zip(spot_pts, SPOTS):
        cap = np.maximum(sph(X, Y, Z, c, r), d - p['spot_h'])
        d = np.minimum(d, cap)
    # mat phang day phang
    d = np.maximum(d, -Z)
    # khoang mieng
    Xa = np.abs(X)
    s = np.sqrt((Xa / p['cav_rx']) ** 2 + ((Z - p['cav_cz']) / p['cav_rz']) ** 2
                + (np.maximum(Y - p['cav_y0'], 0) / p['cav_tail']) ** 2)
    cav = (s - 1) * p['cav_rz']
    # mo phia truoc: tat ca y < cav_y0 la hinh tru elip keo ra truoc
    d = np.maximum(d, -cav)
    # lo thoat nuoc (luoi) xuyen san khoang
    pitch, rr = p['drain_pitch'], p['drain_r']
    gx = (np.round(Xa / pitch) * pitch)
    gy = (np.round((Y - p['drain_ymin']) / pitch) * pitch + p['drain_ymin'])
    hole = np.sqrt((Xa - gx) ** 2 + (Y - gy) ** 2) - rr
    hole = np.maximum(hole, np.maximum(Xa - p['drain_xmax'], np.maximum(Y - p['drain_ymax'], p['drain_ymin'] - Y)))
    hole = np.maximum(hole, np.maximum(-Z - 1, Z - 20))   # chi khoan qua san
    # hole bi gioi han o z<20: tru la hinh hop => ta dung -(hole) de khoet
    d = np.maximum(d, -hole)
    # mui: 2 lo nho tren mat truoc
    for sx in (-1, 1):
        d = np.maximum(d, -sph(X, Y, Z, (sx * 14, -80, 103), 3.0))
    # o cam chot tren mat cat (chi ap dung cho nua x>=0)
    if half:
        r = p['pin_d'] / 2 + p['pin_clear']
        for (py, pz) in PIN_POS:
            cyl = np.maximum(np.sqrt((Y - py) ** 2 + (Z - pz) ** 2) - r, np.maximum(-X - 1, X - 8.5))
            d = np.maximum(d, -cyl)
        d = np.maximum(d, -X)  # chi giu nua x>=0
    return d


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--res', type=float, default=0.6)
    ap.add_argument('--out', default=os.path.dirname(os.path.abspath(__file__)))
    a = ap.parse_args()
    h = a.res

    spot_pts = find_surface(np.array([0.0, 20.0, 60.0]), [s[0] for s in SPOTS])

    xs = np.arange(-2 * h, 90 + h, h) + h / 2   # lech nua o: mat cat khong trung dung nut luoi
    ys = np.arange(-108, 108 + h, h)
    zs = np.arange(-2 * h, 135 + h, h) + h / 2
    F = np.empty((len(xs), len(ys), len(zs)), np.float32)
    Y, Z = np.meshgrid(ys, zs, indexing='ij')
    for i, x in enumerate(xs):  # tung lat de tiet kiem RAM
        F[i] = build_field(np.full_like(Y, x), Y, Z, spot_pts).astype(np.float32)

    verts, faces, _, _ = measure.marching_cubes(F, 0.0037, spacing=(h, h, h))
    verts += np.array([xs[0], ys[0], zs[0]])
    m = trimesh.Trimesh(verts, faces, process=True)
    trimesh.repair.fix_normals(m)
    print('raw tris', len(m.faces), 'watertight', m.is_watertight)
    os.makedirs(a.out, exist_ok=True)
    left = m
    right = m.copy()
    right.vertices[:, 0] *= -1
    right.invert()
    left.export(os.path.join(a.out, 'ech_nua_phai_x+.stl'))
    right.export(os.path.join(a.out, 'ech_nua_trai_x-.stl'))

    pin = trimesh.creation.cylinder(radius=P['pin_d'] / 2, height=P['pin_len'], sections=48)
    pin.export(os.path.join(a.out, 'chot_dinh_vi_x4.stl'))

    print('watertight:', left.is_watertight, 'tris:', len(left.faces))
    print('bounds half (mm):', left.bounds.round(1).tolist())
    print('volume half (cm3):', round(left.volume / 1000, 1))


if __name__ == '__main__':
    main()
