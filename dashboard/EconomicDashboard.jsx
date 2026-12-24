import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Label,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine
} from "recharts";

const C = {
  bg:"#0a0a0f", card:"#13131a", border:"#1e1e2e",
  accent:"#6c63ff", green:"#22c55e", red:"#ef4444",
  yellow:"#f59e0b", cyan:"#06b6d4", orange:"#f97316",
  text:"#e2e8f0", muted:"#64748b", white:"#ffffff",
  gold:"#fbbf24", silver:"#94a3b8", panic:"#ff0080",
};

// HISTORY (Jan 2020 → Thu Dec 24 2026 · "Thu Dec 24 ◀" = pre-market snapshot ~5-7 AM ET: index values are Wednesday's closes moved by the futures change [est]; VIX, WTI (February contract) and gold futures are pre-market readings; yields are Wednesday's closes)
const HISTORY = [
  { m:"Jan 2020",  sp:3258,  nq:9251,  dj:28860, yr10:1.88, yr2:1.58, fedF:1.625, cpi:2.5, unemp:3.5, vix:18.84, oil:58.0,  gold:1580 },
  { m:"Apr 2020",  sp:2912,  nq:8948,  dj:23723, yr10:0.64, yr2:0.22, fedF:0.125, cpi:0.3, unemp:14.7,vix:34.15, oil:18.84, gold:1680 },
  { m:"Jul 2020",  sp:3271,  nq:10745, dj:26428, yr10:0.53, yr2:0.11, fedF:0.125, cpi:1.0, unemp:10.2,vix:24.46, oil:40.27, gold:1975 },
  { m:"Oct 2020",  sp:3270,  nq:10911, dj:26502, yr10:0.87, yr2:0.15, fedF:0.125, cpi:1.2, unemp:6.9, vix:38.02, oil:35.79, gold:1879 },
  { m:"Jan 2021",  sp:3714,  nq:12888, dj:29982, yr10:1.09, yr2:0.12, fedF:0.125, cpi:1.4, unemp:6.7, vix:23.1,  oil:52.2,  gold:1847 },
  { m:"Apr 2021",  sp:4181,  nq:13949, dj:33875, yr10:1.63, yr2:0.16, fedF:0.125, cpi:4.2, unemp:6.1, vix:18.61, oil:63.58, gold:1768 },
  { m:"Jul 2021",  sp:4395,  nq:14672, dj:35116, yr10:1.22, yr2:0.19, fedF:0.125, cpi:5.4, unemp:5.4, vix:18.24, oil:73.95, gold:1815 },
  { m:"Oct 2021",  sp:4605,  nq:15498, dj:35819, yr10:1.56, yr2:0.47, fedF:0.125, cpi:6.2, unemp:4.6, vix:16.26, oil:83.57, gold:1783 },
  { m:"Jan 2022",  sp:4515,  nq:14261, dj:34725, yr10:1.78, yr2:0.97, fedF:0.125, cpi:7.5, unemp:4.0, vix:24.83, oil:88.15, gold:1796 },
  { m:"Apr 2022",  sp:4132,  nq:12854, dj:33240, yr10:2.89, yr2:2.44, fedF:0.5,   cpi:8.3, unemp:3.6, vix:33.40, oil:104.7, gold:1911 },
  { m:"Jul 2022",  sp:4130,  nq:12824, dj:32845, yr10:2.65, yr2:2.89, fedF:2.375, cpi:8.5, unemp:3.5, vix:21.33, oil:98.62, gold:1764 },
  { m:"Oct 2022",  sp:3901,  nq:10971, dj:32732, yr10:4.05, yr2:4.48, fedF:3.125, cpi:7.7, unemp:3.7, vix:25.88, oil:87.27, gold:1640 },
  { m:"Jan 2023",  sp:4077,  nq:11621, dj:34086, yr10:3.52, yr2:4.22, fedF:4.625, cpi:6.4, unemp:3.4, vix:19.40, oil:78.87, gold:1924 },
  { m:"Apr 2023",  sp:4170,  nq:13181, dj:33875, yr10:3.57, yr2:4.34, fedF:5.125, cpi:4.9, unemp:3.4, vix:15.78, oil:75.67, gold:1990 },
  { m:"Jul 2023",  sp:4589,  nq:15138, dj:35559, yr10:3.97, yr2:4.87, fedF:5.375, cpi:3.2, unemp:3.5, vix:13.63, oil:81.80, gold:1969 },
  { m:"Oct 2023",  sp:4194,  nq:13138, dj:33035, yr10:4.93, yr2:5.02, fedF:5.375, cpi:3.2, unemp:3.9, vix:21.35, oil:82.46, gold:1983 },
  { m:"Jan 2024",  sp:4887,  nq:17137, dj:38150, yr10:4.03, yr2:4.42, fedF:5.375, cpi:3.1, unemp:3.7, vix:14.35, oil:77.82, gold:2035 },
  { m:"Apr 2024",  sp:5035,  nq:17442, dj:37986, yr10:4.68, yr2:4.98, fedF:5.375, cpi:3.5, unemp:3.9, vix:18.71, oil:82.63, gold:2330 },
  { m:"Jul 2024",  sp:5460,  nq:18352, dj:40842, yr10:4.19, yr2:4.45, fedF:5.375, cpi:2.9, unemp:4.3, vix:18.59, oil:77.91, gold:2448 },
  { m:"Oct 2024",  sp:5874,  nq:20058, dj:42233, yr10:4.28, yr2:4.14, fedF:4.875, cpi:2.4, unemp:4.1, vix:23.16, oil:69.26, gold:2786 },
  { m:"Jan 2025",  sp:5996,  nq:21101, dj:44882, yr10:4.52, yr2:4.27, fedF:4.375, cpi:2.9, unemp:4.0, vix:18.12, oil:73.92, gold:2835 },
  { m:"Apr 2025",  sp:5611,  nq:17899, dj:40669, yr10:4.21, yr2:3.82, fedF:4.375, cpi:2.3, unemp:4.2, vix:25.64, oil:58.07, gold:3290 },
  { m:"Jul 2025",  sp:6060,  nq:22010, dj:43888, yr10:4.40, yr2:3.97, fedF:4.125, cpi:2.7, unemp:4.3, vix:16.43, oil:66.50, gold:3350 },
  { m:"Oct 2025",  sp:6650,  nq:23100, dj:47200, yr10:4.85, yr2:4.55, fedF:3.875, cpi:3.2, unemp:4.3, vix:15.82, oil:79.40, gold:3620 },
  { m:"Jan 2026",  sp:7120,  nq:24500, dj:49100, yr10:5.10, yr2:4.80, fedF:3.75,  cpi:3.5, unemp:4.2, vix:18.40, oil:85.20, gold:3720 },
  { m:"Apr 2026",  sp:7350,  nq:25100, dj:50200, yr10:5.25, yr2:4.85, fedF:3.75,  cpi:3.6, unemp:4.2, vix:17.20, oil:90.50, gold:3820 },
  { m:"Jul 2026",  sp:7580,  nq:25800, dj:51200, yr10:5.30, yr2:4.90, fedF:3.75,  cpi:3.7, unemp:4.2, vix:14.80, oil:93.20, gold:3880 },
  { m:"Sep 16",    sp:7600,  nq:26000, dj:51400, yr10:5.00, yr2:4.70, fedF:4.00,  cpi:3.7, unemp:4.2, vix:16.00, oil:95.00, gold:3900  },
  { m:"Oct 14",    sp:7719,  nq:26693, dj:51621, yr10:5.31, yr2:4.91, fedF:4.00,  cpi:3.7, unemp:4.2, vix:16.5,  oil:95.62, gold:3940  },
  { m:"Oct 16",    sp:7659,  nq:26140, dj:52002, yr10:5.10, yr2:4.75, fedF:4.00,  cpi:3.7, unemp:4.2, vix:19.99, oil:101.41,gold:3970  },
  { m:"Oct 23",    sp:7624,  nq:25955, dj:52215, yr10:4.999,yr2:4.72, fedF:4.00,  cpi:3.7, unemp:4.2, vix:19.45, oil:103.27,gold:4025  },
  { m:"Oct 27",    sp:7723,  nq:26478, dj:52378, yr10:4.99, yr2:4.71, fedF:4.00,  cpi:3.7, unemp:4.2, vix:17.0,  oil:102.0, gold:4050  },
  { m:"Oct 28",    sp:7744,  nq:26549, dj:52475, yr10:5.024,yr2:4.706,fedF:4.00,  cpi:3.7, unemp:4.2, vix:16.91, oil:101.54,gold:4040  },
  { m:"Oct 29",    sp:7720,  nq:26185, dj:52343, yr10:4.98, yr2:4.68, fedF:4.00,  cpi:3.6, unemp:4.2, vix:17.20, oil:102.0, gold:4032  },
  { m:"Oct 30",    sp:7580,  nq:25437, dj:51770, yr10:4.95, yr2:4.62, fedF:4.00,  cpi:3.6, unemp:4.2, vix:19.8,  oil:101.5, gold:3998  },
  { m:"Nov 2",     sp:7541,  nq:25164, dj:51984, yr10:4.90, yr2:4.58, fedF:4.00,  cpi:3.6, unemp:4.2, vix:21.15, oil:97.65, gold:3951  },
  { m:"Nov 3",     sp:7558,  nq:25120, dj:52180, yr10:4.91, yr2:4.57, fedF:4.00,  cpi:3.6, unemp:4.2, vix:21.40, oil:98.50, gold:3905  },
  { m:"Nov 4",     sp:7689,  nq:26050, dj:53356, yr10:4.89, yr2:4.57, fedF:4.00,  cpi:3.6, unemp:4.2, vix:16.61, oil:88.12, gold:4073  },
  { m:"Nov 5 ◀",  sp:7700,  nq:25920, dj:53740, yr10:4.89, yr2:4.58, fedF:4.00,  cpi:3.6, unemp:4.2, vix:16.83, oil:87.5,  gold:4110  },
  { m:"Nov 6 ◀",  sp:7354,  nq:24350, dj:51523, yr10:4.84, yr2:4.58, fedF:4.00,  cpi:3.6, unemp:4.2, vix:26.78, oil:90.52, gold:4090  },
  { m:"Sat Nov 7 ◀", sp:7377, nq:24579, dj:51286, yr10:4.86, yr2:4.51, fedF:4.00, cpi:3.6, unemp:4.1, vix:25.64, oil:90.34, gold:4080 },
  { m:"Sun Nov 8 ◀", sp:7377, nq:24579, dj:51286, yr10:4.86, yr2:4.51, fedF:4.00, cpi:3.7, unemp:4.1, vix:25.64, oil:90.34, gold:4080 },
  { m:"Mon Nov 9 ◀", sp:7414, nq:24653, dj:51748, yr10:4.86, yr2:4.51, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.34, oil:88.09, gold:4120 },
  { m:"Tue Nov 10 ◀", sp:7557, nq:25190, dj:52573, yr10:4.864, yr2:4.51, fedF:4.00, cpi:3.7, unemp:4.1, vix:19.99, oil:85.23, gold:4083 },
  { m:"Wed Nov 11 ◀", sp:7577, nq:25420, dj:52247, yr10:4.99, yr2:4.74, fedF:4.00, cpi:3.7, unemp:4.1, vix:18.51, oil:87.08, gold:4055 },
  { m:"Thu Nov 12 ◀", sp:7593, nq:25275, dj:52540, yr10:5.00, yr2:4.74, fedF:4.00, cpi:3.7, unemp:4.1, vix:18.31, oil:85.83, gold:3952 },
  { m:"Fri Nov 13 ◀", sp:7612, nq:25400, dj:52380, yr10:5.12, yr2:4.88, fedF:4.00, cpi:3.7, unemp:4.1, vix:18.25, oil:88.18, gold:3899 },
  { m:"Sat Nov 14 ◀", sp:7562, nq:25136, dj:52348, yr10:5.15, yr2:4.90, fedF:4.00, cpi:3.7, unemp:4.1, vix:19.30, oil:88.56, gold:3883 },
  { m:"Sun Nov 15 ◀", sp:7562, nq:25136, dj:52348, yr10:5.15, yr2:4.90, fedF:4.00, cpi:3.7, unemp:4.1, vix:19.30, oil:88.56, gold:3883 },
  { m:"Mon Nov 16 ◀", sp:7534, nq:24887, dj:52358, yr10:5.15, yr2:4.90, fedF:4.00, cpi:3.7, unemp:4.1, vix:20.03, oil:88.39, gold:3873 },
  { m:"Tue Nov 17 ◀", sp:7391, nq:24450, dj:51390, yr10:5.12, yr2:4.90, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.54, oil:85.63, gold:3858 },
  { m:"Wed Nov 18 ◀", sp:7385, nq:24596, dj:50881, yr10:5.10, yr2:4.80, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.69, oil:83.96, gold:3849 },
  { m:"Thu Nov 19 ◀", sp:7406, nq:24920, dj:50480, yr10:5.07, yr2:4.80, fedF:4.00, cpi:3.7, unemp:4.1, vix:22.20, oil:82.83, gold:3718 },
  { m:"Fri Nov 20 ◀", sp:7128, nq:23516, dj:49082, yr10:5.00, yr2:4.71, fedF:4.00, cpi:3.7, unemp:4.1, vix:28.30, oil:82.52, gold:3584 },
  { m:"Sat Nov 21 ◀", sp:6910, nq:22618, dj:48147, yr10:4.92, yr2:4.63, fedF:4.00, cpi:3.7, unemp:4.1, vix:35.89, oil:83.98, gold:3535 },
  { m:"Sun Nov 22 ◀", sp:6910, nq:22618, dj:48147, yr10:4.92, yr2:4.63, fedF:4.00, cpi:3.7, unemp:4.1, vix:35.89, oil:83.98, gold:3535 },
  { m:"Mon Nov 23 ◀", sp:7110, nq:23410, dj:49160, yr10:4.95, yr2:4.61, fedF:4.00, cpi:3.7, unemp:4.1, vix:30.06, oil:82.02, gold:3621 },
  { m:"Tue Nov 24 ◀", sp:7173, nq:23670, dj:49377, yr10:4.92, yr2:4.63, fedF:4.00, cpi:3.7, unemp:4.1, vix:29.06, oil:80.02, gold:3629 },
  { m:"Wed Nov 25 ◀", sp:7094, nq:23145, dj:49608, yr10:4.90, yr2:4.63, fedF:4.00, cpi:3.7, unemp:4.1, vix:29.12, oil:81.77, gold:3559 },
  { m:"Thu Nov 26 ◀", sp:7183, nq:23586, dj:50183, yr10:4.85, yr2:4.61, fedF:4.00, cpi:3.7, unemp:4.1, vix:28.29, oil:83.68, gold:3590 },
  { m:"Fri Nov 27 ◀", sp:7305, nq:24080, dj:50800, yr10:4.85, yr2:4.61, fedF:4.00, cpi:3.7, unemp:4.1, vix:25.00, oil:85.50, gold:3650 },
  { m:"Sat Nov 28 ◀", sp:7297, nq:24130, dj:50775, yr10:4.94, yr2:4.69, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.81, oil:83.08, gold:3669 },
  { m:"Sun Nov 29 ◀", sp:7297, nq:24130, dj:50775, yr10:4.94, yr2:4.69, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.81, oil:83.08, gold:3669 },
  { m:"Mon Nov 30 ◀", sp:7334, nq:24347, dj:50902, yr10:4.94, yr2:4.69, fedF:4.00, cpi:3.7, unemp:4.1, vix:23.70, oil:83.66, gold:3678 },
  { m:"Tue Dec 1 ◀", sp:7375, nq:24580, dj:50890, yr10:4.93, yr2:4.74, fedF:4.00, cpi:3.7, unemp:4.1, vix:20.56, oil:83.50, gold:3635 },
  { m:"Wed Dec 2 ◀", sp:7400, nq:24610, dj:51060, yr10:5.05, yr2:4.84, fedF:4.00, cpi:3.7, unemp:4.1, vix:19.34, oil:87.62, gold:3630 },
  { m:"Thu Dec 3 ◀", sp:7357, nq:24566, dj:50950, yr10:5.06, yr2:4.85, fedF:4.00, cpi:3.7, unemp:4.1, vix:19.30, oil:86.0, gold:3740 },
  { m:"Fri Dec 4 ◀", sp:7342, nq:24380, dj:51044, yr10:5.08, yr2:4.85, fedF:4.00, cpi:3.7, unemp:4.1, vix:20.92, oil:83.5, gold:3665 },
  { m:"Fri Dec 4 NFP ◀", sp:7376, nq:24500, dj:51264, yr10:5.04, yr2:4.78, fedF:4.00, cpi:3.7, unemp:4.0, vix:20.07, oil:82.4, gold:3704 },
  { m:"Sat Dec 5 ◀", sp:7297, nq:24187, dj:50761, yr10:5.02, yr2:4.80, fedF:4.00, cpi:3.7, unemp:4.0, vix:21.7, oil:83.15, gold:3793 },
  { m:"Sun Dec 6 ◀", sp:7297, nq:24187, dj:50761, yr10:5.02, yr2:4.80, fedF:4.00, cpi:3.7, unemp:4.0, vix:21.7, oil:83.15, gold:3793 },
  { m:"Mon Dec 7 ◀", sp:7293, nq:24078, dj:50852, yr10:5.02, yr2:4.79, fedF:4.00, cpi:3.7, unemp:4.0, vix:22.08, oil:83.56, gold:3794 },
  { m:"Tue Dec 8 ◀", sp:7251, nq:23969, dj:50511, yr10:5.01, yr2:4.80, fedF:4.00, cpi:3.7, unemp:4.0, vix:22.11, oil:82.45, gold:3790 },
  { m:"Wed Dec 9 ◀", sp:7217, nq:23810, dj:50526, yr10:4.99, yr2:4.79, fedF:4.00, cpi:3.7, unemp:4.0, vix:22.66, oil:82.3, gold:3795 },
  { m:"Thu Dec 10 ◀", sp:7214, nq:23861, dj:50284, yr10:4.95, yr2:4.79, fedF:4.25, cpi:3.7, unemp:4.0, vix:21.00, oil:82.93, gold:3794 },
  { m:"Fri Dec 11 ◀", sp:7068, nq:23474, dj:49247, yr10:4.89, yr2:4.71, fedF:4.25, cpi:3.7, unemp:4.0, vix:25.20, oil:77.41, gold:3751 },
  { m:"Sat Dec 12 ◀", sp:7066, nq:23588, dj:48994, yr10:4.88, yr2:4.74, fedF:4.25, cpi:3.7, unemp:4.0, vix:23.25, oil:77.20, gold:3744 },
  { m:"Sun Dec 13 ◀", sp:7066, nq:23588, dj:48994, yr10:4.88, yr2:4.74, fedF:4.25, cpi:3.7, unemp:4.0, vix:23.25, oil:77.20, gold:3744 },
  { m:"Mon Dec 14 ◀", sp:7087, nq:23623, dj:49300, yr10:4.90, yr2:4.76, fedF:4.25, cpi:3.7, unemp:4.0, vix:23.25, oil:78.21, gold:3710 },
  { m:"Tue Dec 15 ◀", sp:7020, nq:23425, dj:48718, yr10:4.86, yr2:4.72, fedF:4.25, cpi:3.7, unemp:4.0, vix:24.61, oil:76.88, gold:3717 },
  { m:"Wed Dec 16 ◀", sp:6935, nq:23314, dj:47809, yr10:4.84, yr2:4.67, fedF:4.25, cpi:3.7, unemp:4.0, vix:25.40, oil:76.61, gold:3662 },
  { m:"Thu Dec 17 ◀", sp:7051, nq:23777, dj:48180, yr10:4.90, yr2:4.71, fedF:4.25, cpi:3.7, unemp:4.0, vix:23.77, oil:79.85, gold:3680 },
  { m:"Fri Dec 18 ◀", sp:7197, nq:24420, dj:48974, yr10:4.99, yr2:4.81, fedF:4.25, cpi:3.7, unemp:4.0, vix:20.38, oil:81.42, gold:3652 },
  { m:"Sat Dec 19 ◀", sp:7301, nq:24888, dj:49575, yr10:4.98, yr2:4.81, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.39, oil:81.25, gold:3656 },
  { m:"Sun Dec 20 ◀", sp:7301, nq:24888, dj:49575, yr10:4.98, yr2:4.81, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.39, oil:81.25, gold:3656 },
  { m:"Mon Dec 21 ◀", sp:7344, nq:25057, dj:49763, yr10:4.98, yr2:4.81, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.59, oil:80.88, gold:3644 },
  { m:"Tue Dec 22 ◀", sp:7325, nq:24727, dj:49865, yr10:5.01, yr2:4.86, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.73, oil:82.76, gold:3593 },
  { m:"Wed Dec 23 ◀", sp:7330, nq:24758, dj:49960, yr10:5.01, yr2:4.85, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.21, oil:81.47, gold:3623 },
  { m:"Thu Dec 24 ◀", sp:7395, nq:25104, dj:50257, yr10:5.02, yr2:4.86, fedF:4.25, cpi:3.7, unemp:4.0, vix:15.59, oil:81.04, gold:3661 },
];

const normData = HISTORY.map(r => ({
  m: r.m,
  "S&P 500":  +(r.sp  / HISTORY[0].sp  * 100).toFixed(1),
  "Nasdaq":   +(r.nq  / HISTORY[0].nq  * 100).toFixed(1),
  "Dow":      +(r.dj  / HISTORY[0].dj  * 100).toFixed(1),
  "Gold":     +(r.gold/ HISTORY[0].gold* 100).toFixed(1),
}));

const yield10v2 = HISTORY.map(r => ({
  m: r.m,
  "10Y": r.yr10,
  "2Y":  r.yr2,
}));

// Wed Dec 23 closes: 2Y 4.86%, 5Y 4.87%, 10Y ~5.02-5.03% (5.02% per Eurasia Business News and TheStreet Pro; 5.03% per Strategitz, Swingfolio and Closing Look), 30Y 5.42% (Eurasia Business News; Strategitz).
// 3M 4.42%, 6M 4.61% and 1Y 4.74% are Friday's (Dec 18) Treasury par yields carried forward [est]; 3Y, 7Y and 20Y are interpolated [est].
const YIELD_CURVE = [
  { tenor:"3M", rate:4.42 },
  { tenor:"6M", rate:4.61 },
  { tenor:"1Y", rate:4.74 },
  { tenor:"2Y", rate:4.86 },
  { tenor:"3Y", rate:4.86 },
  { tenor:"5Y", rate:4.87 },
  { tenor:"7Y", rate:4.93 },
  { tenor:"10Y",rate:5.02 },
  { tenor:"20Y",rate:5.26 },
  { tenor:"30Y",rate:5.42 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: Base = latest close rounded to 25; Bull/Bear = close × (1 ± VIX/100 × √(days/252)), rounded to 25.
// Inputs: close 7,378.44 (Wed Dec 23), VIX 15.68 (Wed Dec 23 close), 5 NYSE sessions left (Dec 24, 28-31) → move 2.21%. No Base tilt.
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7550, desc:"The Santa Claus window that began today delivers: chip stocks keep recovering while President Trump holds the export bill or signals changes, China holds off on retaliation under the trade truce now extended to July 10, 2027, and the Dec 30 FOMC minutes add nothing to January hike bets, letting the 10-year slip back below 5%. The S&P gains about 2.3% to roughly 7,550, still about 3.4% below its Oct 6 record of 7,818.93." },
  { label:"Base",  color:"#f59e0b", y2026:7375, desc:"Thin holiday trading keeps the S&P near Wednesday's 7,378.44 close. January hike odds stay near 85% after the hot core PCE print, oil holds in the low $80s, and the chip bill stays undecided until close to its deadline. The year ends near 7,375." },
  { label:"Bear",  color:"#ef4444", y2026:7225, desc:"Trump signs the chip bill and China answers with broader export curbs such as rare earths, or the Dec 30 minutes point to more hikes and push the 10-year further above 5%. The VIX climbs back toward 20 and the S&P slides to near 7,225, giving back about 2.1% but still up for the year." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7378.44;   // Wed Dec 23, 2026 close (latest close)
function retStr(target, base) {
  const r = (target / base - 1) * 100;
  return (r >= 0 ? "+" : "") + r.toFixed(1) + "%";
}
const fmt2 = n => n.toLocaleString("en-US", { minimumFractionDigits:2, maximumFractionDigits:2 });

const TABS = ["All Indicators","Equities","Yields","Macro & Gold","Drivers","Calendar","VIX Guide"];

const cur = HISTORY[HISTORY.length - 1];

function pct(a, b) { return (((a - b) / b) * 100).toFixed(2); }

const CARDS = [
  {
    label:"S&P 500 — Rebound, Futures Up", val:"7,378.44", change:"Wed +0.82% · futures +0.2-0.3%",
    dir:1,
    detail:"The S&P 500 rose 60.37 points (0.82%) Wednesday to 7,378.44, its highest close since Dec 3, more than erasing Tuesday's loss (Eurasia Business News; TheStreet Pro; Yahoo Finance). All 11 sectors rose and 406 S&P 500 stocks gained against 92 that fell (TheStreet Pro). Early Thursday, S&P 500 E-minis were up 16.5 points (0.22%) at 5:11 AM ET (Reuters) and 0.27% by 6:54 AM ET (Benzinga), near 7,459. Stocks close early at 1:00 PM ET today. Shown in green.",
    hist:{ "1D":"+0.82% Wed", "WTD":"+"+pct(7378.44,7301.33)+"% vs Fri Dec 18", "1M":"+"+pct(7378.44,6910)+"%", "YTD":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Wed Dec 23 · futures early Thu Dec 24",
  },
  {
    label:"Nasdaq — Chips Rebound", val:"25,028.96", change:"Wed +1.14% · NQ +0.3%",
    dir:1,
    detail:"The Nasdaq Composite rose 282.98 points (1.14%) Wednesday to 25,028.96 and the Nasdaq-100 1.22% to 27,865.04, as chip stocks recovered part of Tuesday's selloff: the PHLX Semiconductor Index rose about 1.7% after a 4.6% drop Tuesday (Eurasia Business News; TheStreet Pro; Closing Look). Nasdaq-100 E-minis were up 0.3% at 5:11 AM ET Thursday (Reuters) and 0.34% by 6:54 AM ET (Benzinga). Shown in green.",
    hist:{ "1D":"+1.14% Wed", "WTD":"Comp +"+pct(25028.96,24888)+"%", "1M":"Comp +"+pct(25028.96,22618)+"%", "YTD":"Comp +"+pct(25028.96,23241.99)+"%" },
    ts:"Close Wed Dec 23 · futures early Thu Dec 24",
  },
  {
    label:"Dow Jones — Back Above 50,000", val:"50,106.46", change:"Wed +0.65% · futures +0.3%",
    dir:1,
    detail:"The Dow rose 325.23 points (0.65%) Wednesday to 50,106.46, closing back above 50,000 (Eurasia Business News; TheStreet Pro). Dow E-minis were up 150 points (0.3%) at 5:11 AM ET Thursday (Reuters); TipRanks also showed +0.3% before the bell. Shown in green.",
    hist:{ "1D":"+0.65% Wed", "WTD":"+"+pct(50106.46,49575)+"%", "1M":"+"+pct(50106.46,48147)+"%", "YTD":"+"+pct(50106.46,48063.29)+"%" },
    ts:"Close Wed Dec 23 · futures early Thu Dec 24",
  },
  {
    label:"VIX — 15.68, Lowest Since Oct 13", val:"15.68", change:"Wed -9.63% · ~15.6 pre-mkt",
    dir:1,
    detail:"The VIX fell 1.67 points (9.63%) Wednesday to 15.68 from 17.35 (Yahoo Finance; Investing.com; Cestrian), its lowest close since Oct 13 according to TheStreet Pro. It has fallen from 25.40 on Dec 15 and sits at the low end of the Normal (15-20) zone. Yahoo Finance showed about 15.59 early Thursday. The year-end scenarios use the official 15.68 close. Shown in green: falling volatility is supportive.",
    hist:{ "1D":"-9.63% Wed", "WTD":pct(15.68,17.39)+"%", "1M":pct(15.68,35.89)+"%", "YTD":pct(15.68,18.40)+"% vs Jan [est]" },
    ts:"Close Wed Dec 23 · pre-market Thu Dec 24",
  },
  {
    label:"Trade Truce — Extended to July 2027", val:"+6 months", change:"now runs to July 10, 2027",
    dir:1,
    detail:"Treasury Secretary Scott Bessent and Trade Representative Jamieson Greer said Wednesday the US and China agreed to extend their trade truce by six months, to July 10, 2027; it had been due to expire Jan 10 (Yahoo Finance; Al Jazeera; Fox Business). The announcement came about 10 minutes before the close and gave stocks a late lift (TheStreet Pro). China's Commerce Ministry confirmed the extension early Thursday, saying both sides will announce their own implementation steps (AP; Anadolu). A US official said the extension does not cover the US chip export-control bill (The Next Web, citing CNBC). Shown in green.",
    hist:{ "Old end":"Jan 10, 2027", "New end":"Jul 10, 2027", "Announced":"Wed Dec 23", "China":"Confirmed Thu Dec 24" },
    ts:"Yahoo Finance, Al Jazeera, Fox Business, TheStreet Pro, AP, Anadolu · Dec 23-24",
  },
  {
    label:"Chip Export Bill — Trump Warns of Trade War", val:"Unsigned", change:"decision due by ~Jan 1",
    dir:-1,
    detail:"President Trump has not said whether he will sign the chip export-control bill Congress sent him this week; he told The Wall Street Journal it could likely cause a large-scale trade war and hurt US agriculture (Eurasia Business News; Yahoo Finance). He received it Dec 21 and has until about Jan 1 to act (Eurasia Business News; Congress.gov). China has promised resolute countermeasures if it becomes law, and Reuters reported Beijing is considering broader export curbs; Fox Business reported a possible rare earth export ban (TheStreet Pro; Fox Business). Shown in red.",
    hist:{ "House":"331-0 Mon Dec 21", "Status":"Awaits Trump", "Deadline":"~Jan 1", "China":"Weighs curbs" },
    ts:"Eurasia Business News, Yahoo Finance, Fox Business, TheStreet Pro · Dec 23-24",
  },
  {
    label:"Nvidia — Recovered 4.4%", val:"$140.81", change:"Wed +4.36% · -0.2% pre-mkt",
    dir:1,
    detail:"Nvidia rose 4.36% Wednesday to $140.81, recovering most of Tuesday's 4.6% drop after S&P Global cut its credit rating to AA- (TheStreet Pro; Swingfolio; MarketScreener). It was down 0.21% at $140.52 in premarket trading Thursday as investors weighed a report that SpaceX could buy about $250 billion of Nvidia chips in 2027 along with export concerns (Benzinga, 6:54 AM ET). Shown in green.",
    hist:{ "1D":"+4.36% Wed", "Pre-mkt":"-0.21%", "Tue":"-4.60%", "Rating":"AA- (neg.)" },
    ts:"Close Wed Dec 23 · Benzinga pre-market Thu Dec 24",
  },
  {
    label:"Anthropic — Jumped 10.9%", val:"+10.92% Wed", change:"after -7.17% Tue",
    dir:1,
    detail:"Anthropic (ANT), a Nasdaq-100 member that is not in the S&P 500, rose 10.92% Wednesday, one of the day's biggest gainers, after falling 4.24% Monday and 7.17% Tuesday in its first two Nasdaq-100 sessions (Closing Look; Swingfolio; TheStreet Pro). Shown in green.",
    hist:{ "1D":"+10.92% Wed", "Tue":"-7.17%", "Mon":"-4.24%", "IPO":"$83 (Nov)" },
    ts:"Close Wed Dec 23",
  },
  {
    label:"Breadth — All 11 Sectors Up", val:"406 up / 92 down", change:"tech, industrials +1.3%",
    dir:1,
    detail:"All 11 S&P 500 sectors rose Wednesday, led by technology and industrials at about 1.3% each (TheStreet Pro; Closing Look). 406 S&P 500 stocks rose and 92 fell, and none fell 3% or more, against 34 on Tuesday (TheStreet Pro). The equal-weight S&P 500 rose about 0.7% (TheStreet Pro; Strategitz). Shown in green.",
    hist:{ "1D":"406 / 92", "Tue":"34 fell 3%+", "Leaders":"Tech, Industrials", "RSP":"+0.7%" },
    ts:"Close Wed Dec 23",
  },
  {
    label:"PCE — Core 3.4%, 3-Year High", val:"3.4% y/y", change:"core +0.2% m/m · above 3.3% exp.",
    dir:-1,
    detail:"Core PCE prices rose 0.2% in November and 3.4% from a year earlier, up from 3.3% in October and the highest since November 2023, above the 3.3% consensus (Bureau of Economic Analysis via CNBC, Stock Titan, Fox Business). Headline PCE rose 0.1% on the month and 3.8% on the year, above the 3.7% Dow Jones estimate (CNBC). Personal spending rose 0.4% (0.3% expected) and income 0.3% (TheStreet Pro; Eurasia Business News). Shown in red: firmer inflation supports more Fed hikes.",
    hist:{ "Core y/y":"3.4% (exp 3.3%)", "Core m/m":"+0.2%", "Headline":"3.8% y/y", "Spending":"+0.4%" },
    ts:"BEA, released Wed Dec 23, 8:30 AM ET",
  },
  {
    label:"GDP & Durables — Mixed", val:"Q3 GDP 4.3%", change:"durables -1.6% vs -0.6% exp.",
    dir:0,
    detail:"The third estimate of Q3 GDP held at 4.3% annualized, unrevised (Stock Titan; TheStreet Pro). November durable goods orders fell 1.6%, worse than the 0.6% drop expected, and October was revised to +0.1% from +0.2% (TheStreet Pro; Eurasia Business News; Reuters). Shown as neutral.",
    hist:{ "GDP":"4.3% (unrevised)", "Durables":"-1.6%", "Exp.":"-0.6%", "Oct (rev.)":"+0.1%" },
    ts:"BEA and Census, released Wed Dec 23, 8:30 AM ET",
  },
  {
    label:"Jobless Claims — 181K", val:"181K", change:"vs 188-190K exp. · cont. 1.652M",
    dir:0,
    detail:"Initial jobless claims were 181,000 for the week ended Dec 19, unchanged and below the 188,000-190,000 consensus, matching the lowest since May 1969 (TheStreet Pro; Eurasia Business News; TipRanks). Continuing claims fell to 1.652 million (1.68 million expected) and the four-week average was 184,500 (TheStreet Pro). The report came out Wednesday because federal offices are closed today. Shown as neutral: a tight labor market supports growth but also more hikes.",
    hist:{ "Initial":"181K", "Exp.":"188-190K", "Continuing":"1.652M", "4-wk avg":"184.5K" },
    ts:"Labor Department, released Wed Dec 23, 8:30 AM ET",
  },
  {
    label:"Housing — New Home Sales Plunge", val:"562K", change:"-11.1% m/m · Freddie Mac noon",
    dir:-1,
    detail:"November new home sales fell 11.1% to a 562,000 annual rate, the lowest since September 2022 and far below the roughly 650,000 expected, and were down 25.8% from a year earlier (TheStreet Pro; Eurasia Business News). MBA mortgage applications fell to a two-month low (RealtyWire). Freddie Mac's weekly mortgage rate is due today at noon ET; it was 7.15% on Dec 17 (TipRanks; Freddie Mac). Shown in red.",
    hist:{ "New home":"562K", "m/m":"-11.1%", "y/y":"-25.8%", "30Y (Dec 17)":"7.15%" },
    ts:"Census via TheStreet Pro, Dec 23 · Freddie Mac Dec 17",
  },
  {
    label:"Consumer Confidence — 92.2", val:"92.2", change:"-10.2 pts (Tue)",
    dir:-1,
    detail:"The Conference Board's consumer confidence index fell 10.2 points to 92.2 in December from a revised 102.4, below all estimates in a Bloomberg survey (Conference Board release, Tue Dec 22). The Expectations Index fell to 73.8, below the 80 level the board ties to recession risk. Shown in red.",
    hist:{ "Dec":"92.2", "Nov rev.":"102.4", "Expectations":"73.8", "Present":"119.9" },
    ts:"Conference Board, Tue Dec 22, 10:00 AM ET",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~83-85%",
    dir:-1,
    detail:"The Fed raised rates 25 bp to 4.00-4.25% on Dec 9, its second hike of 2026. Traders put the chance of a January hike at 85%, unchanged after the PCE report (TheStreet Pro, Wed close); TipRanks cited CME FedWatch at about 83% on Thursday, and Reuters said a quarter-point January hike is largely priced in. Minutes of the December meeting are due Wed Dec 30 at 2:00 PM ET (Federal Reserve Board calendar). Shown in red.",
    hist:{ "Jan hike":"~83-85%", "Next FOMC":"Jan 26-27", "Minutes":"Dec 30, 2 PM", "2026":"2 hikes (Sep, Dec)" },
    ts:"TheStreet Pro Dec 23 · TipRanks, Reuters Dec 24",
  },
  {
    label:"Fed Speakers — None Confirmed Today", val:"None confirmed", change:"Cook listed, not on Fed calendar",
    dir:0,
    detail:"The Federal Reserve Board's December calendar lists no speeches Dec 21-31 and says federal offices are closed today; Newsquawk's weekly calendar lists no Fed speakers either. TipRanks, Finviz and a Saint James trading note list a Governor Cook speech at 9:30 AM ET tied to NABE's Economic Policy Conference, which matches her Feb 24, 2026 NABE appearance on the Board calendar, so it is likely a stale calendar entry and is not treated as a scheduled event. Shown as neutral.",
    hist:{ "Fed Board":"None listed", "Cook 9:30":"Likely stale", "Offices":"Closed Dec 24", "Next":"Minutes Dec 30" },
    ts:"Federal Reserve Board calendar, Newsquawk · TipRanks, Finviz · Dec 23-24",
  },
  {
    label:"CPI — November In Line", val:"3.7% y/y", change:"Core 2.9% · m/m -0.1% · as expected",
    dir:0,
    detail:"November consumer prices fell 0.1% on the month and rose 3.7% from a year earlier; core prices rose 0.2% and 2.9% (BLS, released Thu Dec 10, 8:30 AM ET). All four matched the consensus. Shown as neutral.",
    hist:{ "1D":"—", "1W":"—", "1M":"Oct +0.4% m/m", "YTD":"Jan 3.5%" },
    ts:"BLS, released Thu Dec 10, 8:30 AM ET · next report Jan 13, 2027",
  },
  {
    label:"NFP — Nov -6K, Big Miss", val:"-6K", change:"Cons +86-90K · unemp 4.0%",
    dir:0,
    detail:"Nonfarm payrolls fell by 6,000 in November vs about +86,000 to +90,000 expected (BLS, released Fri Dec 4, 8:30 AM ET). Unemployment fell to 4.0% from 4.1%, partly because the labor force shrank. Shown as neutral: weaker jobs hurt growth but ease pressure for more Fed hikes.",
    hist:{ "1D":"—", "1W":"—", "1M":"Oct rev 144K", "YTD":"3-mo avg 47K" },
    ts:"Released Fri Dec 4, 8:30 AM ET · next report Jan 8, 2027",
  },
  {
    label:"10Y Yield — 5.02%", val:"5.02%", change:"5.02-5.03% Wed · 30Y 5.42%",
    dir:-1,
    detail:"The 10-year Treasury yield closed Wednesday at about 5.02-5.03% (5.02% per Eurasia Business News and TheStreet Pro; 5.03% per Strategitz, Swingfolio and Closing Look), roughly 1 bp higher on the day, and was about 5.02-5.03% early Thursday (TipRanks; Yahoo Finance). The 30-year closed at 5.42% and the 5-year at 4.87% (Strategitz; Eurasia Business News). Bonds close at 2:00 PM ET today. Shown in red: yields above 5% weigh on valuations.",
    hist:{ "1D":"~+1 bp", "WTD":"+"+(cur.yr10-4.98).toFixed(2)+" pp", "1M":"+"+(cur.yr10-4.92).toFixed(2)+" pp", "YTD":(cur.yr10-5.10).toFixed(2)+" pp vs Jan [est]" },
    ts:"Close Wed Dec 23",
  },
  {
    label:"2Y Yield — 4.86%", val:"4.86%", change:"+1 bp Wed · 2s10s 16 bp",
    dir:-1,
    detail:"The 2-year yield rose 1 bp Wednesday to 4.86% (Eurasia Business News; Strategitz; Closing Look), 61 bp above the top of the Fed's target range. The 2s10s spread is about 16 bp. Shown in red.",
    hist:{ "1D":"+1 bp Wed", "WTD":"+"+(cur.yr2-4.81).toFixed(2)+" pp", "1M":"+"+(cur.yr2-4.63).toFixed(2)+" pp", "YTD":"+"+(cur.yr2-4.80).toFixed(2)+" pp vs Jan [est]" },
    ts:"Close Wed Dec 23",
  },
  {
    label:"Crude Oil (WTI) — Fell 3.6%", val:"$81.29", change:"Wed -3.62% · Brent $90.65",
    dir:1,
    detail:"February WTI settled Wednesday at $81.29, down $3.05 (3.62%), and Brent at $90.65, down $3.25 (3.46%), giving back Tuesday's jump (Eurasia Business News; Strategitz). EIA data showed crude inventories rose 828,000 barrels against an expected decline (TheStreet Pro). Yahoo Finance showed WTI near $81.04 early Thursday. Oil and gold futures close at 1:45 PM ET today. Shown in green: lower oil is supportive.",
    hist:{ "1D":"-3.62% Wed", "Brent":"$90.65", "1M":pct(81.29,83.98)+"%", "YTD":pct(81.29,85.20)+"% vs Jan [est]" },
    ts:"Settlements Wed Dec 23 · pre-market Thu Dec 24",
  },
  {
    label:"Gold — Near $3,620 Spot", val:"$3,621.10", change:"spot +0.63% Wed · futures ~$3,650-3,660",
    dir:0,
    detail:"Spot gold was $3,621.10 at 4:32 PM ET Wednesday, up 0.63%, after trading as low as $3,576.20 early in the session (Eurasia Business News); Closing Look showed $3,620.73. Gold futures were about $3,650-3,662 early Thursday (Yahoo Finance). Shown as neutral.",
    hist:{ "1D":"+0.63% spot", "Silver":"$41.91", "1M":"+"+pct(3621.10,3535)+"%", "YTD":pct(3621.10,3720)+"% vs Jan [est]" },
    ts:"Spot 4:32 PM ET Wed Dec 23 · futures early Thu",
  },
  {
    label:"Dollar — 106.33", val:"DXY 106.33", change:"+0.21% Wed · near 21-month high",
    dir:0,
    detail:"The dollar index rose 0.21% Wednesday to 106.33, near its 21-month high of 106.65 from Dec 16 (Closing Look; Strategitz +0.16%; Kalshi/FXStreet for the Dec 16 high). Shown as neutral.",
    hist:{ "1D":"+0.21%", "High":"106.65 (Dec 16)", "Fri":"106.47", "YTD":"+8%+" },
    ts:"Close Wed Dec 23",
  },
  {
    label:"Bitcoin — Near $47-48K", val:"~$47-48K", change:"~$47.1K at Wed close",
    dir:0,
    detail:"Bitcoin traded around $47,000 at Wednesday's close (Closing Look ~$47,067; Yahoo Finance ~$47,022) after topping $49,000 overnight Tuesday (TheStreet Pro). Yahoo Finance showed about $48,259 early Thursday. Shown as neutral.",
    hist:{ "Wed close":"~$47.1K", "Thu early":"~$48.3K", "Tue":"~+6%", "IBIT Wed":"+5.5%" },
    ts:"Closing Look, TheStreet Pro, Yahoo Finance · Dec 23-24",
  },
  {
    label:"Pre-Market Movers — Rare Earths Slide", val:"MP -5.2%", change:"USAR -8.4% · CMRC +25%",
    dir:0,
    detail:"Rare earth miners fell premarket Thursday after Wednesday's surge, as the trade truce extension cut bets on Chinese supply curbs: MP Materials -5.2%, USA Rare Earth -8.4%, Critical Metals -4.5% (Reuters via Yahoo Finance). Commerce.com rose about 25% after agreeing to be bought by Haveli Investments for $4.15 a share in cash (Benzinga; Oninvest; company 8-K). Most Magnificent Seven stocks were higher; Micron and Intel edged lower (Reuters). Shown as neutral.",
    hist:{ "MP":"-5.2%", "USAR":"-8.4%", "CRML":"-4.5%", "CMRC":"+25%" },
    ts:"Reuters 5:11 AM ET, Benzinga · Thu Dec 24",
  },
  {
    label:"BoJ — 1.50%", val:"1.50%", change:"hiked Dec 18",
    dir:-1,
    detail:"The Bank of Japan raised its policy rate 25 bp to 1.50%, the highest since 1995, on Friday, Dec 18. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"+25 bp Fri Dec 18", "1M":"—", "YTD":"3 hikes in 2026" },
    ts:"BoJ decision, Fri Dec 18",
  },
  {
    label:"ECB — Hiked to 2.75%", val:"2.75%", change:"+25 bp Thu Dec 17",
    dir:-1,
    detail:"The European Central Bank raised its deposit rate 25 bp to 2.75% on Thursday, Dec 17. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"+25 bp Dec 17", "1M":"—", "YTD":"3 hikes (Jun, Sep, Dec)" },
    ts:"ECB decision, Thu Dec 17",
  },
  {
    label:"BoE — Held 4.00%, 5-4 Vote", val:"4.00%", change:"4 votes for 4.25%",
    dir:0,
    detail:"The Bank of England held Bank Rate at 4.00% on Thursday, Dec 17, in a 5-4 vote, with four members voting for a hike. Shown as neutral.",
    hist:{ "1D":"—", "1W":"Hold 5-4 Dec 17", "1M":"Hiked Nov", "YTD":"—" },
    ts:"BoE decision, Thu Dec 17",
  },
];

function Card({ card }) {
  const [open, setOpen] = useState(false);
  const isNeutral = card.dir === 0;
  const isPos = card.dir === 1;
  const neutral = card.change === "Held Oct 28" || card.change === "Oct print" ||
                  card.change.includes("Nov 6") || card.change.includes("Rev $") ||
                  card.change.includes("est") || card.change.includes("AMC") ||
                  card.change.includes("Held") || card.change.includes("release") ||
                  card.change.includes("8:30") || card.change.includes("10:00");
  const chgColor = (neutral || isNeutral) ? C.muted : isPos ? C.green : C.red;
  const valColor = isNeutral ? C.yellow : isPos ? C.green : C.red;
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{ background:C.card, border:`1px solid ${open ? C.accent : C.border}`, borderRadius:10,
        padding:"14px 16px", cursor:"pointer", transition:"border-color .2s",
        gridColumn: open ? "1 / -1" : undefined }}
    >
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div style={{ color:C.muted, fontSize:11, fontWeight:600, letterSpacing:1, textTransform:"uppercase" }}>{card.label}</div>
        <div style={{ color:chgColor, fontSize:12, fontWeight:700 }}>{card.change}</div>
      </div>
      <div style={{ color:valColor, fontSize:24, fontWeight:800, margin:"6px 0 4px" }}>{card.val}</div>
      {open && (
        <div style={{ marginTop:10, borderTop:`1px solid ${C.border}`, paddingTop:10 }}>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.6, marginBottom:10 }}>{card.detail}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:6 }}>
            {Object.entries(card.hist).map(([k,v]) => (
              <div key={k} style={{ background:C.bg, borderRadius:6, padding:"6px 8px" }}>
                <div style={{ color:C.muted, fontSize:10, marginBottom:2 }}>{k}</div>
                <div style={{ color:C.text, fontSize:12, fontWeight:700 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>As of: {card.ts}</div>
        </div>
      )}
    </div>
  );
}

function WhyMoving() {
  const blocks = [
    {
      color:C.green,
      title:"① BROAD REBOUND — S&P +0.82% to 7,378.44, Every Sector Up, Dow Back Above 50,000",
      body:"Stocks more than erased Tuesday's chip-led loss Wednesday: the S&P 500 rose 0.82% to 7,378.44, its highest close since Dec 3, the Nasdaq 1.14% to 25,028.96 and the Dow 0.65% to 50,106.46 (Eurasia Business News; TheStreet Pro). All 11 sectors rose, led by technology and industrials at about 1.3% each, and 406 S&P 500 stocks gained against 92 that fell (TheStreet Pro). Nvidia rose 4.36%, Nasdaq-100 member Anthropic 10.92%, and the semiconductor index recovered about 1.7% (TheStreet Pro; Closing Look). The VIX fell 9.6% to 15.68, its lowest close since Oct 13 (TheStreet Pro).",
    },
    {
      color:C.cyan,
      title:"② US-CHINA TRADE TRUCE EXTENDED TO JULY 10, 2027 — Beijing Confirms; Rare Earths Slide",
      body:"About 10 minutes before the close, Treasury Secretary Bessent said the US and China had agreed to extend their trade truce by six months, to July 10, 2027, from Jan 10 (TheStreet Pro; Yahoo Finance; Al Jazeera). China's Commerce Ministry confirmed the extension early Thursday (AP; Anadolu). A US official said the truce does not cover the US chip export-control bill (The Next Web, citing CNBC). Rare earth miners, which had rallied on bets of Chinese supply curbs, fell premarket Thursday: MP Materials -5.2%, USA Rare Earth -8.4% (Reuters).",
    },
    {
      color:C.red,
      title:"③ CHIP BILL STILL ON TRUMP'S DESK — He Warns of a Trade War; China Weighs Curbs",
      body:"President Trump told The Wall Street Journal the chip export bill could likely cause a large-scale trade war, and has not said whether he will sign it; he has until about Jan 1 to act (Eurasia Business News; Yahoo Finance). China has promised resolute countermeasures, and Reuters reported Beijing is considering broader export curbs, with Fox Business reporting a possible rare earth ban (TheStreet Pro; Fox Business). Nvidia edged 0.2% lower premarket Thursday as investors weighed export concerns against a report that SpaceX could buy about $250 billion of its chips in 2027 (Benzinga).",
    },
    {
      color:C.accent,
      title:"④ CORE PCE HITS 3.4%, A 3-YEAR HIGH — Growth and Jobs Strong; Jan Hike ~85%",
      body:"Core PCE prices rose 0.2% in November and 3.4% on the year, above the 3.3% consensus and the highest since 2023; headline PCE was 3.8% (BEA via CNBC; Stock Titan). Spending rose 0.4% and Q3 GDP held at 4.3%, while jobless claims stayed at 181,000, matching the lowest since 1969 (TheStreet Pro). Durable goods orders fell 1.6% and new home sales plunged 11.1% to 562,000, the lowest since 2022 (TheStreet Pro). January hike odds held at 85% (TheStreet Pro), the 10-year closed near 5.02-5.03% and the 2-year at 4.86% (Eurasia Business News; Strategitz).",
    },
    {
      color:C.yellow,
      title:"⑤ OIL FALLS 3.5% — WTI $81.29, Brent $90.65; Gold Up, Dollar Near 21-Month High",
      body:"February WTI settled down 3.62% at $81.29 and Brent down 3.46% at $90.65, reversing Tuesday's jump (Eurasia Business News; Strategitz), as EIA data showed an 828,000-barrel crude build against an expected decline (TheStreet Pro). Spot gold rose 0.63% to $3,621.10 (Eurasia Business News) and the dollar index rose 0.21% to 106.33, near its 21-month high (Closing Look). Bitcoin traded near $47,000 at the close and about $48,300 early Thursday (Closing Look; Yahoo Finance).",
    },
    {
      color:C.orange,
      title:"⑥ CHRISTMAS EVE SETUP — Futures +0.2-0.3%, 1 PM Close, Santa Window Opens",
      body:"US stock futures inched higher in thin trading: S&P 500 E-minis +0.22%, Nasdaq-100 +0.3% and Dow +0.3% at 5:11 AM ET (Reuters), with S&P +0.27% and Nasdaq +0.34% by 6:54 AM ET (Benzinga). Stocks close at 1:00 PM ET, index futures at 1:15 PM and bonds at 2:00 PM, and markets are shut Friday for Christmas. Today starts the Santa Claus rally window (Reuters). The Fed Board lists no speakers; a Cook speech shown by some calendars looks like a stale entry. Freddie Mac's mortgage rate is due at noon.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Thu Dec 24, 2026 (pre-market, early close)
      </div>
      {blocks.map((b,i) => (
        <div key={i} style={{ borderLeft:`3px solid ${b.color}`, paddingLeft:14, marginBottom:16 }}>
          <div style={{ color:b.color, fontWeight:700, fontSize:13, marginBottom:6 }}>{b.title}</div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.7 }}>{b.body}</div>
        </div>
      ))}
    </div>
  );
}

function WeekAhead() {
  const days = [
    { date:"Mon Dec 21", label:"✅ S&P +0.66% · Dow +0.45% · Nasdaq +0.52%", state:"done",
      items:["S&P 7,349.16 · VIX 17.00","10Y 5.02% · 2Y 4.86%","House passed chip export bill 331-0","Anthropic -4.24% in Nasdaq-100 debut"] },
    { date:"Tue Dec 22", label:"✅ S&P -0.42% · Dow -0.04% · Nasdaq -1.08%", state:"done",
      items:["S&P 7,318.07 · VIX 17.35","Consumer confidence 92.2","S&P cut Nvidia to AA-; SOX -4.57%","Paychex beat; KB Home missed"] },
    { date:"Wed Dec 23", label:"✅ S&P +0.82% · Dow +0.65% · Nasdaq +1.14%", state:"done",
      items:["S&P 7,378.44 · Nasdaq 25,028.96 · Dow 50,106.46 · VIX 15.68","Core PCE 3.4% y/y (exp 3.3%) · headline 3.8%","Q3 GDP 4.3% · durables -1.6% · claims 181K","New home sales 562K (-11.1%)","US-China truce extended to July 10, 2027","WTI $81.29 (-3.62%) · Brent $90.65"] },
    { date:"Thu Dec 24", label:"📌 TODAY · Christmas Eve · Early Close", state:"current",
      items:["Overnight: China's Commerce Ministry confirmed the truce extension","9:30 AM open · 1:00 PM stocks close","1:15 PM index futures close · 1:45 PM oil and gold futures","10:00 AM: 4- and 8-week bill auctions ($90B / $95B)","12:00 PM: Freddie Mac mortgage rates (prior 7.15%)","2:00 PM: bond market closes (SIFMA)","Federal offices closed","Santa Claus rally window opens","Fed speakers: none on Fed Board calendar (a Cook 9:30 listing on some calendars looks stale)"] },
    { date:"Fri Dec 25", label:"🎄 Markets Closed", state:"pending",
      items:["Christmas Day — US stock, bond and CME markets closed","Fed statistical releases from Dec 24-25 move to Mon Dec 28"] },
    { date:"Mon-Thu Dec 28-31", label:"🔜 Last Week of 2026", state:"pending",
      items:["Dec 28-29: 2-, 5- and 7-year note auctions","Wed Dec 30, 2:00 PM: FOMC minutes (Dec 8-9 meeting)","~Jan 1: deadline for Trump to act on chip bill","Thu Dec 31: last trading day of 2026"] },
  ];
  const stateColor = { done:C.green, current:C.accent, pending:C.muted };
  const stateBorder = { done:C.green, current:C.accent, pending:C.border };
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>📅 WEEK AHEAD</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10 }}>
        {days.map((d,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${stateBorder[d.state]}`, borderRadius:8, padding:12 }}>
            <div style={{ color:stateColor[d.state], fontSize:11, fontWeight:700, marginBottom:4 }}>{d.date}</div>
            <div style={{ color:C.text, fontSize:12, fontWeight:700, marginBottom:8 }}>{d.label}</div>
            {d.items.map((it,j) => (
              <div key={j} style={{ color:C.muted, fontSize:10, lineHeight:1.5, marginBottom:3 }}>• {it}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Early-close hours per NYSE, CME and SIFMA as reported by QuantVPS, FourWeekMBA and Reuters (Dec 23-24). Bill sizes per Treasury's Dec 22 announcement (via Newsquawk); auction time per TipRanks and a Saint James closing note. Freddie Mac timing per TipRanks and FRED's release schedule. Fed speakers: the Federal Reserve Board's December calendar lists none Dec 21-31 and notes federal offices are closed Dec 24; TipRanks, Finviz and a Saint James note list Governor Cook at 9:30 AM, which matches her Feb 24, 2026 NABE appearance and is not on the Board's calendar, so it is treated as a stale listing. FOMC minutes date per the Board's calendar. Chip bill deadline per Eurasia Business News and Congress.gov. Note auctions for Dec 28-29 per Newsquawk and TipRanks.</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; stock fell 6.22% Fri Dec 18 and 3.26% Tue Dec 22 on the chip bill.", verdict:"BEAT", stock:"-3.26% Tue" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"+6.51% Fri" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Tue" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Tue" },
  ];
  const tonight = ["Today: no major S&P 500 earnings","Today 1 PM: stocks close early","Fri Dec 25: markets closed","Dec 28-29: note auctions","Wed Dec 30: FOMC minutes","~Jan 1: chip bill deadline"];
  const preopen = ["S&P fut ~7,459 (+0.2-0.3%)","Nasdaq-100 fut ~28,235 (+0.3%)","Dow fut ~50,603 (+0.3%)","VIX 15.68 close (~15.6 pre-mkt)","10Y ~5.02-5.03% · 2Y 4.86% (Wed)","WTI ~$81.04 · gold fut ~$3,650-3,660"];
  const vColor = { BEAT:C.green, MISS:C.red, SPLIT:C.yellow, WATCH:C.cyan, RAISE:C.green };
  const stkColor = s => s.startsWith("+") || s.startsWith("Higher") ? C.green : (s.startsWith("−") || s.startsWith("-") || s.startsWith("~-") || s.startsWith("Fell")) ? C.red : C.muted;
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:10 }}>📊 EARNINGS RECAP — No New Major Reports; Commerce.com Buyout</div>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:11.5 }}>
          <thead>
            <tr style={{ background:C.bg }}>
              {["Ticker","Date","EPS","Revenue","Note","Verdict","Stock Δ"].map(h => (
                <th key={h} style={{ padding:"8px 10px", textAlign:"left", color:C.muted, fontWeight:600, borderBottom:`1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {earns.map((e,i) => (
              <tr key={i} style={{ borderBottom:`1px solid ${C.border}` }}>
                <td style={{ padding:"8px 10px", color:C.white, fontWeight:700 }}>{e.co}</td>
                <td style={{ padding:"8px 10px", color:C.muted, fontSize:11 }}>{e.date}</td>
                <td style={{ padding:"8px 10px", color:C.text }}>{e.eps}</td>
                <td style={{ padding:"8px 10px", color:C.text }}>{e.rev}</td>
                <td style={{ padding:"8px 10px", color:C.text, fontSize:11 }}>{e.note}</td>
                <td style={{ padding:"8px 10px" }}>
                  <span style={{ background:vColor[e.verdict]+"22", color:vColor[e.verdict], padding:"2px 8px", borderRadius:4, fontWeight:700, fontSize:11 }}>{e.verdict}</span>
                </td>
                <td style={{ padding:"8px 10px", color:stkColor(e.stock), fontWeight:700 }}>{e.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ background:C.bg, border:`1px solid ${C.accent}`, borderRadius:8, padding:12, marginTop:12 }}>
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Pre-Market Thursday (top) · Coming Up (bottom)</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {preopen.map((n,i) => (
            <div key={i} style={{ background:C.card, borderRadius:6, padding:"6px 10px", color:C.text, fontSize:11 }}>
              🔔 {n}
            </div>
          ))}
        </div>
        <div style={{ marginTop:8, display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {tonight.map((n,i) => (
            <div key={i} style={{ background:C.card, borderRadius:6, padding:"6px 10px", color:C.muted, fontSize:11 }}>
              📅 {n}
            </div>
          ))}
        </div>
        <div style={{ color:C.muted, fontSize:11, marginTop:8 }}>
          No major S&P 500 company reported after Wednesday's close or before Thursday's open. Commerce.com (CMRC) rose about 25% after hours and premarket after agreeing to a $4.15-a-share cash buyout by Haveli Investments (Benzinga; Oninvest; company 8-K). Paychex figures are from its Dec 22 8-K; KB Home figures from its Dec 22 release and 8-K, with consensus from Benzinga Pro. Micron, Nike and Carnival figures are from their releases and closing moves.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Market confident. Low hedging demand. VIX was last here in the summer (14.8 in the July 2026 reading); Wednesday's 15.68 close is just above this zone." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"CURRENT ZONE (15.68 Wednesday close, down 9.63%, the lowest since Oct 13 per TheStreet Pro; about 15.6 pre-market Thursday). VIX has fallen from 25.40 on Dec 15 as stocks recovered." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX sat Dec 11-17 (20.4-25.4) and most of Nov 23-30. Chinese countermeasures if the chip bill is signed, or hawkish Dec 30 minutes, could put it back here." },
  { range:"30–40",   label:"Fear",         color:C.red,    desc:"Where VIX was Fri Nov 20 (35.89 close, 40.03 intraday)." },
  { range:"> 40",    label:"Panic / Crisis",color:C.panic, desc:"Systemic risk. COVID: 82. GFC: 80. 2022 peak: 38. Briefly touched Nov 20. Tail risk: AI-credit event + bank stress + crypto deleveraging." },
];

export default function App() {
  const [tab, setTab] = useState(0);

  function tabContent() {
    if (tab === 0) return (
      <div>
        <div style={{ background:C.card, border:`2px solid ${C.yellow}`, borderRadius:10, padding:16, marginBottom:20 }}>
          <div style={{ color:C.yellow, fontWeight:800, fontSize:14, marginBottom:6 }}>
            🗓️ CHRISTMAS EVE PRE-MARKET — Early Close 1 PM · Stocks Rebounded · Truce Extended · Core PCE 3.4%
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.cyan }}>Futures (early Thu):</strong> S&P +0.2-0.3%, Nasdaq-100 +0.3%, Dow +0.3%, after Wednesday's S&P +0.82% (7,378.44). VIX 15.68 close, lowest since Oct 13.
            <strong style={{ color:C.green }}> Trade:</strong> US-China truce extended six months to July 10, 2027, confirmed by Beijing Thursday; rare earth miners slide premarket.
            <strong style={{ color:C.red }}> Chips:</strong> export bill still unsigned; Trump warns of a trade war; China weighs curbs. NVDA +4.36% Wed.
            <strong style={{ color:C.accent }}> Data:</strong> core PCE 3.4% (3-year high), GDP 4.3%, claims 181K, new home sales 562K; Jan hike ~85%; 10Y ~5.02-5.03%.
            <strong style={{ color:C.yellow }}> Oil:</strong> WTI $81.29 (-3.62%), Brent $90.65 on an EIA crude build.
            <strong style={{ color:C.panic }}> Today:</strong> stocks close 1 PM, bonds 2 PM; Freddie Mac noon; no confirmed Fed speakers; closed Friday.
            Gold $3,621 spot, DXY 106.33, Bitcoin ~$47-48K.
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12, marginTop:20 }}>
          {CARDS.map((c,i) => <Card key={i} card={c} />)}
        </div>
      </div>
    );
    if (tab === 1) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["S&P 500 — Rebound, Futures Up","Nasdaq — Chips Rebound","Dow Jones — Back Above 50,000","VIX — 15.68, Lowest Since Oct 13","Trade Truce — Extended to July 2027","Chip Export Bill — Trump Warns of Trade War","Nvidia — Recovered 4.4%","Anthropic — Jumped 10.9%","Breadth — All 11 Sectors Up","Pre-Market Movers — Rare Earths Slide","Bitcoin — Near $47-48K"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Normalized Performance (Jan 2020 = 100)</div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={normData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" stroke={C.muted} tick={{ fontSize:10 }} interval={5} />
              <YAxis stroke={C.muted} tick={{ fontSize:10 }}>
                <Label value="Jan 2020 = 100" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={12} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <Legend />
              <Line dataKey="S&P 500" stroke={C.accent} dot={false} strokeWidth={2} />
              <Line dataKey="Nasdaq"  stroke={C.cyan}   dot={false} strokeWidth={2} />
              <Line dataKey="Dow"     stroke={C.yellow} dot={false} strokeWidth={2} />
              <Line dataKey="Gold"    stroke={C.gold}   dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:16 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Updated Thu Dec 24)</div>
          <div style={{ color:C.muted, fontSize:12, lineHeight:1.6, marginBottom:12 }}>
            The S&P 500 started 2026 at <strong style={{ color:C.text }}>{fmt2(SP_YEAR_START)}</strong>. If it ends the year at each scenario's level, the full-year result would be:
          </div>
          {SCENARIOS.map((s,i) => {
            const yr = s.y2026 / SP_YEAR_START - 1;
            return (
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:12 }}>
                <span style={{ background:s.color+"22", color:s.color, padding:"2px 10px", borderRadius:4, fontWeight:700, fontSize:12, minWidth:42, flexShrink:0 }}>{s.label}</span>
                <div style={{ minWidth:64, flexShrink:0 }}>
                  <div style={{ color:C.white, fontWeight:700, fontSize:14 }}>{s.y2026.toLocaleString()}</div>
                  <div style={{ color:yr >= 0 ? C.green : C.red, fontWeight:700, fontSize:12, marginTop:2 }}>{retStr(s.y2026,SP_YEAR_START)}</div>
                </div>
                <span style={{ color:C.text, fontSize:12 }}>{s.desc}</span>
              </div>
            );
          })}
          <div style={{ color:C.muted, fontSize:10.5, lineHeight:1.6, marginTop:4, borderTop:`1px solid ${C.border}`, paddingTop:8 }}>
            Method: Base = latest close ({fmt2(SP_CURRENT)}, Wed Dec 23); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 15.68, 5 trading days left → ±2.2%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — 5.02%","2Y Yield — 4.86%","Fed Funds Rate — 4.00-4.25%","Fed Speakers — None Confirmed Today","PCE — Core 3.4%, 3-Year High","Dollar — 106.33","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Wed Dec 23 close)</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={YIELD_CURVE}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="tenor" stroke={C.muted} tick={{ fontSize:11 }} />
              <YAxis stroke={C.muted} tick={{ fontSize:11 }} domain={ycDomain}>
                <Label value="Yield (%)" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={12} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <Bar dataKey="rate" fill={C.accent} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ color:C.muted, fontSize:11, marginTop:6 }}>
            2Y 4.86%, 5Y 4.87% and 30Y 5.42% are Wednesday's closes (Strategitz; Eurasia Business News); 10Y ~5.02-5.03% is Wednesday's close (5.02% per Eurasia Business News and TheStreet Pro; 5.03% per Strategitz and Swingfolio), plotted at 5.02%. 3M 4.42%, 6M 4.61% and 1Y 4.74% are Friday's Treasury par yields carried forward [est]. 3Y, 7Y and 20Y are interpolated [est].
          </div>
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:16 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>10Y vs 2Y History</div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={yield10v2}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" stroke={C.muted} tick={{ fontSize:10 }} interval={5} />
              <YAxis stroke={C.muted} tick={{ fontSize:10 }}>
                <Label value="Yield (%)" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={12} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <Legend />
              <Line dataKey="10Y" stroke={C.cyan}   dot={false} strokeWidth={2} />
              <Line dataKey="2Y"  stroke={C.orange} dot={false} strokeWidth={2} />
              <ReferenceLine y={0} stroke={C.red} strokeDasharray="4 2" label={{ value:"Inversion", fill:C.red, fontSize:10 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
    if (tab === 3) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Jobless Claims — 181K","Housing — New Home Sales Plunge","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss","Gold — Near $3,620 Spot","Crude Oil (WTI) — Fell 3.6%"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>CPI Trend</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={HISTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" stroke={C.muted} tick={{ fontSize:10 }} interval={5} />
              <YAxis stroke={C.muted} tick={{ fontSize:10 }}>
                <Label value="CPI (%)" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={12} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <ReferenceLine y={2} stroke={C.green} strokeDasharray="4 2" label={{ value:"2% target", fill:C.green, fontSize:10 }} />
              <Line dataKey="cpi" stroke={C.red} dot={false} strokeWidth={2} name="CPI %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:16 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Unemployment Rate History</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={HISTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" stroke={C.muted} tick={{ fontSize:10 }} interval={5} />
              <YAxis stroke={C.muted} tick={{ fontSize:10 }}>
                <Label value="Rate (%)" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={12} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <Line dataKey="unemp" stroke={C.yellow} dot={false} strokeWidth={2} name="Unemp %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
    if (tab === 4) return (
      <div>
        <WhyMoving />
      </div>
    );
    if (tab === 5) return (
      <div>
        <WeekAhead />
        <EarningsRecap />
      </div>
    );
    if (tab === 6) return (
      <div>
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:20 }}>
          <div style={{ color:C.accent, fontWeight:800, fontSize:16, marginBottom:16 }}>VIX Interpretation Guide</div>
          <div style={{ color:C.text, fontSize:13, lineHeight:1.7, marginBottom:16 }}>
            The CBOE Volatility Index (VIX) measures the market's expectation of 30-day S&P 500 volatility
            derived from options prices. Often called the "fear gauge."
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — pre-market Thursday Dec 24, against Wednesday's official close of 15.68. Low end of the Normal zone.
          </div>
          {VIX_ZONES.map((z,i) => (
            <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:14,
              padding:"10px 14px", background:C.bg, borderRadius:8, borderLeft:`3px solid ${z.color}` }}>
              <div style={{ minWidth:70 }}>
                <div style={{ color:z.color, fontWeight:800, fontSize:13 }}>{z.range}</div>
                <div style={{ color:z.color, fontSize:11 }}>{z.label}</div>
              </div>
              <div style={{ color:C.text, fontSize:12, lineHeight:1.6 }}>{z.desc}</div>
            </div>
          ))}
          <div style={{ background:C.bg, borderRadius:8, padding:14, marginTop:10 }}>
            <div style={{ color:C.orange, fontWeight:700, fontSize:13, marginBottom:6 }}>📌 VIX Playbook — Week of Dec 21, 2026</div>
            <div style={{ color:C.text, fontSize:12, lineHeight:1.8 }}>
              <strong style={{ color:C.red }}>Nov 20 peak:</strong> 35.89 close, 40.03 intraday.<br/>
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 23.77 Wed; 20.38 Thu; 17.39 Fri; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> about 15.6 pre-market as futures edge up into the early close.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> 1:00 PM close today, holiday Friday, then four sessions to year-end with FOMC minutes Dec 30.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> Chinese countermeasures if the chip bill is signed, hawkish minutes, or wider Gulf attacks → back above 20.
            </div>
          </div>
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:16 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>VIX History</div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={HISTORY}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="m" stroke={C.muted} tick={{ fontSize:10 }} interval={5} />
              <YAxis stroke={C.muted} tick={{ fontSize:10 }}>
                <Label value="VIX" angle={-90} position="insideLeft" fill={C.muted} fontSize={9} offset={8} />
              </YAxis>
              <Tooltip contentStyle={{ background:C.card, border:`1px solid ${C.border}`, color:C.text }} />
              <ReferenceLine y={20} stroke={C.yellow} strokeDasharray="4 2" label={{ value:"20 — elevated", fill:C.yellow, fontSize:10 }} />
              <ReferenceLine y={30} stroke={C.red} strokeDasharray="4 2" label={{ value:"30 — fear", fill:C.red, fontSize:10 }} />
              <Line dataKey="vix" stroke={C.orange} dot={false} strokeWidth={2} name="VIX" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text, fontFamily:"'Segoe UI',system-ui,sans-serif", padding:20 }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, flexWrap:"wrap", gap:10 }}>
          <div>
            <div style={{ color:C.white, fontSize:22, fontWeight:800 }}>📊 Economic Dashboard</div>
            <div style={{ color:C.muted, fontSize:12, marginTop:2 }}>Market Brief</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ color:C.yellow, fontWeight:700, fontSize:13 }}>
              ⚖️ Futures: S&P +0.2-0.3% · Nasdaq-100 +0.3% · Dow +0.3% · VIX 15.68 · 10Y ~5.02% · WTI $81.29 · Gold $3,621
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              Stocks close 1 PM · bonds 2 PM · Freddie Mac noon · closed Fri for Christmas
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Thu Dec 24, 2026 · Pre-market (~5-7 AM ET) · last close Wed Dec 23
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P fut",       v:"~7,459",   c:"+0.2-0.3%", neg:false },
            { l:"Nasdaq-100 fut", v:"~28,235", c:"+0.3%",  neg:false },
            { l:"Dow fut",       v:"~50,603",  c:"+0.3%", neg:false },
            { l:"S&P 500 (Wed)", v:"7,378.44", c:"+0.82%", neg:false },
            { l:"Nasdaq Comp (Wed)", v:"25,028.96",c:"+1.14%", neg:false },
            { l:"Dow (Wed)",     v:"50,106.46",c:"+0.65%", neg:false },
            { l:"Russell 2000 (Wed)", v:"2,688.78",c:"+0.45%", neg:false },
            { l:"VIX (Wed)",  v:"15.68",    c:"-9.63%",           neg:false },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~85%",  neg:true  },
            { l:"2Y",         v:"4.86%",    c:"+1 bp Wed",        neg:true },
            { l:"10Y",        v:"~5.02%",   c:"5.02-5.03% Wed",   neg:true  },
            { l:"30Y mortgage", v:"7.15%",  c:"Freddie Mac (Dec 17)", neg:true },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"106.33",   c:"+0.21% Wed",       neg:null },
            { l:"Gold (spot)", v:"$3,621.10", c:"+0.63% Wed",     neg:null },
            { l:"WTI Oil (Feb)", v:"$81.29", c:"-3.62%",          neg:false },
            { l:"Brent (Feb)", v:"$90.65",  c:"-3.46%",           neg:false },
            { l:"Bitcoin",    v:"~$47-48K", c:"Thu early ~$48.3K", neg:null  },
            { l:"NVDA (Wed)", v:"$140.81",  c:"+4.36%",           neg:false },
            { l:"SOX (Wed)",  v:"~+1.7%",   c:"after -4.6% Tue",  neg:false },
            { l:"ANT (Wed)",  v:"+10.92%",  c:"rebound",          neg:false },
            { l:"MP (pre)",   v:"-5.2%",    c:"truce extended",   neg:true },
            { l:"CMRC (pre)", v:"+25%",     c:"$4.15 buyout",     neg:false },
          ].map((s,i) => (
            <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8,
              padding:"8px 14px", whiteSpace:"nowrap", flexShrink:0 }}>
              <div style={{ color:C.muted, fontSize:10, marginBottom:2 }}>{s.l}</div>
              <div style={{ color:C.text, fontWeight:700, fontSize:14 }}>{s.v}</div>
              <div style={{ color:s.neg === null ? C.muted : s.neg ? C.red : C.green, fontSize:11 }}>{s.c}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:6, marginBottom:20, flexWrap:"wrap" }}>
          {TABS.map((t,i) => (
            <button key={i} onClick={() => setTab(i)}
              style={{ padding:"8px 16px", borderRadius:8, border:`1px solid ${tab===i?C.accent:C.border}`,
                background:tab===i?C.accent+"22":C.card, color:tab===i?C.accent:C.muted,
                fontWeight:tab===i?700:400, cursor:"pointer", fontSize:13 }}>
              {t}
            </button>
          ))}
        </div>

        {tabContent()}

        <div style={{ marginTop:24, color:C.muted, fontSize:10, borderTop:`1px solid ${C.border}`, paddingTop:12 }}>
          Sources (Dec 23-24, 2026): Eurasia Business News, TheStreet Pro, Yahoo Finance, Strategitz, Closing Look, Swingfolio, Cestrian, Investing.com (Wednesday closes, VIX, yields, oil, gold, dollar, sectors, breadth, movers) · Reuters via Yahoo Finance, Benzinga, TipRanks (futures, pre-market movers, Fed odds, today's calendar) · Bureau of Economic Analysis via CNBC, Stock Titan, Fox Business (PCE, GDP) · TheStreet Pro, Reuters (durables, claims, new home sales, EIA) · Yahoo Finance, Al Jazeera, Fox Business, The Next Web, AP, Anadolu, Congress.gov (trade truce, chip bill) · Treasury via Newsquawk (bill sizes) · Federal Reserve Board calendar, Newsquawk, TipRanks, Finviz (Fed speakers) · QuantVPS, FourWeekMBA (early-close hours) · Freddie Mac, BLS, Conference Board (latest releases, dates on cards).
          Wednesday Dec 23 close: S&P 7,378.44 / Nasdaq 25,028.96 / Nasdaq-100 27,865.04 / Dow 50,106.46 / Russell 2000 2,688.78 / VIX 15.68 / 10Y ~5.02-5.03% / 2Y 4.86% / 30Y 5.42% / WTI February $81.29 / Brent $90.65 / DXY 106.33.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Thu Dec 24 ◀" HISTORY row is a pre-market snapshot: sp, nq (Nasdaq Composite) and dj are Wednesday's closes moved by the futures changes (S&P +0.22%, Nasdaq-100 +0.3%, Dow +0.3% per Reuters at 5:11 AM ET) [est]; VIX, WTI and gold futures are Yahoo Finance's early readings, and the 10Y and 2Y are Wednesday's closes. Earlier weekday "◀" rows were also pre-market snapshots and may differ from official closes (e.g. the "Wed Dec 23 ◀" row shows S&P 7,330 and VIX 17.21 against Tuesday's 7,318.07 and 17.35 closes); "Sat"/"Sun" rows hold Friday's closes. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). For S&P, Dow and Nasdaq cards, WTD compares Wednesday's close with Fri Dec 18's close (S&P 7,301.33; Dow and Nasdaq from the "Sat Dec 19" row) and 1M compares with the "Sat Nov 21" row (Fri Nov 20 closes); "vs Jan" figures use the "Jan 2026" row. YTD figures compare with the Dec 31, 2025 close.
          Colors show market impact for equities: green = supportive, red = headwind (e.g. rising yields or oil), yellow = neutral or mixed. Index cards are colored by the futures direction for today's open; the PDF snapshot table is colored by Wednesday's change.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
