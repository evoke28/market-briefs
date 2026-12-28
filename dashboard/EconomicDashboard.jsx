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

// HISTORY (Jan 2020 → Mon Dec 28 2026 · "Mon Dec 28 ◀" = pre-market snapshot: index values are Thursday Dec 24 closes moved by the 7:32 AM ET futures change [est]; VIX and WTI (February) are 7:32 AM ET readings; yields are 5:39 AM ET readings; gold is Reuters spot at 0554 GMT)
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
  { m:"Sun Dec 27 ◀", sp:7431, nq:25187, dj:50539, yr10:5.03, yr2:4.86, fedF:4.25, cpi:3.7, unemp:4.0, vix:14.82, oil:80.93, gold:3636 },
  { m:"Mon Dec 28 ◀", sp:7386, nq:24910, dj:50352, yr10:5.02, yr2:4.84, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.24, oil:81.05, gold:3604 },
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

// Treasury par yield curve for Thu Dec 24, 2026 (all maturities, via FedRateCalc; 10Y 5.04% also shown by FactIQ, and 2Y, 5Y, 30Y by FinancialMarkets.com).
const YIELD_CURVE = [
  { tenor:"3M", rate:4.46 },
  { tenor:"6M", rate:4.66 },
  { tenor:"1Y", rate:4.77 },
  { tenor:"2Y", rate:4.85 },
  { tenor:"3Y", rate:4.85 },
  { tenor:"5Y", rate:4.86 },
  { tenor:"7Y", rate:4.93 },
  { tenor:"10Y",rate:5.04 },
  { tenor:"20Y",rate:5.46 },
  { tenor:"30Y",rate:5.43 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: Base = latest close rounded to 25; Bull/Bear = close × (1 ± VIX/100 × √(days/252)), rounded to 25.
// Inputs: close 7,430.93 (Thu Dec 24), VIX 14.82 (Thu Dec 24 close), 4 NYSE sessions left (Dec 28-31) → move 1.87%. No Base tilt.
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7575, desc:"Today's dip is bought and the Santa Claus rally resumes: the Cuba strike stays a one-off with no retaliation, China answers the chip law with words rather than a rare earth ban, Wednesday's FOMC minutes add nothing to bets on hikes beyond January, and the 10-year slips back below 5%. The S&P ends near 7,575, still about 3% below its Oct 6 record of 7,818.93." },
  { label:"Base",  color:"#f59e0b", y2026:7425, desc:"This morning's futures losses are recovered by Thursday in thin year-end trading, leaving the S&P near its 7,430.93 close of Dec 24. Cuba does not retaliate, China's response to the chip law is measured, January hike odds stay near 85% after the minutes, and oil stays in the low $80s. The year ends near 7,425." },
  { label:"Bear",  color:"#ef4444", y2026:7300, desc:"China answers the chip law, due to take effect Jan 1, with a rare earth export ban, or Cuba retaliates and the US strikes again, or the minutes point to several more hikes. AI and chip stocks lead a wider selloff, the VIX climbs toward 20 and the S&P slides to near 7,300, still up for the year." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7430.93;   // Thu Dec 24, 2026 close (latest close)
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
    label:"S&P 500 — Futures Down 0.6%", val:"7,430.93", change:"Thu +0.71% · futures -0.60%",
    dir:-1,
    detail:"The S&P 500 closed Thursday, Dec 24, at 7,430.93, up 0.71%, its highest close since Nov 13 (AP; TheStreet Pro). S&P 500 futures were down 45 points (0.60%) at 7,449.25 at 7:32 AM ET today (Yahoo Finance) after the US struck a military site in Havana overnight and President Trump said he would let the chip export bill become law. Reuters had them down 0.55% at 6:41 AM ET. The index is up 8.6% for the year and about 5% below its Oct 6 record of 7,818.93. Shown in red for the futures direction.",
    hist:{ "1D":"+0.71% Thu", "Last week":"+1.78%", "1M":"+"+pct(7430.93,7297)+"%", "YTD":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Thu Dec 24 · futures 7:32 AM ET Mon Dec 28",
  },
  {
    label:"Nasdaq — Futures Down 1.1%", val:"25,187.15", change:"Thu +0.63% · NQ futures -1.10%",
    dir:-1,
    detail:"The Nasdaq Composite closed Thursday at 25,187.15, up 0.63% (AP), and the Nasdaq-100 at 28,003.51, up about 0.5%. Nasdaq-100 futures were down 311 points (1.10%) at 27,961.50 at 7:32 AM ET today (Yahoo Finance); Reuters had them down 1.01% at 6:41 AM ET. Chip and AI stocks lead the losses on the export bill and a Financial Times report that OpenAI missed its Q4 revenue targets (Reuters; TipRanks). Shown in red.",
    hist:{ "1D":"+0.63% Thu", "Last week":"Comp +1.2%", "1M":"Comp +"+pct(25187.15,24130)+"%", "YTD":"Comp +"+pct(25187.15,23241.99)+"%" },
    ts:"Close Thu Dec 24 · futures 7:32 AM ET Mon Dec 28",
  },
  {
    label:"Dow Jones — Futures Down 0.4%", val:"50,539.15", change:"Thu +0.86% · futures -0.37%",
    dir:-1,
    detail:"The Dow closed Thursday at 50,539.15, up 432.69 points (0.86%), for a 1.9% weekly gain (AP). Dow futures were down 187 points (0.37%) at 50,693 at 7:32 AM ET today (Yahoo Finance), holding up better than the chip-heavy Nasdaq. Shown in red.",
    hist:{ "1D":"+0.86% Thu", "Last week":"+1.9%", "1M":pct(50539.15,50775)+"%", "YTD":"+"+pct(50539.15,48063.29)+"%" },
    ts:"Close Thu Dec 24 · futures 7:32 AM ET Mon Dec 28",
  },
  {
    label:"VIX — Jumps to About 17", val:"17.24", change:"pre-mkt +16.3% · Thu close 14.82",
    dir:-1,
    detail:"The VIX was at 17.24 at 7:32 AM ET, up 2.42 points (16.33%) from Thursday's 14.82 close (Yahoo Finance; PreMarket Daily for the close). That moves it from the Complacency zone (below 15) back into the Normal zone (15-20). The year-end scenarios use the official 14.82 close. Shown in red: rising volatility is a headwind.",
    hist:{ "Pre-mkt":"+16.33%", "Thu close":"14.82", "1M":pct(17.24,23.81)+"%", "YTD":pct(17.24,18.40)+"% vs Jan [est]" },
    ts:"7:32 AM ET Mon Dec 28",
  },
  {
    label:"Cuba — US Strikes Port of Havana", val:"Overnight strike", change:"limited, per US · more only if Cuba retaliates",
    dir:-1,
    detail:"The US struck a military facility and naval shipyard in the Port of Havana at about 2 AM ET today. President Trump said the aim was to eliminate Cuba's offensive drone and missile program; Defense Secretary Hegseth said F-35s carried it out (ABC News; RankiaPro). US officials called it limited with no further strikes planned unless Cuba retaliates, in which case Trump warned of a much more powerful attack. Cuba's foreign ministry called it an unjustified act of aggression (Rigzone), and President Diaz-Canel reported one person injured (The Company Chronicle; NPR). Iran and Russia condemned the strike (ABC News). Trump also said Cuban leaders are ready to talk (Reuters). The damage has not been independently verified. Shown in red.",
    hist:{ "When":"~2 AM ET", "Target":"Port of Havana", "US airlines":"Barred to 2 PM ET", "Next":"Cuba's response" },
    ts:"ABC News, Yahoo Finance, Reuters, Rigzone, NPR · Mon Dec 28",
  },
  {
    label:"Chip Export Bill — Law Jan 1 Without Signature", val:"Won't sign", change:"becomes law Jan 1 · China to respond",
    dir:-1,
    detail:"President Trump said Sunday he will neither sign nor veto the Export Controls Modernization Act of 2026, so it becomes law on Jan 1 without his signature (Reuters; AP via The Next Web; Fortune). He called it unnecessary and seriously damaging to ties with China, reversing Thursday's statement that he would sign. The bill bars sales of Nvidia Blackwell chips to China, requires chip tracking and tightens limits on chipmaking equipment. It passed the Senate unanimously and the House 331-0. China's foreign ministry urged the US on Monday to halt the legislation and said it would otherwise respond with resolute countermeasures (ministry press conference, Dec 28), and Reuters has reported Beijing is weighing rare earth export curbs, possibly a ban. Shown in red.",
    hist:{ "Senate":"Unanimous", "House":"331-0 Dec 21", "Effective":"Jan 1, 2027", "China":"Vows countermeasures" },
    ts:"Reuters, The Next Web, Fortune, China foreign ministry · Dec 27-28",
  },
  {
    label:"Trade Truce — In Doubt", val:"Jul 10, 2027", change:"extended Dec 23 · chip law tests it",
    dir:0,
    detail:"The US and China extended their trade truce by six months to July 10, 2027, on Wednesday, Dec 23; under it Beijing pledged not to expand rare earth controls (Fortune). Reuters says the chip bill now casts doubt on the extension. Trump also said a record Chinese order of US farm goods is dead (The Next Web). Shown as neutral.",
    hist:{ "Old end":"Jan 10, 2027", "New end":"Jul 10, 2027", "Announced":"Wed Dec 23", "Risk":"Chip law Jan 1" },
    ts:"Fortune, Reuters, The Next Web · Mon Dec 28",
  },
  {
    label:"Iran War — US Letter Seeks Direct Talks", val:"Talks proposed", change:"tankers still hit · Hormuz restricted",
    dir:-1,
    detail:"A Dec 5 letter from Vice President Vance and Treasury Secretary Bessent asking Iran for direct talks became public over the weekend; US officials have not publicly confirmed it (FinancialMarkets.com). Iran says there are no serious negotiations and that the Strait of Hormuz stays closed until its conditions are met, including an end to the US naval blockade and oil sanctions (Eastern Herald). A tanker was hit by a projectile 18 nautical miles northeast of Khasab, Oman, on Sunday, and Iran's navy claimed three more tankers hit mines overnight. The Joint Maritime Information Center counts 16 vessels struck since Dec 1 (FinancialMarkets.com). Shown in red.",
    hist:{ "Letter":"Dec 5 (Vance, Bessent)", "Ships struck":"16 since Dec 1", "Threat level":"Severe", "Brent":"~$90.6" },
    ts:"FinancialMarkets.com, Eastern Herald, Khaleej Times · Mon Dec 28",
  },
  {
    label:"Nvidia — Down 2.8% Pre-Market", val:"$141.83", change:"pre-mkt -2.8% · ~$137.8",
    dir:-1,
    detail:"Nvidia closed Thursday at $141.83 and was at $137.79 in premarket trading, down 2.84% (Benzinga, 6:08 AM ET); Reuters had it down 2.7%. Other chip stocks fell too: Micron 3.3%, Intel 2.7% (Reuters), AMD 2.5%, Arm 3.4% and Marvell 3.3%, with the SMH chip ETF down 1.9% at 6:34 AM ET (StockAnalysis). Singapore today charged Megaspeed, a former Nvidia customer, over the alleged illegal transfer of nearly $162 million of servers with Nvidia chips (Benzinga). Shown in red.",
    hist:{ "Pre-mkt":"-2.84%", "Thu":"+0.72%", "MU pre-mkt":"-3.3%", "SMH pre-mkt":"-1.9%" },
    ts:"Close Thu Dec 24 · pre-market Mon Dec 28",
  },
  {
    label:"OpenAI — Reported Q4 Miss Hits AI Cloud", val:"CRWV -5%+", change:"ORCL -3.6% · NBIS -5%+",
    dir:-1,
    detail:"The Financial Times reported OpenAI missed its fourth-quarter revenue targets and burned $13.5 billion of cash in the latest quarter (TipRanks; PreMarket Daily). Its suppliers fell in premarket trading: CoreWeave and Nebius by more than 5% and Oracle by 3.6% (PreMarket Daily, about 4 AM ET). Alphabet fell 1.8%, Meta 1.3% and Microsoft 1% (Reuters, 6:41 AM ET). Shown in red.",
    hist:{ "CRWV":"-5%+", "ORCL":"-3.6%", "GOOGL":"-1.8%", "MSFT":"-1.0%" },
    ts:"FT via TipRanks and PreMarket Daily, Reuters · pre-market Mon Dec 28",
  },
  {
    label:"Rare Earths — Surging Pre-Market", val:"CRML +10.5%", change:"USAR +9.1% · MP +3.1%",
    dir:0,
    detail:"Rare earth miners jumped in premarket trading on the chance China restricts exports in response to the chip law: Critical Metals +10.5%, USA Rare Earth +9.1% and MP Materials +3.1% (Reuters, 6:41 AM ET). China's industry ministry also set nationwide penalties for producers that exceed rare earth quotas, effective Dec 23; the rules add no new export limits (Tom's Hardware). Shown as neutral.",
    hist:{ "CRML":"+10.5%", "USAR":"+9.1%", "MP":"+3.1%", "Driver":"China threat" },
    ts:"Reuters, pre-market Mon Dec 28 · Tom's Hardware Dec 26",
  },
  {
    label:"Breadth — Record Run Into Christmas", val:"438 up / 60 down", change:"Thu · all 11 sectors rose",
    dir:1,
    detail:"438 S&P 500 stocks rose Thursday and 60 fell, the most gainers this year, and more than 300 stocks rose for a seventh straight day, the longest streak in data back to 1996 (TheStreet Pro). All 11 sectors rose. Volume was light at 10.42 billion shares against a 20-day average of 18.6 billion (Freedom Capital Markets). Shown in green for Thursday's session.",
    hist:{ "Up / down":"438 / 60", "300+ up":"7 days in a row", "Sectors":"11 / 11 up", "Volume":"10.4B" },
    ts:"Close Thu Dec 24",
  },
  {
    label:"Trade Balance — Due This Morning", val:"8:30 AM ET", change:"goods deficit ~$146B exp.",
    dir:0,
    detail:"The advance goods trade balance for November is due at 8:30 AM ET. Forecasts range from a deficit of $145.6 billion (Yahoo Finance) and $145.8 billion (Finviz) to $146.4 billion (Freedom Capital Markets), against $149.7 billion in October. Advance wholesale inventories (+0.5% to +0.7% expected) and retail inventories (+0.5% expected, +0.8% prior, Yahoo Finance) come out at the same time. The figures were not available when this edition was prepared. Shown as neutral.",
    hist:{ "Exp.":"-$145.6B to -$146.4B", "Prior":"-$149.7B", "Wholesale inv.":"+0.5-0.7% exp.", "Dallas Fed":"10:30 AM" },
    ts:"Yahoo Finance, Finviz, Freedom Capital Markets · Mon Dec 28",
  },
  {
    label:"PCE — Core 3.4%, 3-Year High", val:"3.4% y/y", change:"core +0.2% m/m · above 3.3% exp.",
    dir:-1,
    detail:"Core PCE prices rose 0.2% in November and 3.4% from a year earlier, up from 3.3% in October and the highest since November 2023, above the 3.3% consensus (Bureau of Economic Analysis via CNBC, Stock Titan, Fox Business). Headline PCE rose 0.1% on the month and 3.8% on the year (CNBC). Personal spending rose 0.4% and income 0.3%. Shown in red: firmer inflation supports more Fed hikes.",
    hist:{ "Core y/y":"3.4% (exp 3.3%)", "Core m/m":"+0.2%", "Headline":"3.8% y/y", "Spending":"+0.4%" },
    ts:"BEA, released Wed Dec 23, 8:30 AM ET",
  },
  {
    label:"GDP & Durables — Mixed", val:"Q3 GDP 4.3%", change:"durables -1.6% vs -0.6% exp.",
    dir:0,
    detail:"The third estimate of Q3 GDP held at 4.3% annualized, unrevised (Stock Titan; TheStreet Pro). November durable goods orders fell 1.6%, worse than the 0.6% drop expected (TheStreet Pro; Reuters). Shown as neutral.",
    hist:{ "GDP":"4.3% (unrevised)", "Durables":"-1.6%", "Exp.":"-0.6%", "Oct (rev.)":"+0.1%" },
    ts:"BEA and Census, released Wed Dec 23, 8:30 AM ET",
  },
  {
    label:"Jobless Claims — 181K", val:"181K", change:"next Thu Dec 31 · exp. 185K",
    dir:0,
    detail:"Initial jobless claims were 181,000 for the week ended Dec 19, matching the lowest since May 1969; continuing claims fell to 1.652 million (TheStreet Pro; Labor Department, released Wed Dec 23). The next report is due Thursday, Dec 31, at 8:30 AM ET with a 185,000 consensus (Finviz calendar). Shown as neutral: a tight labor market supports growth but also more hikes.",
    hist:{ "Initial":"181K", "Next exp.":"185K", "Continuing":"1.652M", "4-wk avg":"184.5K" },
    ts:"Labor Department, released Wed Dec 23 · next Dec 31, 8:30 AM ET",
  },
  {
    label:"Housing — Mortgage Rate 7.21%", val:"7.21%", change:"+6 bp last week · home prices Tue",
    dir:-1,
    detail:"Freddie Mac's 30-year fixed mortgage rate rose to 7.21% in the week of Dec 24 from 7.15%, against 6.18% a year earlier; the 15-year rose to 6.59% (Freddie Mac PMMS; Stock Titan). November new home sales fell 11.1% to a 562,000 annual rate, the lowest since September 2022 (TheStreet Pro). Case-Shiller and FHFA October home prices are due Tuesday at 9:00 AM ET (Finviz calendar). Shown in red.",
    hist:{ "30Y":"7.21%", "Prior":"7.15%", "15Y":"6.59%", "New home":"562K" },
    ts:"Freddie Mac, Thu Dec 24 · Census Dec 23",
  },
  {
    label:"Consumer Confidence — 92.2", val:"92.2", change:"-10.2 pts (Dec 22)",
    dir:-1,
    detail:"The Conference Board's consumer confidence index fell 10.2 points to 92.2 in December from a revised 102.4 (Conference Board release, Tue Dec 22). The Expectations Index fell to 73.8, below the 80 level the board ties to recession risk. Shown in red.",
    hist:{ "Dec":"92.2", "Nov rev.":"102.4", "Expectations":"73.8", "Present":"119.9" },
    ts:"Conference Board, Tue Dec 22, 10:00 AM ET",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~85% · minutes Wed",
    dir:-1,
    detail:"The Fed raised rates 25 bp to 4.00-4.25% on Dec 9, its second hike of 2026. Traders put the chance of a January hike at 85% this morning (CME FedWatch via Reuters; Kalkine); FXStreet cites 82%, and 60% for March. Minutes of the Dec 8-9 meeting are due Wed Dec 30 at 2:00 PM ET (Federal Reserve Board calendar). The next FOMC meeting is Jan 26-27. Shown in red.",
    hist:{ "Jan hike":"~85%", "Mar":"~60%", "Minutes":"Dec 30, 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"CME FedWatch via Reuters, Kalkine, FXStreet · Mon Dec 28",
  },
  {
    label:"Fed Speakers — None Scheduled This Week", val:"None", change:"minutes Wed 2 PM only",
    dir:0,
    detail:"The Federal Reserve Board's December calendar lists no speeches or testimony for Dec 28-31, only the FOMC minutes on Dec 30 at 2:00 PM ET, and the Finviz economic calendar and PreMarket Daily's calendar check show no Fed speakers either. Shown as neutral.",
    hist:{ "Fed Board":"None listed", "Finviz":"None listed", "Minutes":"Wed 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"Federal Reserve Board calendar, Finviz, PreMarket Daily · Dec 27-28",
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
    label:"10Y Yield — 5.02%", val:"5.02%", change:"about -1 bp · 30Y ~5.43%",
    dir:0,
    detail:"The 10-year Treasury yield was about 5.02% this morning (5.0175% at 5:39 AM ET), roughly 1 bp lower than Thursday (CNBC via News USA Today; Kalkine). The 30-year was about 5.43-5.45% (Kalkine). The Treasury par curve put the 10-year at 5.04% on Dec 24. Shown as neutral: yields slipped as stocks fell, but above 5% they still weigh on valuations.",
    hist:{ "vs Thu":"~-1 bp", "Low":"~4.84% (mid-Dec)", "1M":"+"+(cur.yr10-4.94).toFixed(2)+" pp", "YTD":(cur.yr10-5.10).toFixed(2)+" pp vs Jan [est]" },
    ts:"5:39 AM ET Mon Dec 28",
  },
  {
    label:"2Y Yield — 4.84%", val:"4.84%", change:"slightly lower · $69B sale 11:30",
    dir:0,
    detail:"The 2-year yield was about 4.84% this morning (4.8449% at 5:39 AM ET, CNBC via News USA Today; Kalkine shows 4.84-4.86%), slightly below Thursday's level of about 4.86%. The 2s10s spread is about 17 bp. The Treasury sells $69 billion of 2-year notes at 11:30 AM ET and $70 billion of 5-year notes at 1:00 PM ET today, then $44 billion of 7-year notes Tuesday (FinancialMarkets.com). Shown as neutral.",
    hist:{ "vs Thu":"~-2 bp", "2s10s":"~17 bp", "1M":"+"+(cur.yr2-4.69).toFixed(2)+" pp", "YTD":"+"+(cur.yr2-4.80).toFixed(2)+" pp vs Jan [est]" },
    ts:"5:39 AM ET Mon Dec 28",
  },
  {
    label:"Crude Oil (WTI) — $81.05", val:"$81.05", change:"+0.15% · Brent ~$90.6",
    dir:0,
    detail:"February WTI was $81.05 at 7:32 AM ET, up 0.15% from Thursday's $80.93 settlement (Yahoo Finance). February Brent was $90.59, down about 0.2% from $90.80, at 7:28 AM GMT (FinancialMarkets.com). Oil spiked briefly after the Cuba strike, then settled (CNBC), because the US says no more strikes are planned, Cuba is not a major oil exporter, and hopes for US-Iran talks offset new tanker attacks (Rigzone, citing Saxo Bank; RankiaPro). Some outlets quote the March Brent contract, near $88. Shown as neutral.",
    hist:{ "vs Thu":"+0.15%", "Brent Feb":"~$90.6", "1M":pct(81.05,83.08)+"%", "YTD":pct(81.05,85.20)+"% vs Jan [est]" },
    ts:"WTI 7:32 AM ET · Brent 7:28 AM GMT Mon Dec 28",
  },
  {
    label:"Gold — Falls 1% to About $3,604", val:"$3,604.49", change:"spot -1.0% · silver $41.90",
    dir:0,
    detail:"Spot gold fell 1% to $3,604.49 an ounce and February futures 0.8% to $3,617.10 at 0554 GMT, as a firm dollar and Fed hike bets outweighed safe-haven demand; spot silver fell 1.3% to $41.90 (Reuters via Business Recorder). FXStreet still had gold near $3,600 later in the European morning. Shown as neutral.",
    hist:{ "vs Thu":"-1.0%", "Silver":"$41.90", "1M":pct(3604.49,3669)+"%", "YTD":pct(3604.49,3720)+"% vs Jan [est]" },
    ts:"Reuters, 0554 GMT Mon Dec 28",
  },
  {
    label:"Dollar — Near 106.4", val:"DXY ~106.4", change:"+0.2% · ~+7.9% in 2026",
    dir:0,
    detail:"The dollar index rose about 0.2% to near 106.4 and is up about 7.9% this year, on track for its best year since 2022 (Kalkine; FXStreet). The euro fell to $1.0681 and the dollar rose to 162.77 yen (AP). The recent high is 106.65, its strongest since March 2025. Shown as neutral.",
    hist:{ "vs Thu":"~+0.2%", "High":"106.65 (Dec 16)", "EUR":"$1.0681", "USD/JPY":"162.77" },
    ts:"Kalkine, FXStreet, AP · morning of Mon Dec 28",
  },
  {
    label:"Bitcoin — Near $48,200", val:"$48,236", change:"-3.1% · fell below $48K overnight",
    dir:0,
    detail:"Bitcoin was $48,235.57 at 7:32 AM ET, down 3.08% (Yahoo Finance), after falling below $48,000 when the Cuba strike was announced (CCN via Yahoo Finance). Coinbase shares fell about 5% in premarket trading; the company also disclosed a hack that took a small amount from a corporate fund, with no customer funds affected (Freedom Capital Markets). Shown as neutral.",
    hist:{ "24h":"-3.08%", "Low":"Below $48K", "COIN pre-mkt":"~-5%", "Driver":"Cuba strike" },
    ts:"7:32 AM ET Mon Dec 28",
  },
  {
    label:"BoJ — 1.50%", val:"1.50%", change:"hiked Dec 18",
    dir:-1,
    detail:"The Bank of Japan raised its policy rate 25 bp to 1.50%, the highest since 1995, on Friday, Dec 18. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"—", "1M":"+25 bp Fri Dec 18", "YTD":"3 hikes in 2026" },
    ts:"BoJ decision, Fri Dec 18",
  },
  {
    label:"ECB — Hiked to 2.75%", val:"2.75%", change:"+25 bp Thu Dec 17",
    dir:-1,
    detail:"The European Central Bank raised its deposit rate 25 bp to 2.75% on Thursday, Dec 17. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"—", "1M":"+25 bp Dec 17", "YTD":"3 hikes (Jun, Sep, Dec)" },
    ts:"ECB decision, Thu Dec 17",
  },
  {
    label:"BoE — Held 4.00%, 5-4 Vote", val:"4.00%", change:"4 votes for 4.25%",
    dir:0,
    detail:"The Bank of England held Bank Rate at 4.00% on Thursday, Dec 17, in a 5-4 vote, with four members voting for a hike. Shown as neutral.",
    hist:{ "1D":"—", "1W":"—", "1M":"Hold 5-4 Dec 17", "YTD":"—" },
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
      color:C.red,
      title:"① CUBA — US Strikes Port of Havana Overnight; Futures Extend Losses",
      body:"The US struck a military facility and naval shipyard in the Port of Havana at about 2 AM ET, which President Trump said was aimed at Cuba's drone and missile program (ABC News; Yahoo Finance). US officials called it limited with no further strikes planned; Trump warned of a much more powerful attack if Cuba retaliates, and also said Cuban leaders are ready to talk (ABC News; Reuters). At 7:32 AM ET S&P 500 futures were down 0.60%, Nasdaq-100 futures 1.10% and Dow futures 0.37%, and the VIX was up to 17.24 from 14.82 (Yahoo Finance). Futures were already lower on the chip bill before the strike.",
    },
    {
      color:C.orange,
      title:"② CHIP BILL — Trump Won't Sign or Veto; Becomes Law Jan 1; China Vows a Response",
      body:"Trump said Sunday he will let the Export Controls Modernization Act of 2026 become law without his signature, which happens on Jan 1 (Reuters; Fortune; The Next Web). He had said Thursday he would sign it. China's foreign ministry said Monday it would take resolute countermeasures unless the US halts the legislation, and Reuters has reported Beijing is weighing rare earth export curbs, possibly a ban. In Asia, SMIC fell 5.6% and the Kospi 2.1% (Fortune; AP). Rare earth miners jumped in premarket trading: Critical Metals +10.5%, USA Rare Earth +9.1% (Reuters).",
    },
    {
      color:C.yellow,
      title:"③ AI STOCKS — Nvidia Down 2.8% Pre-Market; OpenAI Reportedly Missed Q4 Targets",
      body:"Nvidia was down 2.84% in premarket trading (Benzinga), Micron 3.3% and Intel 2.7% (Reuters). The Financial Times reported OpenAI missed its fourth-quarter revenue targets and burned $13.5 billion of cash in the latest quarter; Oracle fell 3.6% and CoreWeave and Nebius more than 5% (TipRanks; PreMarket Daily). Alphabet fell 1.8%, Meta 1.3% and Microsoft 1% (Reuters). Singapore charged Megaspeed, a former Nvidia customer, over the alleged illegal transfer of nearly $162 million of servers with Nvidia chips (Benzinga).",
    },
    {
      color:C.accent,
      title:"④ FED & BONDS — $139B of Notes Today; January Hike ~85%; 10-Year at 5.02%",
      body:"The Treasury sells $69 billion of 2-year notes at 11:30 AM ET and $70 billion of 5-year notes at 1:00 PM ET, a test of demand in a thin week (FinancialMarkets.com). The 10-year yield slipped about 1 bp to 5.02% and the 2-year to about 4.84% (CNBC via News USA Today; Kalkine). Traders put the chance of a January hike at 85% (CME FedWatch via Reuters). Minutes of the Dec 8-9 meeting come Wednesday at 2:00 PM ET. No Fed speakers are scheduled this week (Fed Board; Finviz).",
    },
    {
      color:C.cyan,
      title:"⑤ COMMODITIES & FX — Oil Shrugs Off Cuba; Gold -1%; Dollar Firm; Bitcoin -3%",
      body:"WTI was $81.05, up 0.15% (Yahoo Finance), and February Brent about $90.6, down 0.2% (FinancialMarkets.com), after a brief spike on the Cuba news. A US letter seeking direct talks with Iran offset more tanker attacks near Hormuz, where 16 vessels have been struck since Dec 1. Spot gold fell 1% to $3,604.49 and silver 1.3% to $41.90 (Reuters). The dollar index rose about 0.2% to near 106.4 (Kalkine; FXStreet). Bitcoin was about $48,200, down 3.1% (Yahoo Finance).",
    },
    {
      color:C.green,
      title:"⑥ BACKDROP — Four Sessions Left; S&P Up 8.6% in 2026 After a Strong Christmas Week",
      body:"The S&P 500 closed Thursday at 7,430.93, up 0.71% on the day and 1.78% for the week, its highest close since Nov 13 (AP; TheStreet Pro). 438 of its stocks rose, the most this year, and all 11 sectors gained. The Santa Claus rally window runs through Jan 5 (TheStreet Pro). With volume expected to be low this week (Reuters), headlines on Cuba, China and Iran can move prices more than usual. Today's data: goods trade balance at 8:30 AM ET and the Dallas Fed manufacturing index at 10:30 AM ET.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Mon Dec 28, 2026 (pre-market)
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
    { date:"Thu Dec 24", label:"✅ S&P +0.71% · Dow +0.86% · Nasdaq +0.63%", state:"done",
      items:["S&P 7,430.93 · Dow 50,539.15 · Nasdaq 25,187.15 · VIX 14.82","Freddie Mac 30Y 7.21% (+6 bp)","WTI $80.93 · Brent $90.80"] },
    { date:"Fri-Sun Dec 25-27", label:"✅ Markets Closed", state:"done",
      items:["Christmas Day and weekend","Sun: Trump says chip bill becomes law without his signature","Sun: tanker hit off Khasab, Oman","US letter seeking direct Iran talks made public"] },
    { date:"Mon Dec 28", label:"📌 TODAY · Trade data · 2Y & 5Y auctions", state:"current",
      items:["~2 AM: US strikes Port of Havana, Cuba","8:30 AM: advance goods trade balance, Nov (exp. about -$146B, prior -$149.7B)","8:30 AM: advance wholesale & retail inventories, Nov","10:30 AM: Dallas Fed manufacturing, Dec (exp. 4.5-5.3, prior 6.8)","11:30 AM: $69B 2-year note auction","1:00 PM: $70B 5-year note auction","4:30 PM: Fed balance sheet (delayed from Dec 24)"] },
    { date:"Tue Dec 29", label:"🔜 Home prices · 7Y auction", state:"pending",
      items:["9:00 AM: Case-Shiller Oct (cons 2.4% y/y) and FHFA home prices","10:30 AM: Dallas Fed services, Dec","1:00 PM: $44B 7-year note auction"] },
    { date:"Wed Dec 30", label:"🔜 FOMC Minutes", state:"pending",
      items:["9:45 AM: Chicago PMI, Dec (cons 56.6, prior 57.4)","10:30 AM: EIA crude inventories","2:00 PM: FOMC minutes (Dec 8-9 meeting)","8:30 PM: China official PMIs, Dec"] },
    { date:"Thu Dec 31", label:"🔜 Last Trading Day of 2026", state:"pending",
      items:["8:30 AM: jobless claims (cons 185K, prior 181K)","12:00 PM: Freddie Mac mortgage rates","2:00 PM: bond market closes early; stocks keep normal hours"] },
    { date:"Fri Jan 1", label:"🔜 Markets Closed", state:"pending",
      items:["New Year's Day","Chip export bill becomes law without signature"] },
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
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Data times and consensus per the Finviz economic calendar, Yahoo Finance and Freedom Capital Markets (Dec 28); auction sizes and times per FinancialMarkets.com, C. Scott Garliss and Plus500; FOMC minutes and the delayed balance sheet per the Federal Reserve Board calendar, which lists no Fed speeches Dec 28-31 (Finviz lists none either). China PMI time per C. Scott Garliss and Plus500. Early bond close and Jan 1 closure per Plus500.</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; closed at $760.19 Thu Dec 24; lower today on the chip bill.", verdict:"BEAT", stock:"-3.3% pre-mkt" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri Dec 18" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"+6.51% Fri Dec 18" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Dec 22" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Dec 22" },
  ];
  const tonight = ["Today: no major reports","Tonight: no major reports","This week: small caps only","Jan 6 AMC: Constellation Brands","Jan 14: JPMorgan, Citi, Wells Fargo, TSMC","Jan 26-27: FOMC meeting"];
  const preopen = ["S&P futures 7,449.25 (-0.60%)","Nasdaq-100 futures 27,961.50 (-1.10%)","Dow futures 50,693 (-0.37%)","VIX 17.24 (+16.33%)","10Y ~5.02% · 2Y ~4.84%","WTI $81.05 · gold $3,604 spot"];
  const vColor = { BEAT:C.green, MISS:C.red, SPLIT:C.yellow, WATCH:C.cyan, RAISE:C.green };
  const stkColor = s => s.startsWith("+") || s.startsWith("Higher") ? C.green : (s.startsWith("−") || s.startsWith("-") || s.startsWith("~-") || s.startsWith("Fell")) ? C.red : C.muted;
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:10 }}>📊 EARNINGS RECAP — No Major Reports Today or This Week</div>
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
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Pre-Market, 7:32 AM ET (top) · Coming Up (bottom)</div>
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
          No notable earnings are due today (Yahoo Finance), and Investing Muse and PreMarket Daily show no major reports this week. The Jan 6 and Jan 14 dates are per company notices and Investing Muse. Yields are 5:39 AM ET and gold 0554 GMT readings. Micron's pre-market move is per Reuters; Paychex and KB Home figures are from their Dec 22 releases and 8-Ks; Nike and Carnival figures are from their releases and closing moves.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Where the VIX closed Thursday, Dec 24 (14.82), after falling 59% from its Nov 20 close of 35.89, the biggest five-week drop in Cboe data back to 1990 (24/7 Wall St.)." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"CURRENT ZONE (17.24 at 7:32 AM ET, up 16.33% from Thursday's close). Also where it closed Dec 18-23 (15.68-17.39)." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX closed Dec 11-17 (20.4-25.4) and most of Nov 23-30. A Chinese rare earth ban, Cuban retaliation, hawkish Dec 30 minutes or a Gulf escalation could put it back here." },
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
            🗓️ MONDAY PRE-MARKET — US Strikes Havana · Chip Bill to Become Law Jan 1 · Futures Lower
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.cyan }}>Futures (7:32 AM ET):</strong> S&P -0.60%, Nasdaq-100 -1.10%, Dow -0.37%; VIX 17.24 from 14.82.
            <strong style={{ color:C.red }}> Cuba:</strong> US hit a military site and shipyard in the Port of Havana at about 2 AM ET; no further strikes planned unless Cuba retaliates.
            <strong style={{ color:C.orange }}> Chips:</strong> Trump won't sign or veto the export bill; law on Jan 1; Nvidia -2.8% pre-market; China vows a response.
            <strong style={{ color:C.accent }}> Fed:</strong> January hike ~85%; minutes Wed 2 PM; 10Y ~5.02%; $139B of 2Y/5Y notes today.
            <strong style={{ color:C.yellow }}> Oil:</strong> WTI $81.05, Brent ~$90.6, little changed.
            <strong style={{ color:C.panic }}> Today:</strong> trade balance 8:30 AM, Dallas Fed 10:30 AM; four sessions left in 2026.
            Gold $3,604 spot, DXY ~106.4, Bitcoin ~$48,200.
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
          {CARDS.filter(c => ["S&P 500 — Futures Down 0.6%","Nasdaq — Futures Down 1.1%","Dow Jones — Futures Down 0.4%","VIX — Jumps to About 17","Cuba — US Strikes Port of Havana","Chip Export Bill — Law Jan 1 Without Signature","Trade Truce — In Doubt","Nvidia — Down 2.8% Pre-Market","OpenAI — Reported Q4 Miss Hits AI Cloud","Rare Earths — Surging Pre-Market","Breadth — Record Run Into Christmas","Bitcoin — Near $48,200"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Updated Mon Dec 28)</div>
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
            Method: Base = latest close ({fmt2(SP_CURRENT)}, Thu Dec 24); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 14.82, 4 trading days left → ±1.9%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — 5.02%","2Y Yield — 4.84%","Fed Funds Rate — 4.00-4.25%","Fed Speakers — None Scheduled This Week","PCE — Core 3.4%, 3-Year High","Dollar — Near 106.4","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Thu Dec 24)</div>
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
            Treasury par yields for Thursday, Dec 24 (via FedRateCalc). Par yields can differ by 1-2 bp from market quotes: this morning the 10-year traded near 5.02% and the 2-year near 4.84%.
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
          {CARDS.filter(c => ["Trade Balance — Due This Morning","PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Jobless Claims — 181K","Housing — Mortgage Rate 7.21%","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss","Gold — Falls 1% to About $3,604","Crude Oil (WTI) — $81.05","Iran War — US Letter Seeks Direct Talks"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — pre-market reading at 7:32 AM ET Monday, Dec 28. The last official close was 14.82 on Thursday, Dec 24. Normal zone.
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
            <div style={{ color:C.orange, fontWeight:700, fontSize:13, marginBottom:6 }}>📌 VIX Playbook — Week of Dec 28, 2026</div>
            <div style={{ color:C.text, fontSize:12, lineHeight:1.8 }}>
              <strong style={{ color:C.red }}>Nov 20 peak:</strong> 35.89 close, 40.03 intraday.<br/>
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 20.38 Thu Dec 17; 17.39 Fri Dec 18; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23; 14.82 Thu Dec 24 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> 17.24 pre-market, up 16.33% after the Havana strike and Trump's chip bill statement.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> four sessions to year-end, with $183B of note auctions Mon-Tue and FOMC minutes Wed 2 PM.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> Cuban retaliation, a Chinese rare earth ban, hawkish minutes, or a wider Gulf escalation → back toward 20.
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
              ⚖️ Futures: S&P -0.60% · Nasdaq-100 -1.10% · Dow -0.37% · VIX 17.24 · 10Y ~5.02% · WTI $81.05 · Gold $3,604
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              Open 9:30 AM ET · trade balance 8:30 AM · 2Y auction 11:30 AM · 5Y auction 1 PM · FOMC minutes Wed 2 PM
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Mon Dec 28, 2026 · Pre-market — as of 7:32 AM ET (last close Thu Dec 24)
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P 500 fut", v:"7,449.25", c:"-0.60%", neg:true },
            { l:"Nasdaq-100 fut", v:"27,961.50",c:"-1.10%", neg:true },
            { l:"Dow fut",     v:"50,693",c:"-0.37%", neg:true },
            { l:"Russell 2000 fut", v:"2,705.60",c:"-0.51%", neg:true },
            { l:"S&P 500 (Thu)", v:"7,430.93", c:"+0.71%", neg:false },
            { l:"VIX (pre-mkt)",  v:"17.24",    c:"+16.33%",      neg:true },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~85%",  neg:true  },
            { l:"2Y",         v:"~4.84%",   c:"~-2 bp",           neg:null },
            { l:"10Y",        v:"~5.02%",   c:"~-1 bp",           neg:null  },
            { l:"30Y mortgage", v:"7.21%",  c:"+6 bp (Freddie Mac)", neg:true },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"~106.4",   c:"~+0.2%",           neg:null },
            { l:"Gold (spot)", v:"$3,604.49", c:"-1.0%",          neg:null },
            { l:"WTI Oil (Feb)", v:"$81.05", c:"+0.15%",          neg:null },
            { l:"Brent (Feb)", v:"~$90.6",  c:"-0.2%",            neg:null },
            { l:"Bitcoin",    v:"$48,236",  c:"-3.08%",           neg:null  },
            { l:"NVDA (pre-mkt)", v:"$137.79",  c:"-2.84%",       neg:true },
            { l:"MU (pre-mkt)",  v:"-3.3%",   c:"chip bill",      neg:true },
            { l:"CRML (pre-mkt)", v:"+10.5%",   c:"China threat", neg:null },
            { l:"USAR (pre-mkt)",  v:"+9.1%",   c:"China threat", neg:null },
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
          Sources (Dec 24-28, 2026): Yahoo Finance (futures, VIX, WTI, Bitcoin at 7:32 AM ET), Reuters (futures, premarket movers, chip bill), AP (Thursday closes, world markets, currencies) · ABC News, RankiaPro, Rigzone, The Company Chronicle, NPR (Cuba strike) · The Next Web, Fortune, Tom's Hardware, China's foreign ministry (chip bill, China, rare earths) · Benzinga, StockAnalysis, TipRanks, PreMarket Daily, Freedom Capital Markets (premarket stocks, OpenAI report) · FinancialMarkets.com, CNBC via News USA Today, Kalkine, FedRateCalc, FactIQ (Treasury yields, auctions) · Reuters via Business Recorder (gold, silver, Fed odds) · FXStreet, Kalkine (dollar, Fed odds) · FinancialMarkets.com, Eastern Herald, Khaleej Times (Iran war, Gulf shipping, Brent) · TheStreet Pro (breadth) · Federal Reserve Board calendar, Finviz, Plus500, C. Scott Garliss, Investing Muse (week ahead, auctions, Fed speakers, earnings) · Freddie Mac PMMS (mortgage rates) · BEA, BLS, Census, Conference Board, Labor Department (earlier releases, dates on cards).
          Thursday Dec 24 close: S&P 7,430.93 / Nasdaq 25,187.15 / Nasdaq-100 28,003.51 / Dow 50,539.15 / Russell 2000 2,701.40 / VIX 14.82 / WTI February $80.93 / Brent $90.80.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Mon Dec 28 ◀" HISTORY row is a pre-market snapshot: sp, nq (Nasdaq Composite) and dj are Thursday's closes moved by the 7:32 AM ET futures change [est]; VIX and WTI are 7:32 AM ET readings, yields 5:39 AM ET and gold 0554 GMT spot. Earlier weekday "◀" rows were also pre-market snapshots and may differ from official closes; "Sat"/"Sun" rows hold the last trading day's closes. No rows were added for Dec 25-26. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). On cards, 1M compares with the "Sat Nov 28" row (Fri Nov 27 closes) and "vs Jan" figures use the "Jan 2026" row. YTD figures for the S&P, Dow and Nasdaq compare with the Dec 31, 2025 close.
          Colors show market impact for equities: green = supportive, red = headwind, yellow = neutral or mixed. Index cards are colored by the futures direction for today's open.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
