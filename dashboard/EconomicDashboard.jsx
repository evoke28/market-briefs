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

// HISTORY (Jan 2020 → Sat Jan 2 2027 · the "Fri Jan 1 ◀" and "Sat Jan 2 ◀" rows hold the official closes of Thu Dec 31 2026. Yields are Treasury par yields, WTI is the settlement, gold is spot at 4:57 PM ET)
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
  { m:"Tue Dec 29 ◀", sp:7412, nq:25022, dj:50439, yr10:5.10, yr2:4.89, fedF:4.25, cpi:3.7, unemp:4.0, vix:15.89, oil:79.98, gold:3595 },
  { m:"Wed Dec 30 ◀", sp:7404, nq:25061, dj:50496, yr10:5.08, yr2:4.87, fedF:4.25, cpi:3.7, unemp:4.0, vix:15.59, oil:77.13, gold:3545 },
  { m:"Thu Dec 31 ◀", sp:7295, nq:24581, dj:49713, yr10:5.15, yr2:4.91, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.97, oil:80.95, gold:3550 },
  { m:"Fri Jan 1 ◀", sp:7266, nq:24493, dj:49521, yr10:5.21, yr2:4.98, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.69, oil:80.87, gold:3579 },
  { m:"Sat Jan 2 ◀", sp:7266, nq:24493, dj:49521, yr10:5.21, yr2:4.98, fedF:4.25, cpi:3.7, unemp:4.0, vix:17.69, oil:80.87, gold:3579 },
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

// Treasury par yield curve for Thu Dec 31, 2026 (US Treasury data via Rate Workbench and CEO.com.pl).
const YIELD_CURVE = [
  { tenor:"3M", rate:4.46 },
  { tenor:"6M", rate:4.66 },
  { tenor:"1Y", rate:4.82 },
  { tenor:"2Y", rate:4.98 },
  { tenor:"3Y", rate:5.00 },
  { tenor:"5Y", rate:5.04 },
  { tenor:"7Y", rate:5.12 },
  { tenor:"10Y",rate:5.21 },
  { tenor:"20Y",rate:5.62 },
  { tenor:"30Y",rate:5.59 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: no NYSE sessions remain in 2026, so no new targets are computed. The levels below are the last published set
// (Dec 31 edition). Inputs then: close 7,331.44 (Wed Dec 30), VIX 16.82, 1 session left → move 1.06%. Actual 2026 close: 7,265.61 (+6.1%).
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7400, desc:"Not reached. This needed the Iran report to fade and oil to give back its jump. Instead oil settled about 6% to 7% higher, the 10-year yield ended at 5.21%, and the S&P finished about 134 points below this level." },
  { label:"Base",  color:"#f59e0b", y2026:7325, desc:"Not reached. This needed Thursday's early losses to fade. The index traded as high as 7,323 during the day, but sellers returned and it closed about 59 points below this level." },
  { label:"Bear",  color:"#ef4444", y2026:7250, desc:"Closest to the result. Oil climbed, the 10-year rose above 5.15% and chip stocks fell, as this case described. The US strikes on Iran came only after the year's last close. The S&P dipped below 7,250 during the day and closed about 16 points above it." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7265.61;   // Thu Dec 31, 2026 close (latest close and final 2026 close)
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
    label:"Iran — US and Israel Resume Strikes", val:"War resumes", change:"since Friday evening",
    dir:-1,
    detail:"The US and Israel launched major joint strikes on Iran on Friday evening, Jan 1, after US markets had closed for the year (Axios). Iran's Health Ministry says at least 97 people were killed and 389 wounded. Israel says it targeted Supreme Leader Mojtaba Khamenei; his fate is not known (AP), and the Revolutionary Guard chief denied he was killed (L'Orient Today). President Trump said the strikes will go on a long time (CBS News). Shown in red.",
    hist:{ "Started":"Fri evening Jan 1", "Killed in Iran":"At least 97", "Khamenei":"Fate not known", "Trump":"To go on a long time" },
    ts:"AP, Axios, CBS News, L'Orient Today · Jan 1-2",
  },
  {
    label:"Iran Hits Back — Gulf States Attacked", val:"Gulf attacked", change:"missiles and drones",
    dir:-1,
    detail:"Iran fired missiles and drones at Israel and Gulf states. US embassies in Riyadh, Baghdad and Doha were hit, and one person was killed in Dubai by debris (AP). Saudi Arabia said it shot down five ballistic missiles and Jordan seven (Al Jazeera). President Trump warned that he would destroy Iran's energy sites if it attacks energy sites in the region (Axios). Shown in red.",
    hist:{ "Embassies hit":"Riyadh, Baghdad, Doha", "Saudi Arabia":"5 missiles shot down", "Jordan":"7 shot down", "UN":"Iran asked for a meeting" },
    ts:"AP, Al Jazeera, Axios, CBS News · Jan 1-2",
  },
  {
    label:"Oil This Weekend — WTI Up 8% to 14%", val:"WTI ~$92", change:"unofficial · Brent ~$99.50",
    dir:-1,
    detail:"Regular oil futures are closed until Sunday at 6:00 PM ET. In thin weekend trading on Hyperliquid, WTI was $92.27 (+14.1% from Thursday's settlement) and Brent $99.51 (+10.2%) at 6:36 AM ET today (StockAnalysis). On the broker IG's weekend platform, WTI was up nearly 8% (Reuters). Kpler expects Brent to open near $98 (The National). These are not official prices. Shown in red.",
    hist:{ "WTI (Hyperliquid)":"$92.27 (+14.1%)", "Brent (Hyperliquid)":"$99.51 (+10.2%)", "WTI (IG)":"Nearly +8%", "Futures reopen":"Sun 6:00 PM ET" },
    ts:"6:36 AM ET Sat Jan 2 · StockAnalysis, Reuters, The National",
  },
  {
    label:"Gulf Shipping — Iran Bars Tankers", val:"From 8:30 AM", change:"Qatar halts two ports",
    dir:-1,
    detail:"Iran's Revolutionary Guards said oil tankers may not dock at terminals in the Gulf and the Gulf of Oman from 8:30 AM ET today, and that any terminal that defies the order is a target. QatarEnergy halted port operations at Ras Laffan and Mesaieed and told ships to leave; Oman's Sohar port also told ships to move out (Reuters). The US military suspended security support for ships crossing the Strait of Hormuz (Bloomberg via Investing.com). Shown in red.",
    hist:{ "Tanker ban":"8:30 AM ET today", "Qatar":"2 ports halted", "Oman":"Sohar: ships told to leave", "US support":"Suspended" },
    ts:"Reuters, Investing.com (citing Bloomberg) · Sat Jan 2",
  },
  {
    label:"S&P 500 — Ends 2026 Up 6.1%", val:"7,265.61", change:"Thu -0.90% · 2026 +6.1%",
    dir:-1,
    detail:"The S&P 500 closed Thursday, Dec 31, at 7,265.61, down 65.83 points (0.90%), its fourth straight loss (AP). It lost 2.2% for the week and 1.08% in December, its fourth straight monthly loss and the longest such run since 2011 (Stock Titan). It still gained 6.1% in 2026, its fourth straight annual gain and the smallest of the four. It ended about 7% below its Oct 6 record of 7,818.93. An unofficial S&P 500 contract on Hyperliquid was down 1.3% this morning (StockAnalysis). Shown in red for the day.",
    hist:{ "1D":"-0.90% Thu", "Week":"-2.2%", "December":"-1.08%", "2026":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Thu Dec 31 · stocks reopen Mon Jan 4",
  },
  {
    label:"Nasdaq — Ends 2026 Up 5.4%", val:"24,493.17", change:"Thu -0.96% · 2026 +5.4%",
    dir:-1,
    detail:"The Nasdaq Composite closed Thursday at 24,493.17, down 236.65 points (0.96%) (AP). It lost 2.8% for the week but was nearly flat in December, up 0.06% (Stock Titan). Shown in red for the day.",
    hist:{ "1D":"-0.96% Thu", "Week":"-2.8%", "December":"+0.06%", "2026":"+"+pct(24493.17,23241.99)+"%" },
    ts:"Close Thu Dec 31 · stocks reopen Mon Jan 4",
  },
  {
    label:"Dow Jones — Ends 2026 Up 3.0%", val:"49,520.78", change:"Thu -0.88% · 2026 +3.0%",
    dir:-1,
    detail:"The Dow closed Thursday at 49,520.78, down 441.73 points (0.88%) (AP). It lost 2.0% for the week and 2.56% in December (Stock Titan). Shown in red for the day.",
    hist:{ "1D":"-0.88% Thu", "Week":"-2.0%", "December":"-2.56%", "2026":"+"+pct(49520.78,48063.29)+"%" },
    ts:"Close Thu Dec 31 · stocks reopen Mon Jan 4",
  },
  {
    label:"VIX — Closes at 17.69", val:"17.69", change:"Thu +5.17% · from 16.82",
    dir:-1,
    detail:"The VIX closed Thursday at 17.69, up 0.87 points (5.17%) from 16.82 (ad-hoc-news; Portfolio Terminal). It is in the Normal zone (15-20). This close came before the new strikes on Iran, so it does not include them. Shown in red.",
    hist:{ "Thu":"+5.17%", "Wed":"+8.17%", "1:21 PM Thu":"19.08", "Zone":"Normal (15-20)" },
    ts:"Close Thu Dec 31",
  },
  {
    label:"Breadth — 439 Stocks Fell", val:"58 up, 439 down", change:"Thu · only energy rose",
    dir:-1,
    detail:"In the S&P 500, 439 stocks fell and 58 rose on Thursday (TheStreet Pro). Ten of 11 sector funds fell: industrials lost most (-1.49%), then technology (-1.37%) and real estate (-1.33%). Energy gained 0.11% (Stock Titan). The Russell 2000 lost 0.9% to 2,621.44 and ended 2026 up 5.6% (AP). Shown in red.",
    hist:{ "Weakest":"Industrials -1.49%", "Only gain":"Energy +0.11%", "Russell 2000":"-0.9%", "Russell 2026":"+5.6%" },
    ts:"TheStreet Pro, Stock Titan, AP · close Thu Dec 31",
  },
  {
    label:"10Y Yield — Ends the Year at 5.21%", val:"5.21%", change:"Thu +15 bp · 30Y 5.59%",
    dir:-1,
    detail:"The 10-year Treasury par yield rose to 5.21% on Thursday from 5.06% as oil jumped. That is its top year-end level since 1999 (Stock Titan; TheStreet Pro). It started the year at 4.18%. The 30-year rose to 5.59% from 5.47% (US Treasury data via CEO.com.pl). Shown in red: higher yields weigh on stock valuations.",
    hist:{ "vs Wed":"+15 bp", "2026":"+103 bp", "End of 2025":"4.18%", "30Y":"5.59%" },
    ts:"Treasury par yields, Thu Dec 31",
  },
  {
    label:"2Y Yield — Jumps to 4.98%", val:"4.98%", change:"Thu +15 bp · 2s10s 23 bp",
    dir:-1,
    detail:"The 2-year par yield rose to 4.98% from 4.83%. Thursday's close was the top level since Apr 30, 2024 (TheStreet Pro). The gap between the 10-year and the 2-year is 23 bp. The 2-year follows Fed expectations closely. Shown in red.",
    hist:{ "vs Wed":"+15 bp", "2s10s":"23 bp", "2026":"+151 bp", "End of 2025":"3.47%" },
    ts:"Treasury par yields, Thu Dec 31",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~87%",
    dir:-1,
    detail:"On Thursday, before the new strikes, traders put the chance of another 25 bp hike at the Jan 26-27 FOMC meeting at about 87% (CME FedWatch via The Wall Street Republic). They also expect a hike in March or April, and see roughly even odds of a third later in the year (Reuters via Business Recorder). The Fed last raised rates on Dec 9. Shown in red.",
    hist:{ "Jan hike":"~87% (Thu)", "Next after that":"Mar or Apr", "2026 hikes":"2 (Sep, Dec)", "Next FOMC":"Jan 26-27" },
    ts:"CME FedWatch via The Wall Street Republic, Thu Dec 31 · Reuters via Business Recorder, Jan 2",
  },
  {
    label:"FOMC Minutes — More Hikes Likely", val:"Hawkish", change:"almost all see further hikes",
    dir:-1,
    detail:"Minutes of the Dec 8-9 meeting, out Wednesday, Dec 30, said almost all participants judged that further rate increases would likely be appropriate if the economy develops as they expect. A couple saw merit in a half-point move in December (Quartz). Shown in red.",
    hist:{ "Meeting":"Dec 8-9", "More hikes":"Almost all", "Half-point":"A couple saw merit", "Published":"Wed Dec 30" },
    ts:"Quartz, Stock Titan · Wed Dec 30",
  },
  {
    label:"Fed Speakers — None This Weekend", val:"None", change:"next: Barr, Mon Jan 4",
    dir:0,
    detail:"No Fed speeches are scheduled this weekend. Next week: Governor Barr (Mon 8:00 AM ET) and Governor Cook (Mon 2:30 PM) on artificial intelligence; Richmond Fed President Barkin (Wed 8:30 AM), Vice Chair Jefferson (Wed 9:25 AM), San Francisco Fed President Daly on monetary policy (Wed 1:00 PM) and Vice Chair for Supervision Bowman (Wed 5:00 PM); and Jefferson again on bank lending and monetary policy (Thu 12:00 PM). Shown as neutral.",
    hist:{ "Mon Jan 4":"Barr, Cook", "Wed Jan 6":"Barkin, Jefferson, Daly, Bowman", "Thu Jan 7":"Jefferson", "Next FOMC":"Jan 26-27" },
    ts:"Federal Reserve Board calendar, Richmond Fed, San Francisco Fed, NDAQ.com events calendar · Jan 1-2",
  },
  {
    label:"Congress — Democrats Plan a Bill to End the War", val:"Next week", change:"new Congress starts Sun Jan 3",
    dir:0,
    detail:"Democrats take control of both chambers of Congress on Sunday, Jan 3. Hakeem Jeffries, expected to become House speaker, said the House will advance binding legislation to end the war early next week (Bernama). President Trump is expected to veto it, and Democrats alone do not have the two-thirds needed to override a veto (The Boston Report). Shown as neutral.",
    hist:{ "New Congress":"Sun Jan 3", "House vote":"Early next week", "Veto":"Expected", "Override":"Needs two-thirds" },
    ts:"Bernama, AP, The Boston Report · Jan 1-2",
  },
  {
    label:"Crude Oil (WTI) — $80.87 Thursday", val:"$80.87", change:"Thu +5.9% · Brent $90.33",
    dir:-1,
    detail:"WTI settled up $4.51 (5.9%) at $80.87 on Thursday and March Brent up $6.01 (7.1%) at $90.33, after reports that President Trump was weighing new strikes on Iran. WTI gained about 41% in 2026 and Brent about 48%, both their biggest annual gains since 2021 (Reuters). This is the last official price; see the weekend oil card for later trading. Shown in red: higher oil adds to inflation pressure.",
    hist:{ "WTI Thu":"+5.9%", "Brent Thu":"+7.1%", "WTI 2026":"~+41%", "Brent 2026":"~+48%" },
    ts:"Settlement Thu Dec 31 · Reuters",
  },
  {
    label:"US Crude Stocks — Up 5.0M Barrels", val:"+4.96M", change:"Finviz forecast -0.5M",
    dir:1,
    detail:"US commercial crude stocks rose 4.96 million barrels in the week ended Dec 25 to 428.3 million, against a small fall expected (EIA via Finviz and Stock Titan). Shown in green: larger supply tends to hold oil prices down. The next report is due Wednesday, Jan 6.",
    hist:{ "Actual":"+4.96M", "Expected":"-0.5M", "Total":"428.3M", "Next":"Wed Jan 6" },
    ts:"EIA via Finviz, Stock Titan · Wed Dec 30, 10:30 AM ET",
  },
  {
    label:"Copper Tariff — 15% Since Jan 1", val:"15%", change:"US copper +10% Thu",
    dir:0,
    detail:"A 15% US tariff on refined copper imports started on Friday, Jan 1, and rises to 30% on Jan 1, 2028. Ores, concentrates and scrap are excluded (Stock Titan). US copper futures rose 10.06% on Thursday to $6.03 a pound (Stock Titan) after gaining as much as 19% (Al Jazeera). Good for US miners, but a higher cost for manufacturers. Shown as neutral.",
    hist:{ "Since Jan 1":"15%", "From Jan 1, 2028":"30%", "US copper Thu":"+10.06%", "Price":"$6.03/lb" },
    ts:"Stock Titan, Al Jazeera · Dec 31-Jan 1",
  },
  {
    label:"Copper Miners — Freeport +12.5%", val:"FCX +12.5%", change:"Thu · HBM +13.1% · SCCO +4.5%",
    dir:1,
    detail:"Copper miners were Thursday's winners after the tariff news: Hudbay rose 13.1%, Freeport-McMoRan 12.5% and Southern Copper 4.5% (Kiplinger). It was Freeport's best day since Apr 9, 2025 (TheStreet Pro). Shown in green.",
    hist:{ "FCX":"+12.5%", "HBM":"+13.1%", "SCCO":"+4.5%", "ERO":"+5.0%" },
    ts:"Kiplinger, Stock Titan, TheStreet Pro · close Thu Dec 31",
  },
  {
    label:"Chip Stocks — Micron -2.6%", val:"MU -2.6%", change:"Thu · AVGO -1.7% · NVDA -1.3%",
    dir:-1,
    detail:"Micron fell 2.6% on Thursday, its ninth straight loss (TheStreet Pro). Broadcom lost 1.7%, AMD 1.4% and Nvidia 1.3% (Stock Titan). Nvidia had its first annual decline since 2022 (Kiplinger). Shown in red.",
    hist:{ "MU":"-2.6%", "AVGO":"-1.7%", "AMD":"-1.4%", "NVDA":"-1.3%" },
    ts:"Stock Titan, TheStreet Pro, Kiplinger · close Thu Dec 31",
  },
  {
    label:"Airlines & Cruises — Hit by Oil", val:"JBLU -13.1%", change:"Thu · NCLH -5.1% · UAL -4.2%",
    dir:-1,
    detail:"Travel stocks fell on Thursday as fuel costs jumped: JetBlue lost 13.1%, Frontier 10.3%, Norwegian Cruise Line 5.1%, United 4.2% and Carnival 4.0% (Stock Titan). Delta fell 3.3% (Kiplinger). Higher oil and closed airspace could weigh on them again on Monday. Shown in red.",
    hist:{ "JBLU":"-13.1%", "NCLH":"-5.1%", "UAL":"-4.2%", "DAL":"-3.3%" },
    ts:"Stock Titan, Kiplinger · close Thu Dec 31",
  },
  {
    label:"Canada Cars — Tariff Raised to 35%", val:"35%", change:"from 25% · start date not set",
    dir:-1,
    detail:"President Trump signed a proclamation on Thursday that raises the tariff on Canadian passenger vehicles to 35% from 25% and sets 35% on core Canadian auto parts. For goods that qualify under the USMCA trade deal it applies only to non-US content. It starts within a week of a Federal Register notice. Prime Minister Carney called it entirely unjustified (Fox Business). Shown in red.",
    hist:{ "New rate":"35%", "Old rate":"25%", "Start":"After official notice", "Canada":"Reviewing response" },
    ts:"Fox Business, Irish Times · Dec 31-Jan 1",
  },
  {
    label:"China — Vows Retaliation on Car Ban", val:"Jan 1", change:"no measures named yet",
    dir:-1,
    detail:"China's commerce ministry said on Friday that it will take strong retaliatory measures against a new US law that bans Chinese-made cars for at least 15 years. It named no measures and gave no date (Seoul Economic Daily). Shown in red: more trade tension with China.",
    hist:{ "US law":"Bans Chinese cars", "Runs":"At least 15 years", "China":"Will retaliate", "Measures":"None named" },
    ts:"Seoul Economic Daily, Irish Times, AP · Dec 31-Jan 1",
  },
  {
    label:"Chip Export Law — Now in Effect", val:"In force", change:"bars Nvidia Blackwell sales to China",
    dir:-1,
    detail:"The Export Controls Modernization Act of 2026 is now law without President Trump's signature. AP gave the date as Jan 1 and Bloomberg as Jan 2. It bars sales of Nvidia's Blackwell chips to China, keeps the older H200 eligible and raises fines to $1.2 million per violation (Chip Dispatch). Advisers to Beijing expect China to start with small steps (Bloomberg); its pause on earlier rare earth export rules ends on Jan 10 (Storm Media). Shown in red.",
    hist:{ "Blackwell":"Barred", "H200":"Still eligible", "Fine":"$1.2M each", "Rare earth pause":"Ends Jan 10" },
    ts:"Chip Dispatch, Bloomberg, Storm Media · Dec 31-Jan 1",
  },
  {
    label:"Tesla — Q4 Deliveries Due Today", val:"481,871 exp.", change:"not out at press time · year ago 418,227",
    dir:0,
    detail:"Tesla is expected to report fourth-quarter deliveries today. They were not out when this edition was prepared. The company-compiled average of 28 analyst forecasts is 481,871 vehicles, against 418,227 a year earlier, and 16.8 GWh of energy storage (The Boston Report; Not a Tesla App). Shares closed at $389.99 on Thursday, up 0.63% (The Wall Street Republic). Shown as neutral.",
    hist:{ "Expected":"481,871", "Q4 2025":"418,227", "Storage exp.":"16.8 GWh", "TSLA Thu":"+0.63%" },
    ts:"The Boston Report, Not a Tesla App, The Wall Street Republic · Dec 30-Jan 1",
  },
  {
    label:"China EV Sales — BYD Flat in 2026", val:"BYD +0.07%", change:"Dec +15.1% · XPeng Dec +60.6%",
    dir:0,
    detail:"BYD sold 4.61 million new energy vehicles in 2026, up 0.07%, with December up 15.1% to 483,860. In December, XPeng deliveries rose 60.6% to 60,252 and Leapmotor 96.7% to 118,848, while NIO fell 26.1% to 35,581 and Li Auto 6.1% to 41,553 (CnEVPost). Shown as neutral.",
    hist:{ "BYD Dec":"483,860 (+15.1%)", "XPeng Dec":"60,252 (+60.6%)", "NIO Dec":"35,581 (-26.1%)", "Li Auto Dec":"41,553 (-6.1%)" },
    ts:"CnEVPost · Fri Jan 1",
  },
  {
    label:"Gold — Down 17.7% in 2026", val:"$3,578.62", change:"Thu about +1.6% spot",
    dir:0,
    detail:"Spot gold was $3,578.62 an ounce at 4:57 PM ET on Thursday, down 17.7% for the year (Longbridge), its weakest year since 2013. It rose about 1.6% on the day (The Rio Times). Gold trading reopens on Sunday evening. An unofficial weekend gold contract was down 0.6% this morning (StockAnalysis). Shown as neutral.",
    hist:{ "Thu":"~+1.6%", "2026":"-17.7%", "Comex settle":"$3,584.70", "Weakest since":"2013" },
    ts:"Spot at 4:57 PM ET Thu Dec 31 · Longbridge, The Rio Times",
  },
  {
    label:"Dollar — Up About 9% in 2026", val:"DXY ~107.5", change:"Thu +0.5%",
    dir:-1,
    detail:"The dollar index rose about 0.5% on Thursday to about 107.5, its top level since February 2025, and gained about 9% in 2026 (TheStreet Pro), its strongest year since 2015 (Reuters via AOL). Shown in red: a strong dollar trims the overseas earnings of US companies.",
    hist:{ "Thu":"+0.5%", "2026":"~+9%", "Last this high":"Feb 2025", "Strongest year since":"2015" },
    ts:"TheStreet Pro, Reuters via AOL · Thu Dec 31",
  },
  {
    label:"Bitcoin — Near $47,100", val:"~$47,100", change:"-3.6% after the strikes",
    dir:-1,
    detail:"Bitcoin was down 3.6% at about $47,100 at 6:35 AM ET today (StockAnalysis). It briefly touched about $46,400-$46,600 after news of the strikes (Crypto Times). Crypto is one of the few markets open this weekend, so it gives an early look at risk appetite. Shown in red.",
    hist:{ "Sat 6:35 AM ET":"~$47,100", "Low after strikes":"~$46,400-46,600", "Fri 12:45 AM ET":"~$49,105" },
    ts:"6:35 AM ET Sat Jan 2 · StockAnalysis, Crypto Times",
  },
  {
    label:"Jobless Claims — 188K, Still Low", val:"188K", change:"exp. 185-190K · prior 182K",
    dir:0,
    detail:"Initial jobless claims were 188,000 in the week ended Dec 26, up from a revised 182,000 and between the 185,000 (TheStreet Pro) and 190,000 (Stock Titan) forecasts. Continuing claims were 1.637 million. Layoffs remain low. Shown as neutral.",
    hist:{ "Actual":"188K", "Prior (rev.)":"182K", "Continuing":"1.637M", "4-wk avg":"186.25K" },
    ts:"Labor Department via TheStreet Pro, Stock Titan · Thu Dec 31, 8:30 AM ET",
  },
  {
    label:"Chicago PMI — 53.9", val:"53.9", change:"exp. 56.6 · prior 57.4",
    dir:-1,
    detail:"The Chicago business barometer fell 3.5 points to 53.9 in December from 57.4, below the 56.6 forecast (Finviz; Stock Titan). It is still above 50, which means activity is growing. Shown in red for the miss.",
    hist:{ "Dec":"53.9", "Forecast":"56.6", "Nov":"57.4", "Level":"Above 50 = growth" },
    ts:"Finviz · Wed Dec 30, 9:45 AM ET",
  },
  {
    label:"China PMI — 49.5, As Forecast", val:"49.5", change:"prior 49.4 · private survey Sunday night",
    dir:0,
    detail:"China's official manufacturing PMI rose to 49.5 in December from 49.4, in line with forecasts and below 50 for a third month (National Bureau of Statistics via StockAnalysis and FXStreet). The private RatingDog manufacturing survey is due Sunday at 8:45 PM ET; forecasts are 51.1 (Reuters poll via StockNow) to 51.3 (ActionForex), down from 51.6. Shown as neutral.",
    hist:{ "Manufacturing":"49.5 (exp. 49.5)", "Non-mfg":"50.0 (Nov 49.7)", "RatingDog exp.":"51.1-51.3 (Nov 51.6)", "RatingDog due":"Sun 8:45 PM ET" },
    ts:"NBS via StockAnalysis, FXStreet · StockNow, ActionForex · Dec 31-Jan 2",
  },
  {
    label:"Mortgage Rates — Rise to 7.25%", val:"7.25%", change:"prior 7.21% · year ago 6.15%",
    dir:-1,
    detail:"The average 30-year fixed mortgage rate rose to 7.25% from 7.21%, and the 15-year to 6.63% from 6.59% (Freddie Mac). A year ago they were 6.15% and 5.44%. The 30-year is at its top level since Nov 19 (The Company Chronicle). Shown in red: higher rates weigh on housing.",
    hist:{ "30Y":"7.25%", "15Y":"6.63%", "30Y year ago":"6.15%", "Top since":"Nov 19 (7.28%)" },
    ts:"Freddie Mac · Thu Dec 31, 12:00 PM ET",
  },
  {
    label:"Trade Deficit — Record $162.7B", val:"-$162.7B", change:"exp. about -$146B · prior -$149.7B",
    dir:-1,
    detail:"The advance goods trade deficit widened to a record $162.7 billion in November from $149.7 billion, far more than the roughly $146 billion expected (TheStreet Pro; Finviz). The full trade report for November is due Thursday, Jan 7. Shown in red: a wider deficit subtracts from Q4 GDP.",
    hist:{ "Actual":"-$162.7B", "Exp.":"-$145.6B to -$146.0B", "Imports":"+1.8%", "Exports":"-3.0%" },
    ts:"Census, released Mon Dec 28, 8:30 AM ET · via TheStreet Pro, Finviz",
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
    label:"Consumer Confidence — 92.2", val:"92.2", change:"-10.2 pts (Dec 22)",
    dir:-1,
    detail:"The Conference Board's consumer confidence index fell 10.2 points to 92.2 in December from a revised 102.4 (Conference Board release, Tue Dec 22). The Expectations Index fell to 73.8, below the 80 level the board ties to recession risk. Shown in red.",
    hist:{ "Dec":"92.2", "Nov rev.":"102.4", "Expectations":"73.8", "Present":"119.9" },
    ts:"Conference Board, Tue Dec 22, 10:00 AM ET",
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
    detail:"Nonfarm payrolls fell by 6,000 in November vs about +86,000 to +90,000 expected (BLS, released Fri Dec 4, 8:30 AM ET). Unemployment fell to 4.0% from 4.1%, partly because the labor force shrank. The December report is due Friday, Jan 8; forecasts are +67,000 (LSEG poll via Reuters) to +70,000 jobs (FX Leaders) and 4.1% unemployment. Shown as neutral: weaker jobs hurt growth but ease pressure for more Fed hikes.",
    hist:{ "Nov":"-6K", "Dec forecast":"+67-70K", "1M":"Oct rev 144K", "YTD":"3-mo avg 47K" },
    ts:"Released Fri Dec 4, 8:30 AM ET · next report Jan 8, 2027",
  },
  {
    label:"BoJ — 1.50%", val:"1.50%", change:"hiked Dec 18",
    dir:-1,
    detail:"The Bank of Japan raised its policy rate 25 bp to 1.50%, the highest since 1995, on Friday, Dec 18. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"—", "1M":"+25 bp Fri Dec 18", "2026":"3 hikes" },
    ts:"BoJ decision, Fri Dec 18",
  },
  {
    label:"ECB — Hiked to 2.75%", val:"2.75%", change:"+25 bp Thu Dec 17",
    dir:-1,
    detail:"The European Central Bank raised its deposit rate 25 bp to 2.75% on Thursday, Dec 17. Shown in red: global tightening.",
    hist:{ "1D":"—", "1W":"—", "1M":"+25 bp Dec 17", "2026":"3 hikes (Jun, Sep, Dec)" },
    ts:"ECB decision, Thu Dec 17",
  },
  {
    label:"BoE — Held 4.00%, 5-4 Vote", val:"4.00%", change:"4 votes for 4.25%",
    dir:0,
    detail:"The Bank of England held Bank Rate at 4.00% on Thursday, Dec 17, in a 5-4 vote, with four members voting for a hike. Shown as neutral.",
    hist:{ "1D":"—", "1W":"—", "1M":"Hold 5-4 Dec 17", "2026":"—" },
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
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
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
      title:"① GEOPOLITICS — US and Israel Resume War on Iran",
      body:"The US and Israel launched major joint strikes on Iran on Friday evening, when US markets were already closed (Axios). Iran's Health Ministry says at least 97 people were killed (AP). Iran fired back at Israel and Gulf states, and US embassies in Riyadh, Baghdad and Doha were hit (AP). President Trump said the strikes will go on a long time (CBS News). He holds a news conference today at 9:00 AM ET (The Times of Israel).",
    },
    {
      color:C.cyan,
      title:"② OIL — Weekend Prices Jump, Gulf Ports Shut",
      body:"In thin weekend trading, WTI was $92.27 (+14.1%) and Brent $99.51 (+10.2%) on Hyperliquid at 6:36 AM ET (StockAnalysis); on IG's platform WTI was up nearly 8% (Reuters). The last official settlements are $80.87 and $90.33 from Thursday. Iran barred tankers from Gulf oil terminals from 8:30 AM ET today, and QatarEnergy halted two ports (Reuters). The US suspended security support for ships in the Strait of Hormuz (Bloomberg via Investing.com). Futures reopen Sunday at 6:00 PM ET.",
    },
    {
      color:C.accent,
      title:"③ BONDS & FED — Higher Oil Adds to Inflation Worries",
      body:"The 10-year Treasury yield ended the year at 5.21% and the 2-year at 4.98%, both up 15 bp on Thursday (US Treasury data). Traders saw about an 87% chance of a Fed hike on Jan 27 (CME FedWatch via The Wall Street Republic). That was before the strikes. A lasting oil jump would lift inflation, but war can also send investors into bonds, so the first move in yields on Monday is uncertain.",
    },
    {
      color:C.orange,
      title:"④ TRADE & CONGRESS — Tariffs Start, New Congress Sunday",
      body:"The 15% US tariff on refined copper started on Jan 1; US copper had jumped 10.06% on Thursday (Stock Titan). The tariff on Canadian cars rises to 35%, with no start date yet (Fox Business). China vowed on Friday to retaliate against a US ban on its cars (Seoul Economic Daily). Democrats take control of Congress on Sunday and plan a bill to end the war early next week (Bernama).",
    },
    {
      color:C.yellow,
      title:"⑤ TECH & CARS — Chip Law in Force, Tesla Due Today",
      body:"A new US law bars sales of Nvidia's Blackwell chips to China (Chip Dispatch). Advisers to Beijing expect a small first response (Bloomberg). Micron fell 2.6% on Thursday, its ninth straight loss (TheStreet Pro). Tesla's fourth-quarter deliveries are due today; analysts expect about 482,000 (The Boston Report). BYD's 2026 sales were nearly flat, up 0.07% (CnEVPost).",
    },
    {
      color:C.green,
      title:"⑥ BACKDROP — S&P 500 Ended 2026 Up 6.1%",
      body:"The S&P 500 closed the year at 7,265.61, up 6.1% for 2026 but down four days in a row (AP). The Nasdaq gained 5.4% in 2026, the Dow 3.0% and the Russell 2000 5.6%. None of these closes includes the new strikes. An unofficial S&P 500 contract was down 1.3% this weekend (StockAnalysis) and Bitcoin fell 3.6% to about $47,100. Stocks reopen on Monday, Jan 4, and the December jobs report is due on Friday, Jan 8.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Sat Jan 2, 2027 (weekend review, data as of Thu Dec 31 close)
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
    { date:"Thu Dec 31", label:"✅ S&P -0.90% · Dow -0.88% · Nasdaq -0.96%", state:"done",
      items:["S&P 7,265.61 · Dow 49,520.78 · Nasdaq 24,493.17 · VIX 17.69","Jobless claims: 188K (exp. 185-190K, prior 182K)","30-year mortgage rate: 7.25% (prior 7.21%)","WTI $80.87 (+5.9%) · Brent $90.33 (+7.1%)"] },
    { date:"Fri Jan 1", label:"✅ Markets Closed (New Year's Day)", state:"done",
      items:["Evening: US and Israel resume strikes on Iran","15% refined copper tariff started","China vowed retaliation over US ban on Chinese cars"] },
    { date:"Sat Jan 2", label:"📌 TODAY · Markets Closed (Weekend)", state:"current",
      items:["8:30 AM: Iran's ban on tankers at Gulf oil terminals starts","9:00 AM: Trump news conference on Iran","Tesla Q4 deliveries due (exp. 481,871)"] },
    { date:"Sun Jan 3", label:"🔜 Futures Reopen", state:"pending",
      items:["New Congress starts; Democrats take control","6:00 PM: US stock, oil and gold futures reopen","8:45 PM: China RatingDog manufacturing PMI (exp. 51.1-51.3, prior 51.6)"] },
    { date:"Mon Jan 4", label:"🔜 First Session of 2027", state:"pending",
      items:["8:00 AM: Fed's Barr (panel on AI)","9:45 AM: S&P Global manufacturing PMI, Dec final (prior 53.8)","10:00 AM: construction spending, Nov (exp. +0.5%, prior +1.7%)","2:30 PM: Fed's Cook (panel on AI)"] },
    { date:"Tue Jan 5", label:"🔜 ISM & JOLTS", state:"pending",
      items:["10:00 AM: ISM manufacturing, Dec (exp. about 55, prior 55.4)","10:00 AM: JOLTS job openings, Nov (exp. 7.75M, prior 7.739M)","Santa Claus rally window ends"] },
    { date:"Wed Jan 6", label:"🔜 ADP & Fed Speakers", state:"pending",
      items:["8:15 AM: ADP jobs, Dec (exp. 39-45K, prior 76K)","8:30 AM: Fed's Barkin in Raleigh","9:25 AM: Fed's Jefferson (welcoming remarks)","10:30 AM: EIA oil stocks","1:00 PM: Fed's Daly on monetary policy","5:00 PM: Fed's Bowman","AMC: Constellation Brands earnings"] },
    { date:"Thu Jan 7", label:"🔜 Trade & Services", state:"pending",
      items:["8:30 AM: trade balance, Nov (exp. -$116.2B, prior -$120.3B)","8:30 AM: jobless claims (exp. 185-193K, prior 188K)","10:00 AM: ISM services, Dec (exp. 55.2-55.3, prior 55.8); factory orders, Nov (exp. -0.9%, prior +1.0%)","12:00 PM: Fed's Jefferson on bank lending and policy"] },
    { date:"Fri Jan 8", label:"🔜 December Jobs Report", state:"pending",
      items:["8:30 AM: payrolls (exp. +67-70K, prior -6K); unemployment (exp. 4.1%, prior 4.0%)","10:00 AM: University of Michigan sentiment, Jan (exp. about 55.4-55.7)"] },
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
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Release times and forecasts: NDAQ.com events calendar, ActionForex, FX Leaders, Reuters and StockNow. Fed speakers: Federal Reserve Board calendar, Richmond Fed, San Francisco Fed and NDAQ.com. Futures hours: The Company Chronicle and StockAnalysis.</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; has since fallen nine sessions in a row.", verdict:"BEAT", stock:"-2.6% Thu Dec 31" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri Dec 18" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"-4.0% Thu Dec 31" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Dec 22" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Dec 22" },
  ];
  const tonight = ["Today: no earnings; Tesla Q4 deliveries due","Mon Jan 4: no major reports","Jan 6 AMC: Constellation Brands","Jan 12 BMO: Delta Air Lines","Jan 14: JPMorgan, Citi, TSMC; Wells Fargo expected","Jan 15: Bank of America"];
  const closes = ["S&P 500 7,265.61 (-0.90%)","Nasdaq 24,493.17 (-0.96%)","Dow 49,520.78 (-0.88%)","VIX 17.69 (+5.17%)","10Y 5.21% · 2Y 4.98%","WTI $80.87 · gold $3,578.62 spot"];
  const vColor = { BEAT:C.green, MISS:C.red, SPLIT:C.yellow, WATCH:C.cyan, RAISE:C.green };
  const stkColor = s => s.startsWith("+") || s.startsWith("Higher") ? C.green : (s.startsWith("−") || s.startsWith("-") || s.startsWith("~-") || s.startsWith("Fell")) ? C.red : C.muted;
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:10 }}>📊 EARNINGS RECAP — No Reports This Weekend</div>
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
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Thursday Dec 31 Closes (top) · Coming Up (bottom)</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
          {closes.map((n,i) => (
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
          Constellation Brands, Delta, JPMorgan, TSMC and Bank of America dates per company notices; Citi and Wells Fargo per Admiral Markets (Wells Fargo has not confirmed its date). Paychex and KB Home figures are from their Dec 22 releases and 8-Ks; Micron, Nike and Carnival results are from their releases.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Where the VIX closed Thursday, Dec 24 (14.82), after falling 59% from its Nov 20 close of 35.89, the biggest five-week drop in Cboe data back to 1990 (24/7 Wall St.)." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"LAST CLOSE (17.69 on Thursday, Dec 31, up 5.17% from 16.82, before the new strikes on Iran). Also where it closed Dec 18-23 (15.68-17.39) and Dec 28-30 (15.43-16.82)." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX closed Dec 11-17 (20.4-25.4) and most of Nov 23-30. The new US and Israeli strikes on Iran and the weekend jump in oil could push it back here on Monday." },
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
            🗓️ WEEKEND REVIEW — US and Israel Resume Strikes on Iran · Oil Jumps in Weekend Trading · Stocks Reopen Monday
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.red }}>Iran:</strong> the US and Israel launched major strikes on Friday evening; Iran fired back at Israel and Gulf states, and US embassies were hit. Trump speaks today at 9:00 AM ET.
            <strong style={{ color:C.yellow }}> Oil:</strong> unofficial weekend prices put WTI near $92 and Brent near $99.50, against $80.87 and $90.33 at Thursday's settlement. Iran bars tankers from Gulf terminals from 8:30 AM ET.
            <strong style={{ color:C.cyan }}> Last closes (Thu Dec 31):</strong> S&P 7,265.61 (-0.90%), Nasdaq 24,493.17 (-0.96%), Dow 49,520.78 (-0.88%); VIX 17.69. None of these includes the strikes.
            <strong style={{ color:C.accent }}> Fed and bonds:</strong> 10Y 5.21%; January hike ~87% on Thursday.
            <strong style={{ color:C.panic }}> Next:</strong> Tesla deliveries due today, futures reopen Sunday 6:00 PM ET, jobs report Jan 8.
            Gold $3,578.62 spot (Thu), DXY ~107.5, Bitcoin ~$47,100.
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
          {CARDS.filter(c => ["S&P 500 — Ends 2026 Up 6.1%","Nasdaq — Ends 2026 Up 5.4%","Dow Jones — Ends 2026 Up 3.0%","VIX — Closes at 17.69","Breadth — 439 Stocks Fell","Iran — US and Israel Resume Strikes","Copper Miners — Freeport +12.5%","Chip Stocks — Micron -2.6%","Airlines & Cruises — Hit by Oil","Tesla — Q4 Deliveries Due Today","China EV Sales — BYD Flat in 2026","Canada Cars — Tariff Raised to 35%","China — Vows Retaliation on Car Ban","Chip Export Law — Now in Effect","Bitcoin — Near $47,100"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Expired Thu Dec 31 · Final Result)</div>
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
            Final result: the S&P 500 closed 2026 at {fmt2(SP_CURRENT)} (Thu Dec 31), a full-year gain of {retStr(SP_CURRENT,SP_YEAR_START)}. No trading days remain, so these scenarios have expired and no new targets were set. The levels above are the last published set (Dec 31 edition). Method: Base = latest close then (7,331.44, Wed Dec 30); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 16.82, 1 trading day left → ±1.1%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — Ends the Year at 5.21%","2Y Yield — Jumps to 4.98%","Fed Funds Rate — 4.00-4.25%","FOMC Minutes — More Hikes Likely","Fed Speakers — None This Weekend","PCE — Core 3.4%, 3-Year High","Dollar — Up About 9% in 2026","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Thu Dec 31)</div>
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
            Treasury par yields for Thursday, Dec 31 (US Treasury data via Rate Workbench and CEO.com.pl). The bond market is closed until Monday.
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
          {CARDS.filter(c => ["Oil This Weekend — WTI Up 8% to 14%","Crude Oil (WTI) — $80.87 Thursday","US Crude Stocks — Up 5.0M Barrels","Gulf Shipping — Iran Bars Tankers","Iran Hits Back — Gulf States Attacked","Congress — Democrats Plan a Bill to End the War","Gold — Down 17.7% in 2026","Copper Tariff — 15% Since Jan 1","Jobless Claims — 188K, Still Low","Chicago PMI — 53.9","China PMI — 49.5, As Forecast","Mortgage Rates — Rise to 7.25%","Trade Deficit — Record $162.7B","PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — official close on Thursday, Dec 31, before the new strikes on Iran. Markets are closed until Monday. Normal zone.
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
            <div style={{ color:C.orange, fontWeight:700, fontSize:13, marginBottom:6 }}>📌 VIX Playbook — Weekend of Jan 2-3, 2027</div>
            <div style={{ color:C.text, fontSize:12, lineHeight:1.8 }}>
              <strong style={{ color:C.red }}>Nov 20 peak:</strong> 35.89 close, 40.03 intraday.<br/>
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 20.38 Thu Dec 17; 17.39 Fri Dec 18; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23; 14.82 Thu Dec 24; 15.43 Mon Dec 28; 15.55 Tue Dec 29; 16.82 Wed Dec 30; 17.69 Thu Dec 31 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> 17.69, up 5.17% on Thursday and up from 14.82 a week earlier.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> futures reopen Sunday at 6:00 PM ET with the first reaction to the strikes, then ISM and JOLTS on Tuesday and the jobs report on Friday, Jan 8.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> damage to Gulf oil and gas sites or a long stop to tanker traffic → back above 20.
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
              ⚖️ 2026 results: S&P +6.1% · Nasdaq +5.4% · Dow +3.0% · VIX 17.69 · 10Y 5.21% · WTI $80.87 · Gold $3,578.62
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              US and Israel resumed strikes on Iran Friday evening · Futures reopen Sun 6:00 PM ET · Stocks reopen Mon Jan 4, 9:30 AM ET
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Sat Jan 2, 2027 · Weekend review — data as of Thu Dec 31 close
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P 500 (Thu)", v:"7,265.61", c:"-0.90%", neg:true },
            { l:"Nasdaq (Thu)", v:"24,493.17", c:"-0.96%", neg:true },
            { l:"Dow (Thu)", v:"49,520.78", c:"-0.88%", neg:true },
            { l:"Russell 2000 (Thu)", v:"2,621.44", c:"-0.9%", neg:true },
            { l:"VIX (Thu)",  v:"17.69",    c:"+5.17%",      neg:true },
            { l:"WTI weekend (unofficial)", v:"$92.27", c:"+14.1% · 6:36 AM ET Sat", neg:true },
            { l:"Brent weekend (unofficial)", v:"$99.51", c:"+10.2% · 6:36 AM ET Sat", neg:true },
            { l:"WTI (Thu settle)", v:"$80.87", c:"+5.9%",           neg:true },
            { l:"Brent Mar (Thu settle)", v:"$90.33",  c:"+7.1%",            neg:true },
            { l:"Bitcoin (Sat)",    v:"~$47,100",  c:"-3.6%",           neg:true  },
            { l:"S&P 500 in 2026", v:"+6.1%", c:"fourth annual gain in a row", neg:false },
            { l:"Nasdaq in 2026", v:"+5.4%", c:"full year", neg:false },
            { l:"Dow in 2026", v:"+3.0%", c:"full year", neg:false },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~87% (Thu)",  neg:true  },
            { l:"2Y",         v:"4.98%",   c:"+15 bp",           neg:true },
            { l:"10Y",        v:"5.21%",   c:"+15 bp",           neg:true  },
            { l:"30Y mortgage", v:"7.25%",  c:"prior 7.21%", neg:true },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"~107.5",   c:"+0.5%", neg:true },
            { l:"Gold (Thu spot)", v:"$3,578.62", c:"~+1.6%",         neg:null },
            { l:"NVDA (Thu)", v:"-1.3%",  c:"chip law in force",            neg:true },
            { l:"FCX (Thu)",  v:"+12.5%",   c:"copper tariff",           neg:false },
            { l:"JBLU (Thu)", v:"-13.1%",   c:"higher oil", neg:true },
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
          Sources (Dec 31, 2026 - Jan 2, 2027): AP, Axios, CBS News, Al Jazeera, L'Orient Today, The Times of Israel (Iran) · Reuters (oil, ports, jobs forecast, rate bets) · Investing.com citing Bloomberg (Hormuz) · StockAnalysis (weekend prices) · The National (oil forecasts) · Bernama, The Boston Report (Congress) · Crypto Times (Bitcoin) · CnEVPost (China car sales) · AP (closes, weekly and annual changes) · Stock Titan (December changes, sectors, movers, copper, claims) · TheStreet Pro (breadth, dollar, yields, claims) · Kiplinger (movers) · ad-hoc-news, Portfolio Terminal (VIX close) · US Treasury par yields via Rate Workbench, CEO.com.pl and Advisor Perspectives · The Wall Street Republic (Fed odds) · Longbridge and The Rio Times (gold) · Freddie Mac (mortgages) · Al Jazeera (copper) · Fox Business, Irish Times (Canada) · Seoul Economic Daily (China) · Chip Dispatch, Bloomberg, Storm Media (chip law) · The Boston Report, Not a Tesla App (Tesla) · NDAQ.com, ActionForex, FX Leaders, StockNow, The Company Chronicle (calendar) · Federal Reserve Board, Richmond Fed, San Francisco Fed, NDAQ.com (Fed speakers) · Quartz (Fed minutes) · BEA, BLS, Census, Conference Board, Finviz (earlier releases, dates on cards).
          Thursday Dec 31 close: S&P 7,265.61 / Nasdaq 24,493.17 / Dow 49,520.78 / Russell 2000 2,621.44 / VIX 17.69 / WTI $80.87 / Brent $90.33.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Fri Jan 1 ◀" and "Sat Jan 2 ◀" HISTORY rows hold the official closes of Thursday, Dec 31: nq is the Nasdaq Composite, yields are Treasury par yields, WTI is the settlement and gold is spot at 4:57 PM ET. Earlier weekday "◀" rows were pre-market snapshots and may differ from official closes; "Sat"/"Sun" rows hold the last trading day's closes. No rows were added for Dec 25-26. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). "2026" figures for the S&P, Dow and Nasdaq compare with the Dec 31, 2025 close.
          Weekend oil, S&P 500 and gold prices come from unofficial, thinly traded platforms and may differ from Sunday's reopening prices.
          Colors show market impact for equities: green = supportive, red = headwind, yellow = neutral or mixed. Index cards are colored by Thursday's move.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
