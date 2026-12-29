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

// HISTORY (Jan 2020 → Tue Dec 29 2026 · "Tue Dec 29 ◀" = pre-market snapshot: index values are Monday Dec 28 closes moved by the 7:48 AM ET futures change [est]; VIX and WTI (February) are 7:48 AM ET readings; yields are early-morning readings published 5:18 AM ET; gold is spot at 6:00 AM ET)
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

// Treasury par yield curve for Mon Dec 28, 2026 (all maturities via centralbank.watch; 2Y, 5Y and 10Y also shown by US Close Ledger).
const YIELD_CURVE = [
  { tenor:"3M", rate:4.50 },
  { tenor:"6M", rate:4.64 },
  { tenor:"1Y", rate:4.75 },
  { tenor:"2Y", rate:4.85 },
  { tenor:"3Y", rate:4.85 },
  { tenor:"5Y", rate:4.87 },
  { tenor:"7Y", rate:4.94 },
  { tenor:"10Y",rate:5.04 },
  { tenor:"20Y",rate:5.47 },
  { tenor:"30Y",rate:5.44 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: Base = latest close rounded to 25; Bull/Bear = close × (1 ± VIX/100 × √(days/252)), rounded to 25.
// Inputs: close 7,418.97 (Mon Dec 28), VIX 15.43 (Mon Dec 28 close), 3 NYSE sessions left (Dec 29-31) → move 1.68%. No Base tilt.
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7550, desc:"The Santa Claus rally resumes: Cuba does not retaliate and Washington holds off on a second round of strikes, today's 7-year auction draws solid demand and pulls the 10-year back toward 5%, and Wednesday's FOMC minutes point to no more hikes than traders already expect. The S&P ends near 7,550, still about 3% below its Oct 6 record of 7,818.93." },
  { label:"Base",  color:"#f59e0b", y2026:7425, desc:"Thin year-end trading keeps the S&P close to its 7,418.97 close of Dec 28. The 10-year settles around 5.0-5.1%, January hike odds stay near 83% after the minutes, Cuba and the Gulf stay tense without a new escalation, and China holds its response to the chip law until after Jan 1. The year ends near 7,425." },
  { label:"Bear",  color:"#ef4444", y2026:7300, desc:"Yields break higher after a weak 7-year auction or hawkish minutes, or Trump orders a second phase in Cuba, or China answers the chip law with a rare earth export ban. The S&P falls through its 50-day and 200-day averages near 7,400, chip and AI stocks lead the losses, and the year ends near 7,300, still up for 2026." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7418.97;   // Mon Dec 28, 2026 close (latest close)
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
    label:"S&P 500 — Futures Down 0.1%", val:"7,418.97", change:"Mon -0.16% · futures -0.10%",
    dir:-1,
    detail:"The S&P 500 closed Monday, Dec 28, at 7,418.97, down 11.96 points (0.16%), after falling as much as 0.7% early in the session (AP; TheStreet Pro). S&P 500 futures were down 7.25 points (0.10%) at 7,473.00 at 7:48 AM ET today (Yahoo Finance). The index is up 8.4% for the year and about 5% below its Oct 6 record of 7,818.93. It sits just above its 50-day average (7,399) and 200-day average (7,395). Shown in red for the futures direction.",
    hist:{ "1D":"-0.16% Mon", "Mon low":"~-0.7%", "1M":"+"+pct(7418.97,7297)+"%", "YTD":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Mon Dec 28 · futures 7:48 AM ET Tue Dec 29",
  },
  {
    label:"Nasdaq — Futures Down 0.3%", val:"25,090.63", change:"Mon -0.38% · NQ futures -0.27%",
    dir:-1,
    detail:"The Nasdaq Composite closed Monday at 25,090.63, down 96.52 points (0.38%) (AP), and the Nasdaq-100 at 27,924.64, down 0.28% (The Company Chronicle). Nasdaq-100 futures were down 76.75 points (0.27%) at 28,108.00 at 7:48 AM ET today (Yahoo Finance), after trading slightly higher overnight. Higher bond yields and weaker chip stocks weigh. Shown in red.",
    hist:{ "1D":"-0.38% Mon", "NDX Mon":"-0.28%", "1M":"Comp +"+pct(25090.63,24130)+"%", "YTD":"Comp +"+pct(25090.63,23241.99)+"%" },
    ts:"Close Mon Dec 28 · futures 7:48 AM ET Tue Dec 29",
  },
  {
    label:"Dow Jones — Futures Down 0.1%", val:"50,481.92", change:"Mon -0.11% · futures -0.08%",
    dir:-1,
    detail:"The Dow closed Monday at 50,481.92, down 57.23 points (0.11%) (AP). Dow futures were down 43 points (0.08%) at 50,797 at 7:48 AM ET today (Yahoo Finance). Shown in red.",
    hist:{ "1D":"-0.11% Mon", "Futures":"-0.08%", "1M":pct(50481.92,50775)+"%", "YTD":"+"+pct(50481.92,48063.29)+"%" },
    ts:"Close Mon Dec 28 · futures 7:48 AM ET Tue Dec 29",
  },
  {
    label:"VIX — Near 16", val:"15.89", change:"pre-mkt +2.98% · Mon close 15.43",
    dir:-1,
    detail:"The VIX was at 15.89 at 7:48 AM ET, up 0.46 points (2.98%) from Monday's 15.43 close (Yahoo Finance). On Monday it jumped as high as 17.29 on the Cuba strike, then gave back most of the move (TheStreet Pro). It is in the Normal zone (15-20). The year-end scenarios use the official 15.43 close. Shown in red: rising volatility is a headwind.",
    hist:{ "Pre-mkt":"+2.98%", "Mon high":"17.29", "1M":pct(15.89,23.81)+"%", "YTD":pct(15.89,18.40)+"% vs Jan [est]" },
    ts:"7:48 AM ET Tue Dec 29",
  },
  {
    label:"10Y Yield — Jumps to 5.10%", val:"5.10%", change:"about +6 bp · 30Y ~5.50%",
    dir:-1,
    detail:"The 10-year Treasury yield rose about 6 bp to 5.096% early today and the 30-year about 6 bp to 5.50% (CNBC via WhistleBuzz). That is the highest 10-year yield since early December (FinScans). Monday's 2-year and 5-year note auctions drew soft demand, and investors are waiting for today's 7-year sale and Wednesday's FOMC minutes. The Treasury par curve put the 10-year at 5.04% on Monday. Shown in red: higher yields weigh on stock valuations.",
    hist:{ "vs Mon":"~+6 bp", "Low":"~4.84% (mid-Dec)", "1M":"+"+(cur.yr10-4.94).toFixed(2)+" pp", "Jan 2026":"5.10% [est]" },
    ts:"CNBC via WhistleBuzz, published 5:18 AM ET Tue Dec 29",
  },
  {
    label:"2Y Yield — 4.89%", val:"4.89%", change:"about +3 bp · 7Y sale 1 PM",
    dir:-1,
    detail:"The 2-year yield rose about 3 bp to 4.893% early today (CNBC via WhistleBuzz; Benzinga also shows 4.89%). The 2s10s spread is about 20 bp. Shown in red: it reflects bets on more Fed hikes.",
    hist:{ "vs Mon":"~+3 bp", "2s10s":"~20 bp", "1M":"+"+(cur.yr2-4.69).toFixed(2)+" pp", "vs Jan":"+"+(cur.yr2-4.80).toFixed(2)+" pp [est]" },
    ts:"CNBC via WhistleBuzz, published 5:18 AM ET Tue Dec 29",
  },
  {
    label:"Treasury Auctions — Soft Demand", val:"$44B 7Y", change:"today 1 PM · 2Y and 5Y both tailed",
    dir:-1,
    detail:"The Treasury sells $44 billion of 7-year notes at 1:00 PM ET; the prior 7-year sale drew 4.708% (Finviz). Monday's $69 billion of 2-year notes sold at 4.864%, the highest since May 2024 and 0.4 bp above the pre-sale level, with a bid-to-cover of 2.47. The $70 billion of 5-year notes sold at 4.888%, 0.8 bp above the pre-sale level, with a bid-to-cover of 2.26 (TheStreet Pro; Finviz for the yields). A yield above the pre-sale level is called a tail and signals weak demand. Shown in red.",
    hist:{ "2Y":"4.864%", "2Y cover":"2.47", "5Y":"4.888%", "5Y cover":"2.26" },
    ts:"TheStreet Pro, Finviz · results Mon Dec 28",
  },
  {
    label:"Cuba — Cuts Ties With Washington", val:"Ties cut", change:"no military response so far · Trump: not the end",
    dir:-1,
    detail:"Cuba cut diplomatic relations with the US on Monday and ordered American diplomats to leave, hours after US warplanes hit a military facility and a naval shipyard in the Port of Havana (AP; CBS News; Reuters). There has been no military retaliation so far (Reuters). President Trump said Phase 1 of the operation is not the end and that there could be more, while a US official said no further strikes were planned (NBC). President Diaz-Canel said Cuba would work to prevent escalation but its armed forces were ready to respond (NBC). Cuba reported one person injured (Reuters). Shown in red.",
    hist:{ "Strike":"~2 AM ET Mon", "Injured":"1, per Cuba", "Retaliation":"None so far", "Trump":"Could be more" },
    ts:"Reuters, AP, CBS News, NBC · Dec 28-29",
  },
  {
    label:"Iran War — Sailor Killed Near Hormuz", val:"4+ ships hit", change:"Dec 26-28 · talks stalled",
    dir:-1,
    detail:"At least four vessels were hit by projectiles in the Strait of Hormuz between Saturday and Monday, and an Indian seafarer was killed (Baird Maritime; Business Recorder). The operator of the LNG carrier Bu Samra also said the ship was damaged in the strait; its crew was safe (Invezz). UK maritime authorities estimated on Dec 25 that traffic was 80% below pre-conflict levels (Baird Maritime). Iran says meaningful talks require an end to the US naval blockade and sanctions relief (Invezz). Shown in red.",
    hist:{ "Ships hit":"4+ in 3 days", "Killed":"1 seafarer", "Traffic":"-80%", "Brent Feb":"~$90" },
    ts:"Baird Maritime, Business Recorder, Invezz · Tue Dec 29",
  },
  {
    label:"Chip Export Bill — Law on Jan 1", val:"Jan 1", change:"unsigned · China vows countermeasures",
    dir:-1,
    detail:"President Trump said Sunday he will let the Export Controls Modernization Act of 2026 become law without his signature (Reuters). It takes effect Friday, Jan 1 (AP; Benzinga). The bill tightens limits on advanced chips and chipmaking equipment for China and requires chip tracking. It passed the Senate by unanimous consent and the House 331-0. China's foreign ministry has vowed resolute countermeasures, and Reuters has reported Beijing is weighing rare earth export curbs, possibly a ban. Shown in red.",
    hist:{ "Senate":"Unanimous", "House":"331-0 Dec 21", "Effective":"Jan 1, 2027", "China":"Vows countermeasures" },
    ts:"Reuters, AP, Benzinga · Dec 28-29",
  },
  {
    label:"Micron — Down 0.8% Pre-Market", val:"~$740", change:"pre-mkt -0.84% · Mon -1.8%",
    dir:-1,
    detail:"Micron was down 0.84% at about $740 in premarket trading (Benzinga, 7:31 AM ET), after losing 1.8% on Monday. The Pentagon on Monday removed Chinese memory maker CXMT from its list of companies accused of supporting China's military, which could mean more competition for Micron (Benzinga, citing Reuters). The removal can be reversed on other grounds. Shown in red.",
    hist:{ "Pre-mkt":"-0.84%", "Mon":"-1.8%", "From high":"~-41%", "52-wk high":"$1,255" },
    ts:"Benzinga, 7:31 AM ET Tue Dec 29",
  },
  {
    label:"Chip Stocks — Mixed", val:"SOX +0.8% Mon", change:"pre-mkt: NVDA flat · INTC -1.1%",
    dir:0,
    detail:"The Philadelphia chip index rose 0.84% Monday, reversing an early drop: ASML gained 4.3%, Lam Research 3.8% and Broadcom 1.4%, while Nvidia ended flat at $141.85 (TheStreet Pro; The Company Chronicle). In premarket trading at 5:45 AM ET, Nvidia was flat, Intel was down 1.1%, and AMD and Broadcom were down 0.6% each (Reuters). Lawmakers plan to seek testimony from Nvidia executives over how its chips reached China (Reuters). Shown as neutral.",
    hist:{ "NVDA":"$141.85 (flat)", "INTC pre-mkt":"-1.1%", "AMD pre-mkt":"-0.6%", "AVGO pre-mkt":"-0.6%" },
    ts:"Close Mon Dec 28 · pre-market 5:45 AM ET Tue Dec 29",
  },
  {
    label:"IonQ — Joining S&P MidCap 400", val:"+4.8%", change:"pre-mkt · joins Jan 4",
    dir:1,
    detail:"IonQ rose 4.8% in premarket trading at 5:45 AM ET after S&P Dow Jones Indices said it will join the S&P MidCap 400 before trading opens on Monday, Jan 4 (Reuters; Benzinga). Shown in green.",
    hist:{ "Pre-mkt":"+4.8%", "Index":"S&P 400", "Effective":"Jan 4, 2027", "Driver":"Index inclusion" },
    ts:"Reuters, 5:45 AM ET Tue Dec 29 · Benzinga",
  },
  {
    label:"Rare Earths — Surged Monday", val:"CRML +19.4%", change:"USAR +13.1% · Mon close",
    dir:0,
    detail:"Critical Metals closed up 19.4% and USA Rare Earth up 13.1% on Monday as investors weighed the chance that China restricts rare earth exports in response to the chip law (The Company Chronicle; TheStreet Pro). Shown as neutral.",
    hist:{ "CRML":"+19.4%", "USAR":"+13.1%", "Session":"Mon Dec 28", "Driver":"China threat" },
    ts:"Close Mon Dec 28",
  },
  {
    label:"Breadth — Even Split Monday", val:"245 up / 252 down", change:"Mon · 4 of 11 sectors rose",
    dir:0,
    detail:"245 S&P 500 stocks rose Monday and 252 fell, ending a run of broad gains. Four of 11 sectors rose, led by energy (+0.5%); communication services fell the most (-1%) as Alphabet and Meta lost about 1% each. Tesla fell about 2% (TheStreet Pro). The equal-weight S&P 500 slipped less than 0.1% (The Company Chronicle). Shown as neutral.",
    hist:{ "Up / down":"245 / 252", "Sectors":"4 of 11 up", "Best":"Energy +0.5%", "Worst":"Comm. svcs -1%" },
    ts:"Close Mon Dec 28",
  },
  {
    label:"Trade Deficit — Record $162.7B", val:"-$162.7B", change:"exp. about -$146B · prior -$149.7B",
    dir:-1,
    detail:"The advance goods trade deficit widened to a record $162.7 billion in November from $149.7 billion, far more than the roughly $146 billion expected. Imports rose 1.8% to a record $373.6 billion and exports fell 3.0% (TheStreet Pro; Finviz). Wholesale inventories rose 0.2% against 0.5% expected, and retail inventories fell 0.1%. Shown in red: a wider deficit subtracts from Q4 GDP.",
    hist:{ "Actual":"-$162.7B", "Exp.":"-$145.6B to -$146.0B", "Imports":"+1.8%", "Exports":"-3.0%" },
    ts:"Census, released Mon Dec 28, 8:30 AM ET · via TheStreet Pro, Finviz",
  },
  {
    label:"Dallas Fed Manufacturing — Mixed", val:"-1.9", change:"prior 6.8 · production up to 20.2",
    dir:0,
    detail:"The Dallas Fed's general business activity index for manufacturers fell to -1.9 in December from 6.8, an eight-month low, when a positive reading was expected (Finviz; Kalkine). Its production index went the other way, jumping to 20.2 from 4.4 (StockAnalysis). The Dallas Fed services index is due today at 10:30 AM ET; the prior reading was -2.1 (Finviz). Shown as neutral.",
    hist:{ "Activity":"-1.9 (Nov 6.8)", "Production":"20.2 (Nov 4.4)", "Services prior":"-2.1", "Services due":"Today 10:30 AM" },
    ts:"Dallas Fed, released Mon Dec 28, 10:30 AM ET · via Finviz, StockAnalysis, Kalkine",
  },
  {
    label:"Housing — Home Prices Due Today", val:"9:00 AM ET", change:"exp. 2.4% y/y · mortgage 7.21%",
    dir:0,
    detail:"The Case-Shiller 20-city home price index for October is due at 9:00 AM ET, with 2.4% year-over-year expected against 2.6% prior (Finviz). The FHFA house price index comes out at the same time; forecasts range from -0.1% (Finviz) to +0.1% (Yahoo Finance) on the month, against 0.0% prior. The figures were not available when this edition was prepared. Freddie Mac's 30-year mortgage rate was 7.21% in the week of Dec 24, and the next reading is Thursday. Shown as neutral.",
    hist:{ "CS exp.":"2.4% y/y", "CS prior":"2.6% y/y", "30Y mortgage":"7.21%", "New home sales":"562K (Nov)" },
    ts:"Finviz, Yahoo Finance Tue Dec 29 · Freddie Mac Thu Dec 24",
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
    label:"Consumer Confidence — 92.2", val:"92.2", change:"-10.2 pts (Dec 22)",
    dir:-1,
    detail:"The Conference Board's consumer confidence index fell 10.2 points to 92.2 in December from a revised 102.4 (Conference Board release, Tue Dec 22). The Expectations Index fell to 73.8, below the 80 level the board ties to recession risk. Some calendars list this report for today, but it already came out on Dec 22. Shown in red.",
    hist:{ "Dec":"92.2", "Nov rev.":"102.4", "Expectations":"73.8", "Present":"119.9" },
    ts:"Conference Board, Tue Dec 22, 10:00 AM ET",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~83% · minutes Wed",
    dir:-1,
    detail:"The Fed raised rates 25 bp to 4.00-4.25% on Dec 9, its second hike of 2026, and signaled more in 2027. Traders put the chance of a January hike at about 83% this morning (CME FedWatch via CNBC, Benzinga and FXStreet; Yahoo Finance shows 82%). Minutes of the Dec 8-9 meeting are due Wednesday, Dec 30, at 2:00 PM ET. The next FOMC meeting is Jan 26-27. Shown in red.",
    hist:{ "Jan hike":"~83%", "Mon":"~85%", "Minutes":"Dec 30, 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"CME FedWatch via CNBC, Benzinga, FXStreet · Tue Dec 29",
  },
  {
    label:"Fed Speakers — None Scheduled This Week", val:"None", change:"minutes Wed 2 PM only",
    dir:0,
    detail:"The Finviz economic calendar lists no Fed speakers today or for the rest of the week, and PreMarket Daily's Dec 29 briefing also found none scheduled. The only Fed policy event is the FOMC minutes on Wednesday at 2:00 PM ET. Shown as neutral.",
    hist:{ "Finviz":"None listed", "PreMarket Daily":"None found", "Minutes":"Wed 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"Finviz, PreMarket Daily · Tue Dec 29",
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
    label:"Crude Oil (WTI) — $79.98", val:"$79.98", change:"+0.11% · Brent ~$90",
    dir:0,
    detail:"February WTI was $79.98 at 7:48 AM ET, up 0.11% from Monday's $79.89 settlement (Yahoo Finance; The Circuitry for the settlement). It had traded above $81 overnight on the Hormuz attacks. February Brent was about $90, down about 0.1% from Monday's $90.15 settlement (Upstox, 7:30 AM ET; Reuters for the settlement); that contract stops trading Wednesday, and March Brent is near $88. Natural gas fell about 14% Monday to $2.96 (TheStreet Pro). Shown as neutral.",
    hist:{ "vs Mon":"+0.11%", "Mon settle":"$79.89", "1M":pct(79.98,83.08)+"%", "vs Jan":pct(79.98,85.20)+"% [est]" },
    ts:"WTI 7:48 AM ET · Brent 7:30 AM ET Tue Dec 29",
  },
  {
    label:"Gold — Back Below $3,600", val:"$3,595.00", change:"spot -0.24% · overnight high ~$3,624",
    dir:0,
    detail:"Spot gold was $3,595.00 an ounce at 6:00 AM ET, down 0.24% (Yahoo Finance). It had risen as high as $3,624 overnight, then gave up the gain as Treasury yields climbed (FinScans). February futures were $3,601.80 at 7:48 AM ET, little changed (Yahoo Finance). Shown as neutral.",
    hist:{ "vs Mon":"-0.24%", "Overnight high":"~$3,624", "1M":pct(3595,3669)+"%", "vs Jan":pct(3595,3720)+"% [est]" },
    ts:"6:00 AM ET Tue Dec 29",
  },
  {
    label:"Dollar — Near 106.4", val:"DXY ~106.4", change:"little changed · near 21-month high",
    dir:0,
    detail:"The dollar index held near 106.4 (Benzinga; FXStreet), just below its 21-month high of 106.65 set on Dec 16. The euro was $1.0668 and the dollar 162.71 yen in Asian trading (AP). Shown as neutral.",
    hist:{ "vs Mon":"~flat", "High":"106.65 (Dec 16)", "EUR":"$1.0668", "USD/JPY":"162.71" },
    ts:"Benzinga, FXStreet, AP · morning of Tue Dec 29",
  },
  {
    label:"Bitcoin — Near $48,300", val:"$48,311", change:"+0.07%",
    dir:0,
    detail:"Bitcoin was $48,310.89 at 7:48 AM ET, up 0.07% (Yahoo Finance), steady after Monday's drop on the Cuba strike. Coinbase fell 3.6% and Strategy 3.5% on Monday (The Company Chronicle). Shown as neutral.",
    hist:{ "24h":"+0.07%", "COIN Mon":"-3.6%", "MSTR Mon":"-3.5%", "HOOD Mon":"-3.7%" },
    ts:"7:48 AM ET Tue Dec 29",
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
      title:"① BONDS — 10-Year Yield Jumps to 5.10% After Soft Auctions; $44B More Today",
      body:"The 10-year Treasury yield rose about 6 bp to 5.10% early today, its highest since early December, and the 2-year about 3 bp to 4.89% (CNBC via WhistleBuzz; FinScans). Monday's sales of $69 billion of 2-year notes and $70 billion of 5-year notes both cleared at yields above the pre-sale level, a sign of soft demand (TheStreet Pro). The Treasury sells $44 billion of 7-year notes at 1:00 PM ET. At 7:48 AM ET S&P 500 futures were down 0.10%, Nasdaq-100 futures 0.27% and Dow futures 0.08% (Yahoo Finance).",
    },
    {
      color:C.orange,
      title:"② CUBA — Havana Cuts Ties With Washington; No Military Response So Far",
      body:"Cuba cut diplomatic relations with the US on Monday and ordered American diplomats out after the strike on the Port of Havana (AP; CBS News). It has not retaliated militarily (Reuters). President Trump said Phase 1 is not the end and there could be more, while a US official said no further strikes were planned (NBC). Markets have mostly looked past it: the S&P 500 lost 0.16% on Monday and the VIX fell back from 17.29 to close at 15.43 (AP; TheStreet Pro; Yahoo Finance).",
    },
    {
      color:C.yellow,
      title:"③ CHIPS — Export Bill Becomes Law Friday; Memory Stocks Hit by CXMT News",
      body:"The chip export bill takes effect Friday, Jan 1, without Trump's signature, and China has vowed countermeasures (Reuters; AP). Micron was down 0.84% in premarket trading, extending Monday's 1.8% loss, after the Pentagon on Monday took Chinese memory maker CXMT off its list of firms accused of aiding China's military (Benzinga). Intel was down 1.1%, AMD and Broadcom 0.6% each, and Nvidia flat (Reuters, 5:45 AM ET). The Philadelphia chip index rose 0.84% on Monday (The Company Chronicle). In Asia, the Kospi gained 1.2% and the Nikkei 0.7% in early trading (AP).",
    },
    {
      color:C.accent,
      title:"④ FED — Minutes Tomorrow; January Hike ~83%",
      body:"Traders put the chance of a January rate hike at about 83% (CME FedWatch via CNBC, Benzinga and FXStreet). Minutes of the Dec 8-9 meeting, when the Fed raised rates to 4.00-4.25%, come Wednesday at 2:00 PM ET. No Fed speakers are scheduled today (Finviz; PreMarket Daily). Monday's data were mixed to weak: the goods trade deficit hit a record $162.7 billion against about $146 billion expected, and the Dallas Fed manufacturing index fell to -1.9 from 6.8, although its production gauge jumped to 20.2 (TheStreet Pro; Finviz; StockAnalysis).",
    },
    {
      color:C.cyan,
      title:"⑤ COMMODITIES & FX — Hormuz Attacks Continue; Oil and Gold Give Up Overnight Gains",
      body:"At least four vessels were hit in the Strait of Hormuz from Saturday to Monday, and an Indian seafarer was killed (Baird Maritime; Business Recorder). WTI traded above $81 overnight, then slipped back to $79.98, up 0.11% (Invezz; Yahoo Finance). February Brent was about $90 (Upstox). Spot gold was $3,595, down 0.24%, after an overnight high near $3,624 (Yahoo Finance; FinScans). The dollar index held near 106.4 (Benzinga; FXStreet). Bitcoin was about $48,300, little changed (Yahoo Finance).",
    },
    {
      color:C.green,
      title:"⑥ BACKDROP — Three Sessions Left; S&P Up 8.4% in 2026",
      body:"The S&P 500 closed Monday at 7,418.97, up 8.4% for the year (AP). The Santa Claus rally window runs through Jan 5, and the index is up about 0.5% in it so far (The Company Chronicle; Reuters). The window ended lower in each of the last three years (Reuters, citing LSEG). Thin holiday volume can make price swings larger (Reuters). Today's data: Case-Shiller and FHFA home prices at 9:00 AM ET and the Dallas Fed services index at 10:30 AM ET. No major earnings are due.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Tue Dec 29, 2026 (pre-market)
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
    { date:"Mon Dec 28", label:"✅ S&P -0.16% · Dow -0.11% · Nasdaq -0.38%", state:"done",
      items:["S&P 7,418.97 · Dow 50,481.92 · Nasdaq 25,090.63 · VIX 15.43","Goods trade deficit: record $162.7B (exp. about $146B)","Dallas Fed manufacturing: -1.9 (prior 6.8)","2Y auction 4.864%, 5Y auction 4.888%; both soft","Cuba cut diplomatic ties after the US strike","WTI $79.89 · Brent $90.15"] },
    { date:"Tue Dec 29", label:"📌 TODAY · Home prices · 7Y auction", state:"current",
      items:["9:00 AM: Case-Shiller Oct (exp. 2.4% y/y, prior 2.6%)","9:00 AM: FHFA house prices Oct (exp. -0.1% to +0.1% m/m, prior 0.0%)","10:30 AM: Dallas Fed services, Dec (prior -2.1)","1:00 PM: $44B 7-year note auction (prior 4.708%)","4:30 PM: API crude inventories"] },
    { date:"Wed Dec 30", label:"🔜 FOMC Minutes", state:"pending",
      items:["9:45 AM: Chicago PMI, Dec (exp. 56.1-56.6, prior 57.4)","10:30 AM: EIA crude inventories (prior +0.8M barrels)","2:00 PM: FOMC minutes (Dec 8-9 meeting)","8:30 PM: China official PMIs, Dec (manufacturing exp. 49.3, prior 49.4)"] },
    { date:"Thu Dec 31", label:"🔜 Last Trading Day of 2026", state:"pending",
      items:["8:30 AM: jobless claims (exp. 185K, prior 181K)","12:00 PM: Freddie Mac mortgage rates","2:00 PM: bond market closes early; stocks keep normal hours","4:30 PM: Fed balance sheet"] },
    { date:"Fri Jan 1", label:"🔜 Markets Closed", state:"pending",
      items:["New Year's Day","Chip export bill takes effect without signature"] },
    { date:"Jan 4-8", label:"🔜 First Week of 2027", state:"pending",
      items:["Mon: IonQ joins S&P MidCap 400","Tue: Santa Claus rally window ends","Wed AMC: Constellation Brands earnings","Fri 8:30 AM: December jobs report"] },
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
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Data times, consensus and auction times per the Finviz economic calendar, with the home price forecasts also from Yahoo Finance, and the Chicago PMI and China PMI forecasts also from NDFXBonus. 7-year auction size per CNBC via WhistleBuzz. Finviz lists no Fed speakers this week. Early bond close per Plus500. Consumer confidence, shown for today on some calendars, was released Dec 22.</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; down 1.8% Mon Dec 28; lower today on the CXMT news.", verdict:"BEAT", stock:"-0.84% pre-mkt" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri Dec 18" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"+6.51% Fri Dec 18" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Dec 22" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Dec 22" },
  ];
  const tonight = ["Today: no major reports","Tonight: no major reports","This week: no large companies","Jan 6 AMC: Constellation Brands","Jan 14: JPMorgan, Citi, Wells Fargo, TSMC","Jan 15: Bank of America"];
  const preopen = ["S&P futures 7,473.00 (-0.10%)","Nasdaq-100 futures 28,108.00 (-0.27%)","Dow futures 50,797 (-0.08%)","VIX 15.89 (+2.98%)","10Y ~5.10% · 2Y ~4.89%","WTI $79.98 · gold $3,595 spot"];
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
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Pre-Market, 7:48 AM ET (top) · Coming Up (bottom)</div>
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
          No notable earnings are due today (Yahoo Finance), and HeyGoTrade lists no large company reporting this week. January bank dates are per HeyGoTrade; the Constellation Brands and TSMC dates are per company notices and Investing Muse. Yields are early-morning readings and gold is a 6:00 AM ET reading. Micron's pre-market move is per Benzinga; Paychex and KB Home figures are from their Dec 22 releases and 8-Ks; Nike and Carnival figures are from their releases and closing moves.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Where the VIX closed Thursday, Dec 24 (14.82), after falling 59% from its Nov 20 close of 35.89, the biggest five-week drop in Cboe data back to 1990 (24/7 Wall St.)." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"CURRENT ZONE (15.89 at 7:48 AM ET, up 2.98% from Monday's 15.43 close). Also where it closed Dec 18-23 (15.68-17.39)." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX closed Dec 11-17 (20.4-25.4) and most of Nov 23-30. A Chinese rare earth ban, more strikes on Cuba, hawkish Dec 30 minutes or a Gulf escalation could put it back here." },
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
            🗓️ TUESDAY PRE-MARKET — 10-Year Yield Hits 5.10% · Cuba Cuts Ties · Futures Slightly Lower
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.cyan }}>Futures (7:48 AM ET):</strong> S&P -0.10%, Nasdaq-100 -0.27%, Dow -0.08%; VIX 15.89 from 15.43.
            <strong style={{ color:C.red }}> Bonds:</strong> 10Y up about 6 bp to 5.10% after soft 2Y and 5Y auctions; $44B of 7Y notes at 1 PM.
            <strong style={{ color:C.orange }}> Cuba:</strong> Havana cut diplomatic ties; no military response so far; Trump says there could be more.
            <strong style={{ color:C.accent }}> Fed:</strong> January hike ~83%; minutes Wed 2 PM; no speakers.
            <strong style={{ color:C.yellow }}> Oil:</strong> WTI $79.98, Brent ~$90; more ships hit near Hormuz.
            <strong style={{ color:C.panic }}> Today:</strong> home prices 9 AM, Dallas Fed services 10:30 AM; three sessions left in 2026.
            Gold $3,595 spot, DXY ~106.4, Bitcoin ~$48,300.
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
          {CARDS.filter(c => ["S&P 500 — Futures Down 0.1%","Nasdaq — Futures Down 0.3%","Dow Jones — Futures Down 0.1%","VIX — Near 16","Cuba — Cuts Ties With Washington","Chip Export Bill — Law on Jan 1","Micron — Down 0.8% Pre-Market","Chip Stocks — Mixed","IonQ — Joining S&P MidCap 400","Rare Earths — Surged Monday","Breadth — Even Split Monday","Bitcoin — Near $48,300"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Updated Tue Dec 29)</div>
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
            Method: Base = latest close ({fmt2(SP_CURRENT)}, Mon Dec 28); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 15.43, 3 trading days left → ±1.7%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — Jumps to 5.10%","2Y Yield — 4.89%","Treasury Auctions — Soft Demand","Fed Funds Rate — 4.00-4.25%","Fed Speakers — None Scheduled This Week","PCE — Core 3.4%, 3-Year High","Dollar — Near 106.4","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Mon Dec 28)</div>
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
            Treasury par yields for Monday, Dec 28 (via centralbank.watch). Yields have risen since: early today the 10-year traded near 5.10% and the 2-year near 4.89%.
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
          {CARDS.filter(c => ["Trade Deficit — Record $162.7B","Dallas Fed Manufacturing — Mixed","Housing — Home Prices Due Today","PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Jobless Claims — 181K","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss","Gold — Back Below $3,600","Crude Oil (WTI) — $79.98","Iran War — Sailor Killed Near Hormuz"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — pre-market reading at 7:48 AM ET Tuesday, Dec 29. The last official close was 15.43 on Monday, Dec 28. Normal zone.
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
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 20.38 Thu Dec 17; 17.39 Fri Dec 18; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23; 14.82 Thu Dec 24; 15.43 Mon Dec 28 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> 15.89 pre-market, up 2.98% as yields climb. Monday's high was 17.29.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> three sessions to year-end, with a $44B 7-year auction today at 1 PM and FOMC minutes Wed 2 PM.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> more strikes on Cuba or Cuban retaliation, a Chinese rare earth ban, hawkish minutes, or a wider Gulf escalation → back toward 20.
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
              ⚖️ Futures: S&P -0.10% · Nasdaq-100 -0.27% · Dow -0.08% · VIX 15.89 · 10Y ~5.10% · WTI $79.98 · Gold $3,595
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              Open 9:30 AM ET · home prices 9 AM · Dallas Fed services 10:30 AM · 7Y auction 1 PM · FOMC minutes Wed 2 PM
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Tue Dec 29, 2026 · Pre-market — as of 7:48 AM ET (last close Mon Dec 28)
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P 500 fut", v:"7,473.00", c:"-0.10%", neg:true },
            { l:"Nasdaq-100 fut", v:"28,108.00",c:"-0.27%", neg:true },
            { l:"Dow fut",     v:"50,797",c:"-0.08%", neg:true },
            { l:"Russell 2000 fut", v:"2,704.10",c:"-0.29%", neg:true },
            { l:"S&P 500 (Mon)", v:"7,418.97", c:"-0.16%", neg:true },
            { l:"VIX (pre-mkt)",  v:"15.89",    c:"+2.98%",      neg:true },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~83%",  neg:true  },
            { l:"2Y",         v:"~4.89%",   c:"~+3 bp",           neg:true },
            { l:"10Y",        v:"~5.10%",   c:"~+6 bp",           neg:true  },
            { l:"30Y mortgage", v:"7.21%",  c:"+6 bp (Freddie Mac)", neg:true },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"~106.4",   c:"~flat",            neg:null },
            { l:"Gold (spot)", v:"$3,595.00", c:"-0.24%",         neg:null },
            { l:"WTI Oil (Feb)", v:"$79.98", c:"+0.11%",          neg:null },
            { l:"Brent (Feb)", v:"~$90",    c:"~-0.1%",           neg:null },
            { l:"Bitcoin",    v:"$48,311",  c:"+0.07%",           neg:null  },
            { l:"NVDA (pre-mkt)", v:"~$141.85",  c:"flat",        neg:null },
            { l:"MU (pre-mkt)",  v:"~$740",   c:"-0.84%",         neg:true },
            { l:"INTC (pre-mkt)", v:"-1.1%",   c:"chip stocks mixed", neg:true },
            { l:"IONQ (pre-mkt)",  v:"+4.8%",   c:"joins S&P 400", neg:false },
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
          Sources (Dec 28-29, 2026): Yahoo Finance (futures, VIX, WTI, Bitcoin at 7:48 AM ET; gold at 6:00 AM ET), AP (Monday closes, Asia, currencies), Reuters (futures, premarket movers, Cuba, Santa Claus rally, Brent settlement) · CNBC via WhistleBuzz, Benzinga, FinScans (yields, Fed odds, gold) · TheStreet Pro, The Company Chronicle (Monday session, breadth, auctions, data) · Finviz, PreMarket Daily, NDFXBonus, HeyGoTrade, Plus500 (calendar, Fed speakers, earnings) · centralbank.watch, US Close Ledger (yield curve) · CBS News, NBC (Cuba) · Baird Maritime, Business Recorder, Invezz, Upstox, The Circuitry (Gulf shipping, oil) · FXStreet (dollar, Fed odds) · StockAnalysis, Kalkine (Dallas Fed) · Freddie Mac PMMS (mortgage rates) · BEA, BLS, Census, Conference Board, Labor Department (earlier releases, dates on cards).
          Monday Dec 28 close: S&P 7,418.97 / Nasdaq 25,090.63 / Nasdaq-100 27,924.64 / Dow 50,481.92 / Russell 2000 2,692.19 / VIX 15.43 / WTI February $79.89 / Brent $90.15.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Tue Dec 29 ◀" HISTORY row is a pre-market snapshot: sp, nq (Nasdaq Composite) and dj are Monday's closes moved by the 7:48 AM ET futures change [est]; VIX and WTI are 7:48 AM ET readings, yields are early-morning readings and gold is 6:00 AM ET spot. Earlier weekday "◀" rows were also pre-market snapshots and may differ from official closes; "Sat"/"Sun" rows hold the last trading day's closes. No rows were added for Dec 25-26. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). On cards, 1M compares with the "Sat Nov 28" row (Fri Nov 27 closes) and "vs Jan" figures use the "Jan 2026" row. YTD figures for the S&P, Dow and Nasdaq compare with the Dec 31, 2025 close.
          Colors show market impact for equities: green = supportive, red = headwind, yellow = neutral or mixed. Index cards are colored by the futures direction for today's open.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
