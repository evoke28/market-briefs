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

// HISTORY (Jan 2020 → Thu Dec 31 2026 · "Thu Dec 31 ◀" = pre-market snapshot: index values are Wednesday Dec 30 closes moved by the futures change at about 7:41 AM ET [est]; VIX is a reading from the same time; yields are 5:37-5:41 AM ET readings; WTI is a 5:15 AM ET reading from Reuters; gold is spot at 6:00 AM ET)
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

// Treasury par yield curve for Wed Dec 30, 2026 (all maturities via centralbank.watch).
const YIELD_CURVE = [
  { tenor:"3M", rate:4.46 },
  { tenor:"6M", rate:4.62 },
  { tenor:"1Y", rate:4.74 },
  { tenor:"2Y", rate:4.83 },
  { tenor:"3Y", rate:4.84 },
  { tenor:"5Y", rate:4.87 },
  { tenor:"7Y", rate:4.95 },
  { tenor:"10Y",rate:5.06 },
  { tenor:"20Y",rate:5.50 },
  { tenor:"30Y",rate:5.47 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: Base = latest close rounded to 25; Bull/Bear = close × (1 ± VIX/100 × √(days/252)), rounded to 25.
// Inputs: close 7,331.44 (Wed Dec 30), VIX 16.82 (Wed Dec 30 close), 1 NYSE session left (Dec 31) → move 1.06%. No Base tilt.
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7400, desc:"The White House plays down the report of new Iran strikes, oil gives back its morning jump and the 10-year drops back toward 5.06%. Stocks reverse the futures losses and recover most of this week's decline in thin trading, and the S&P ends the year near 7,400, still about 5% below its Oct 6 record of 7,818.93." },
  { label:"Base",  color:"#f59e0b", y2026:7325, desc:"The last session ends close to Wednesday's 7,331.44. That means early losses fade: jobless claims stay low, oil holds near $80 without a new strike, and copper miners and security software offset weakness elsewhere." },
  { label:"Bear",  color:"#ef4444", y2026:7250, desc:"Trump orders new strikes on Iran or the Houthis hit Saudi oil sites again. Oil climbs further, the 10-year moves above 5.15%, chip stocks slide before the export law starts on Friday, and a fourth straight loss leaves the S&P near 7,250, still up for 2026." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7331.44;   // Wed Dec 30, 2026 close (latest close)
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
    label:"S&P 500 — Futures Down 0.5%", val:"7,331.44", change:"Wed -0.84% · futures -0.5%",
    dir:-1,
    detail:"The S&P 500 closed Wednesday, Dec 30, at 7,331.44, down 61.96 points (0.84%), its third straight loss (AP). S&P 500 futures were down 0.5% before the open (Yahoo Finance, about 7:41 AM ET). The index is up 7.1% for the year with one session left, and about 6% below its Oct 6 record of 7,818.93. It is down 0.18% in December (Stock Titan) and on pace for a fourth straight monthly loss (AP). Shown in red.",
    hist:{ "1D":"-0.84% Wed", "Futures":"-0.5%", "December":"-0.18%", "YTD":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Wed Dec 30 · futures about 7:41 AM ET Thu Dec 31",
  },
  {
    label:"Nasdaq — Futures Down 0.6%", val:"24,729.82", change:"Wed -0.83% · NQ futures -0.6%",
    dir:-1,
    detail:"The Nasdaq Composite closed Wednesday at 24,729.82, down 206.51 points (0.83%) (AP). Nasdaq-100 futures were down 0.6% before the open (Yahoo Finance, about 7:41 AM ET). Shown in red.",
    hist:{ "1D":"-0.83% Wed", "NDX futures":"-0.6%", "1M":"Comp +"+pct(24729.82,24130)+"%", "YTD":"Comp +"+pct(24729.82,23241.99)+"%" },
    ts:"Close Wed Dec 30 · futures about 7:41 AM ET Thu Dec 31",
  },
  {
    label:"Dow Jones — Below 50,000", val:"49,962.51", change:"Wed -0.98% · futures -0.5%",
    dir:-1,
    detail:"The Dow closed Wednesday at 49,962.51, down 493.43 points (0.98%) (AP). Dow futures were down 0.5% before the open (Yahoo Finance, about 7:41 AM ET). Shown in red.",
    hist:{ "1D":"-0.98% Wed", "Futures":"-0.5%", "1M":pct(49962.51,50775)+"%", "YTD":"+"+pct(49962.51,48063.29)+"%" },
    ts:"Close Wed Dec 30 · futures about 7:41 AM ET Thu Dec 31",
  },
  {
    label:"VIX — Up to About 18", val:"17.97", change:"pre-mkt +6.84% · Wed close 16.82",
    dir:-1,
    detail:"The VIX was at 17.97 before the open, up 1.15 points (6.84%) from Wednesday's 16.82 close (Yahoo Finance). It rose 8.17% on Wednesday, from 15.55 (ad-hoc-news). It is in the Normal zone (15-20). The year-end scenarios use the official 16.82 close. Shown in red.",
    hist:{ "Pre-mkt":"+6.84%", "Wed":"+8.17%", "1M":pct(17.97,23.81)+"%", "Zone":"Normal (15-20)" },
    ts:"About 7:41 AM ET Thu Dec 31",
  },
  {
    label:"Breadth — 86% of Stocks Fell", val:"0 of 11 sectors up", change:"Wed · 86% of S&P stocks lower",
    dir:-1,
    detail:"About 86% of S&P 500 stocks closed lower on Wednesday (AP). All 11 sector funds fell, from health care (-0.56%) to materials (-1.70%) (Stock Titan). The Russell 2000 lost 1.5% to 2,645.17. Shown in red.",
    hist:{ "S&P stocks down":"~86%", "Weakest":"Materials -1.70%", "Mildest":"Health care -0.56%", "Russell 2000":"-1.5%" },
    ts:"AP, Stock Titan · close Wed Dec 30",
  },
  {
    label:"Last Day of the Year — Weak Record", val:"5 for 5 down", change:"final session fell in 2021-2025",
    dir:-1,
    detail:"The S&P 500 has fallen on the last trading day of the year five years in a row: 2021 (-0.26%), 2022 (-0.25%), 2023 (-0.28%), 2024 (-0.43%) and 2025 (-0.74%), according to Ryan Detrick of Carson Group (via Benzinga). A small sample, not a forecast. The Santa Claus rally window runs through Jan 5. Shown in red.",
    hist:{ "2025":"-0.74%", "2024":"-0.43%", "2023":"-0.28%", "2022":"-0.25%" },
    ts:"Carson Group via Benzinga · Thu Dec 31",
  },
  {
    label:"10Y Yield — Jumps to 5.15%", val:"5.15%", change:"about +9 bp · 30Y ~5.55%",
    dir:-1,
    detail:"The 10-year Treasury yield rose to about 5.15% early today from 5.06% as oil jumped on the Iran report (StockAnalysis, 5:41 AM ET; FXStreet had 5.146%). The 30-year rose to about 5.55% from 5.47%. The 10-year is on track for its first year-end above 5.1% since 2000 (StockAnalysis). The bond market closes early today, at 2:00 PM ET. Shown in red: higher yields weigh on stock valuations.",
    hist:{ "vs Wed":"~+9 bp", "Wed par yield":"5.06%", "1M":"+"+(cur.yr10-4.94).toFixed(2)+" pp", "30Y":"~5.55%" },
    ts:"StockAnalysis · 5:41 AM ET Thu Dec 31",
  },
  {
    label:"2Y Yield — Up to 4.91%", val:"4.91%", change:"about +7 bp · 2s10s ~24 bp",
    dir:-1,
    detail:"The 2-year yield rose to about 4.91% early today from 4.84% (StockAnalysis, 5:37 AM ET). The gap between the 10-year and the 2-year is about 24 bp. The 2-year follows Fed expectations closely. Shown in red.",
    hist:{ "vs Wed":"~+7 bp", "2s10s":"~24 bp", "1M":"+"+(cur.yr2-4.69).toFixed(2)+" pp", "Wed par yield":"4.83%" },
    ts:"StockAnalysis · 5:37 AM ET Thu Dec 31",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~85%",
    dir:-1,
    detail:"Traders put the chance of another 25 bp hike at the Jan 26-27 FOMC meeting at about 85% (CME FedWatch via Benzinga and FXStreet), up from 63% a month ago (AP). The Fed raised rates to 4.00-4.25% on Dec 9, its second hike of 2026. Shown in red.",
    hist:{ "Jan hike":"~85%", "Month ago":"63%", "2026 hikes":"2 (Sep, Dec)", "Next FOMC":"Jan 26-27" },
    ts:"CME FedWatch via Benzinga, FXStreet, AP · Dec 30-31",
  },
  {
    label:"FOMC Minutes — More Hikes Likely", val:"Hawkish", change:"almost all see further hikes",
    dir:-1,
    detail:"Minutes of the Dec 8-9 meeting, out Wednesday at 2:00 PM ET, said almost all participants judged that further rate increases would likely be appropriate if the economy develops as they expect. A couple saw merit in a half-point move in December (Quartz). Many worried that high inflation may be becoming entrenched (Stock Titan). Shown in red.",
    hist:{ "Meeting":"Dec 8-9", "More hikes":"Almost all", "Half-point":"A couple saw merit", "Published":"Wed Dec 30" },
    ts:"Quartz, Stock Titan · Wed Dec 30",
  },
  {
    label:"Fed Speakers — None Scheduled", val:"None", change:"next: Barkin, Wed Jan 6",
    dir:0,
    detail:"The Finviz economic calendar and the Federal Reserve Board's own December calendar list no speeches for today. The next confirmed event is Richmond Fed President Tom Barkin, who speaks at the Raleigh Chamber on Wednesday, Jan 6, at 8:30 AM ET (Richmond Fed). Shown as neutral.",
    hist:{ "Finviz":"None listed", "Fed Board":"None listed", "Next":"Barkin, Jan 6", "Next FOMC":"Jan 26-27" },
    ts:"Finviz, Federal Reserve Board, Richmond Fed · Dec 30-31",
  },
  {
    label:"Iran — Trump Weighs New Strikes", val:"No decision", change:"NYT, Axios reports",
    dir:-1,
    detail:"President Trump is considering new strikes on Iran and met his national security team at Mar-a-Lago on Wednesday, The New York Times and Axios reported; no final decision has been made (via Gulf News, Euronews and Oilprice.com). Iran says it is ready for a return to war (Al-Monitor). New strikes would break a tenuous ceasefire (Yahoo Finance). Shown in red.",
    hist:{ "Meeting":"Wed, Mar-a-Lago", "Decision":"None yet", "Ceasefire":"Tenuous", "Oil":"~+6%" },
    ts:"NYT and Axios via Gulf News, Euronews, Oilprice.com · Thu Dec 31",
  },
  {
    label:"Saudi Arabia — Missile Shot Down", val:"Riyadh", change:"Houthi missile intercepted",
    dir:-1,
    detail:"The Saudi-led coalition said it intercepted a Houthi ballistic missile fired toward the Riyadh region early today, after an explosion was heard in the city (Gulf News). The Houthis also said they attacked four sites in Saudi Arabia on Wednesday, and a tanker was hit at an Aramco refinery on the Red Sea coast (Euronews). Shown in red.",
    hist:{ "Riyadh":"Missile intercepted", "Claimed":"4 sites Wed", "Tanker":"Hit at Aramco refinery", "Alert":"Lifted" },
    ts:"Gulf News, Euronews · Thu Dec 31",
  },
  {
    label:"Crude Oil (WTI) — $80.95", val:"$80.95", change:"+6.0% · Brent $89.42",
    dir:-1,
    detail:"WTI was up $4.59 (6.0%) at $80.95 and March Brent up $5.10 (6.05%) at $89.42 at 5:15 AM ET, after the report on possible Iran strikes and the Houthi attacks on Saudi Arabia (Reuters via Business Recorder). On Wednesday WTI settled at $76.36, down 3.3%. February Brent expired at $87.03, down 2.6%, while March Brent, now the front contract, settled at $84.32 (House of Saud). Brent is up about 45% and WTI close to 40% this year, their biggest gains since 2021 (Reuters). Shown in red: higher oil adds to inflation pressure.",
    hist:{ "vs Wed":"+6.0%", "Wed settle":"$76.36", "1M":pct(80.95,83.08)+"%", "YTD":"close to +40%" },
    ts:"Reuters via Business Recorder · 5:15 AM ET Thu Dec 31",
  },
  {
    label:"US Crude Stocks — Up 5.0M Barrels", val:"+4.96M", change:"Finviz forecast -0.5M",
    dir:1,
    detail:"US commercial crude stocks rose 4.96 million barrels in the week ended Dec 25 to 428.3 million, against a small fall expected (EIA via Finviz and Stock Titan). The Strategic Petroleum Reserve fell 3.7 million barrels (Stock Titan). Shown in green: larger supply tends to hold oil prices down.",
    hist:{ "Actual":"+4.96M", "Expected":"-0.5M", "Total":"428.3M", "SPR":"-3.7M" },
    ts:"EIA via Finviz, Stock Titan · Wed Dec 30, 10:30 AM ET",
  },
  {
    label:"Copper Tariff — 15% From Jan 1", val:"15%", change:"rises to 30% in 2028",
    dir:0,
    detail:"President Trump signed a proclamation on Wednesday that puts a 15% tariff on refined copper imports from Jan 1, 2027, rising to 30% from Jan 1, 2028 (White House). London copper rose as much as 9.02% and Shanghai copper hit its 9% daily limit (Yahoo Finance). Good for US miners, but a higher cost for manufacturers. Shown as neutral.",
    hist:{ "From Jan 1, 2027":"15%", "From Jan 1, 2028":"30%", "LME copper":"up to +9.02%", "Signed":"Wed Dec 30" },
    ts:"White House, Yahoo Finance · Dec 30-31",
  },
  {
    label:"Copper Miners — Freeport +13%", val:"FCX ~+13%", change:"pre-mkt · SCCO +6.7%",
    dir:1,
    detail:"Copper miners rose in premarket trading after the tariff news: Freeport-McMoRan by nearly 13%, Hudbay 12%, Ero Copper 9.8%, Southern Copper 6.7%, Teck about 6% and BHP 4.8% (Investing.com via Yahoo Finance). Shown in green.",
    hist:{ "FCX":"~+13%", "HBM":"+12%", "SCCO":"+6.7%", "BHP":"+4.8%" },
    ts:"Investing.com via Yahoo Finance · pre-market Thu Dec 31",
  },
  {
    label:"Chip Stocks — Nvidia Fell 2.5%", val:"NVDA -2.5%", change:"Wed · MU -2.0% · AVGO -1.1%",
    dir:-1,
    detail:"Nvidia lost 2.5% on Wednesday, Micron 2.0% and Broadcom 1.1%, ahead of Friday's start of a US law that further limits China's access to advanced chips and chipmaking equipment (AP). The SMH chip fund fell 1.55% (Stock Titan). Nvidia is down about 27% this year (AP) and ends 2026 as the fourth most valuable US company, after starting it in first place (Yahoo Finance). Shown in red.",
    hist:{ "NVDA":"-2.5%", "MU":"-2.0%", "AVGO":"-1.1%", "SMH fund":"-1.55%" },
    ts:"AP, Stock Titan, Yahoo Finance · close Wed Dec 30",
  },
  {
    label:"Big Tech — Meta -2.3%", val:"META -2.3%", change:"Wed · GOOGL -1.2% · AAPL -1.0%",
    dir:-1,
    detail:"Meta fell 2.3% on Wednesday, Alphabet 1.2% and Apple 1.0% (AP). Snap rose 5.7% after agreeing to pay about $350 million to settle claims by dozens of states over features said to harm children (AP). Shown in red.",
    hist:{ "META":"-2.3%", "GOOGL":"-1.2%", "AAPL":"-1.0%", "SNAP":"+5.7%" },
    ts:"AP · close Wed Dec 30",
  },
  {
    label:"Cybersecurity Stocks — Up Again", val:"RBRK +5.6%", change:"pre-mkt · CRWD +3.1% · OKTA +3.1%",
    dir:1,
    detail:"Security software stocks kept rising in premarket trading after Google said code for its Gemini 4 AI models was stolen: Rubrik 5.6%, CrowdStrike 3.1%, Okta 3.1%, Cloudflare 2.9% and Palo Alto Networks 2.6% (Investing.com via Yahoo Finance). On Wednesday Okta gained 4.8%, CrowdStrike 3.4%, Fortinet 3.3% and Palo Alto Networks 3% (AP). Shown in green.",
    hist:{ "RBRK":"+5.6%", "CRWD":"+3.1%", "NET":"+2.9%", "PANW":"+2.6%" },
    ts:"Investing.com via Yahoo Finance · pre-market Thu Dec 31 · AP, Wed Dec 30",
  },
  {
    label:"Chip Export Bill — Law Tomorrow", val:"Jan 1", change:"unsigned · more limits on China",
    dir:-1,
    detail:"The Export Controls Modernization Act of 2026 is set to become law on Friday, Jan 1, without President Trump's signature (StockAnalysis; AP). It tightens limits on advanced chips and chipmaking equipment for China. China's foreign ministry has promised countermeasures (Seoul Economic Daily, Dec 30). Shown in red.",
    hist:{ "Becomes law":"Jan 1, 2027", "Signature":"None", "China":"Vows countermeasures", "Trade truce":"To Jul 10, 2027" },
    ts:"StockAnalysis, AP, Seoul Economic Daily · Dec 27-30",
  },
  {
    label:"Cuba — Trump Praises Talks", val:"Talks?", change:"Havana: no negotiation",
    dir:0,
    detail:"President Trump said Secretary of State Rubio is having extremely good talks with Cuba (Gulf News; Times of Israel). A Cuban diplomat says there is no negotiation with the US (CNN). US forces hit military sites in Havana on Monday, Dec 28. Shown as neutral.",
    hist:{ "Strike":"Mon Dec 28", "Trump":"Extremely good talks", "Havana":"No negotiation", "Ties":"Cut by Havana Dec 28" },
    ts:"Gulf News, Times of Israel, CNN · Wed Dec 30",
  },
  {
    label:"Gold — Worst Year Since 2013", val:"$3,549.95", change:"spot +0.81% today",
    dir:0,
    detail:"Spot gold was $3,549.95 an ounce at 6:00 AM ET, up 0.81% (Yahoo Finance), as investors looked for safety after the Iran report. It touched $3,509 earlier, a one-month low (FXStreet). Gold is on track for its biggest yearly loss since 2013: down more than 18% (Reuters via Business Recorder). Shown as neutral.",
    hist:{ "vs Wed":"+0.81%", "Today's low":"$3,509", "1M":pct(3549.95,3669)+"%", "2026":"more than -18%" },
    ts:"6:00 AM ET Thu Dec 31",
  },
  {
    label:"Dollar — 22-Month High", val:"DXY ~107.0", change:"touched 107.32 today",
    dir:-1,
    detail:"The dollar index traded around 107.0 after touching 107.32 earlier today, a 22-month high (FXStreet; Benzinga had 106.97). It is on track for its biggest yearly gain since 2015 (FXStreet). Shown in red: a strong dollar trims the overseas earnings of US companies.",
    hist:{ "Now":"~107.0", "High today":"107.32", "2026":"nearly +9%", "Last this high":"early Mar 2025" },
    ts:"FXStreet, 5:34 AM ET · Benzinga, 4:53 AM ET Thu Dec 31",
  },
  {
    label:"Bitcoin — Near $50,900", val:"$50,935", change:"+4.74%",
    dir:0,
    detail:"Bitcoin was $50,934.76 before the open, up 4.74% (Yahoo Finance, about 7:41 AM ET). It rose to about $51,500 on Wednesday evening from about $48,200 at the stock market close (Stock Titan). Shown as neutral.",
    hist:{ "Change":"+4.74%", "Wed 4 PM":"~$48,200", "Wed 8 PM":"~$51,500" },
    ts:"About 7:41 AM ET Thu Dec 31",
  },
  {
    label:"Jobless Claims — Due Today", val:"181K prior", change:"today 8:30 AM ET · exp. 185-190K",
    dir:0,
    detail:"Initial jobless claims for the week ended Dec 26 are due today at 8:30 AM ET. Forecasts are 185,000 (Finviz) to 190,000 (Yahoo Finance). The prior week was 181,000; continuing claims were 1.652 million (Labor Department, Wed Dec 23). Shown as neutral.",
    hist:{ "Prior":"181K", "Expected":"185-190K", "Continuing":"1.652M", "4-wk avg":"184.5K" },
    ts:"Finviz, Yahoo Finance · due Thu Dec 31, 8:30 AM ET",
  },
  {
    label:"Chicago PMI — 53.9", val:"53.9", change:"exp. 56.6 · prior 57.4",
    dir:-1,
    detail:"The Chicago business barometer fell 3.5 points to 53.9 in December from 57.4, below the 56.6 forecast (Finviz; Stock Titan). It is still above 50, which means activity is growing. Shown in red for the miss.",
    hist:{ "Dec":"53.9", "Forecast":"56.6", "Nov":"57.4", "Level":"Above 50 = growth" },
    ts:"Finviz · Wed Dec 30, 9:45 AM ET",
  },
  {
    label:"China PMI — 49.5, As Forecast", val:"49.5", change:"prior 49.4 · services at 50.0",
    dir:0,
    detail:"China's official manufacturing PMI rose to 49.5 in December from 49.4, in line with forecasts and below 50 for a third month. The non-manufacturing index rose to 50.0 from 49.7 and the composite to 50.4 from 50.0 (National Bureau of Statistics via StockAnalysis and FXStreet). Shown as neutral.",
    hist:{ "Manufacturing":"49.5 (exp. 49.5)", "Non-mfg":"50.0 (Nov 49.7)", "Composite":"50.4 (Nov 50.0)", "Out":"Wed evening ET" },
    ts:"NBS via StockAnalysis, FXStreet · Thu Dec 31 in China",
  },
  {
    label:"Mortgage Rates — New Reading at Noon", val:"7.21%", change:"prior week · Freddie Mac today 12 PM",
    dir:0,
    detail:"Freddie Mac publishes its weekly mortgage survey today at 12:00 PM ET. The 30-year rate was 7.21% in the week of Dec 24. FHFA house prices fell 0.6% in October, against a 0.1% drop expected, and the Case-Shiller 20-city index rose 2.4% from a year earlier (Finviz, Tue Dec 29). Shown as neutral.",
    hist:{ "30Y prior":"7.21%", "15Y prior":"6.59%", "FHFA Oct":"-0.6% m/m", "CS 20-city":"+2.4% y/y" },
    ts:"Freddie Mac Dec 24 · next Thu Dec 31, 12:00 PM ET · Finviz",
  },
  {
    label:"Trade Deficit — Record $162.7B", val:"-$162.7B", change:"exp. about -$146B · prior -$149.7B",
    dir:-1,
    detail:"The advance goods trade deficit widened to a record $162.7 billion in November from $149.7 billion, far more than the roughly $146 billion expected. Imports rose 1.8% to a record $373.6 billion and exports fell 3.0% (TheStreet Pro; Finviz). Shown in red: a wider deficit subtracts from Q4 GDP.",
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
    detail:"Nonfarm payrolls fell by 6,000 in November vs about +86,000 to +90,000 expected (BLS, released Fri Dec 4, 8:30 AM ET). Unemployment fell to 4.0% from 4.1%, partly because the labor force shrank. Shown as neutral: weaker jobs hurt growth but ease pressure for more Fed hikes.",
    hist:{ "1D":"—", "1W":"—", "1M":"Oct rev 144K", "YTD":"3-mo avg 47K" },
    ts:"Released Fri Dec 4, 8:30 AM ET · next report Jan 8, 2027",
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
      title:"① GEOPOLITICS — Report That Trump Is Weighing New Iran Strikes",
      body:"President Trump is considering new strikes on Iran and met his national security team at Mar-a-Lago on Wednesday, The New York Times and Axios reported; no final decision has been made (via Euronews and Gulf News). The Saudi-led coalition shot down a Houthi missile fired toward the Riyadh region early today (Gulf News). S&P 500 futures were down 0.5%, Nasdaq-100 futures 0.6% and Dow futures 0.5% at about 7:41 AM ET, and the VIX rose to 17.97 from 16.82 (Yahoo Finance).",
    },
    {
      color:C.cyan,
      title:"② OIL — WTI Jumps 6% to About $81",
      body:"WTI was up 6.0% at $80.95 and March Brent up 6.05% at $89.42 at 5:15 AM ET (Reuters via Business Recorder). Thin holiday trading made the move larger. It more than reverses Wednesday, when WTI fell 3.3% to $76.36 after US crude stocks rose by 4.96 million barrels (EIA via Finviz). Brent is up about 45% this year and WTI close to 40%, their biggest gains since 2021 (Reuters).",
    },
    {
      color:C.accent,
      title:"③ BONDS & FED — 10-Year at 5.15%; Minutes Point to More Hikes",
      body:"The 10-year Treasury yield rose to about 5.15% from 5.06% and the 2-year to about 4.91% from 4.84%, as higher oil revived inflation worries (StockAnalysis). Fed minutes published on Wednesday said almost all officials judged that further rate increases would likely be appropriate, and a couple saw merit in a half-point move in December (Quartz). Traders see about an 85% chance of a hike in January (CME FedWatch via Benzinga). No Fed speakers are scheduled today (Finviz; Federal Reserve Board calendar).",
    },
    {
      color:C.orange,
      title:"④ COPPER — 15% Import Tariff Starts Tomorrow; Miners Surge",
      body:"President Trump signed a 15% tariff on refined copper imports that starts on Jan 1 and rises to 30% in 2028 (White House). London copper rose as much as 9.02% (Yahoo Finance). In premarket trading Freeport-McMoRan was up nearly 13%, Hudbay 12% and Southern Copper 6.7% (Investing.com via Yahoo Finance). The tariff helps US producers but raises costs for manufacturers.",
    },
    {
      color:C.yellow,
      title:"⑤ TECH — Chips Fell Before the Export Law; Security Stocks Rise Again",
      body:"Nvidia lost 2.5% on Wednesday, Micron 2.0% and Broadcom 1.1%, two days before a law that further limits chip sales to China takes effect (AP). Meta fell 2.3% and Alphabet 1.2%. Security software went the other way after the theft of Google's Gemini code: in premarket trading Rubrik was up 5.6% and CrowdStrike and Okta 3.1% each (Investing.com via Yahoo Finance).",
    },
    {
      color:C.green,
      title:"⑥ BACKDROP — Last Session of 2026; S&P Up 7.1% for the Year",
      body:"The S&P 500 fell 0.84% to 7,331.44 on Wednesday, its third straight loss, with about 86% of its stocks lower (AP). It has fallen on the last trading day of the year five years in a row (Carson Group via Benzinga). Today's data: jobless claims at 8:30 AM ET and Freddie Mac mortgage rates at noon. Bonds close early at 2:00 PM ET; stocks trade a full day. The dollar index was near 107.0 after a 22-month high of 107.32 (FXStreet), and spot gold was $3,549.95, on track for its worst year since 2013.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Thu Dec 31, 2026 (pre-market)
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
      items:["S&P 7,418.97 · Dow 50,481.92 · Nasdaq 25,090.63 · VIX 15.43","Goods trade deficit: record $162.7B (exp. about $146B)","US strike on Havana; Cuba cut diplomatic ties"] },
    { date:"Tue Dec 29", label:"✅ S&P -0.34% · Dow -0.05% · Nasdaq -0.61%", state:"done",
      items:["S&P 7,393.40 · Dow 50,455.94 · Nasdaq 24,936.33 · VIX 15.55","Case-Shiller 20-city 2.4% y/y; FHFA -0.6% m/m (exp. -0.1%)","$44B 7Y auction: 4.985%, weak demand"] },
    { date:"Wed Dec 30", label:"✅ S&P -0.84% · Dow -0.98% · Nasdaq -0.83%", state:"done",
      items:["S&P 7,331.44 · Dow 49,962.51 · Nasdaq 24,729.82 · VIX 16.82","Chicago PMI: 53.9 (exp. 56.6, prior 57.4)","EIA crude stocks: +4.96M barrels (exp. -0.5M)","FOMC minutes: almost all officials see more hikes","China manufacturing PMI: 49.5 (as expected)"] },
    { date:"Thu Dec 31", label:"📌 TODAY · Last Trading Day of 2026", state:"current",
      items:["8:30 AM: jobless claims (exp. 185-190K, prior 181K)","10:30 AM: EIA natural gas stocks (exp. -92 Bcf, prior -101 Bcf)","12:00 PM: Freddie Mac mortgage rates (prior 7.21%)","2:00 PM: bond market closes early; stocks close at 4:00 PM as usual","4:30 PM: Fed balance sheet (prior $6.758T)"] },
    { date:"Fri Jan 1", label:"🔜 Markets Closed", state:"pending",
      items:["New Year's Day","Chip export bill becomes law without signature","15% refined copper tariff starts"] },
    { date:"Jan 4-5", label:"🔜 First Sessions of 2027", state:"pending",
      items:["Mon 10:00 AM: construction spending","Tue 10:00 AM: ISM manufacturing (prior 55.4)","Tue 10:00 AM: JOLTS job openings (prior 7.739M)","Tue: Santa Claus rally window ends"] },
    { date:"Jan 6-8", label:"🔜 Jobs Report Friday", state:"pending",
      items:["Wed 8:15 AM: ADP jobs (prior 76K)","Wed 8:30 AM: Fed's Barkin speaks in Raleigh","Wed AMC: Constellation Brands earnings","Thu 8:30 AM: trade balance; 10:00 AM: ISM services (prior 55.8)","Fri 8:30 AM: December jobs report (prior -6K)"] },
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
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Data times, prior values and results per the Finviz economic calendar. Jobless claims forecasts: Finviz 185K, Yahoo Finance 190K. Early bond close per Yahoo Finance. Barkin's speech per the Richmond Fed. Constellation Brands date per Admiral Markets. Finviz and the Federal Reserve Board calendar list no Fed speakers today.</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; fell this week on CXMT competition and export limits.", verdict:"BEAT", stock:"-2.0% Wed Dec 30" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri Dec 18" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"+6.51% Fri Dec 18" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Dec 22" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Dec 22" },
  ];
  const tonight = ["Today: no major reports","Tonight: no major reports","Fri Jan 1: markets closed","Jan 6 AMC: Constellation Brands","Jan 14: JPMorgan, Citi, Wells Fargo, TSMC","Jan 15: Bank of America"];
  const preopen = ["S&P 500 futures -0.5%","Nasdaq-100 futures -0.6%","Dow futures -0.5%","VIX 17.97 (+6.84%)","10Y ~5.15% · 2Y ~4.91%","WTI $80.95 · gold $3,549.95 spot"];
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
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Pre-Market, about 7:41 AM ET (top) · Coming Up (bottom)</div>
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
          No notable earnings are due today (Yahoo Finance). January bank dates are per HeyGoTrade; the Constellation Brands and TSMC dates are per company notices, Admiral Markets and Investing Muse. Yields are 5:37-5:41 AM ET readings, WTI is 5:15 AM ET and gold is 6:00 AM ET. Paychex and KB Home figures are from their Dec 22 releases and 8-Ks; Nike and Carnival figures are from their releases and closing moves.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Where the VIX closed Thursday, Dec 24 (14.82), after falling 59% from its Nov 20 close of 35.89, the biggest five-week drop in Cboe data back to 1990 (24/7 Wall St.)." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"CURRENT ZONE (17.97 before the open, up 6.84% from Wednesday's 16.82 close). Also where it closed Dec 18-23 (15.68-17.39) and Dec 28-30 (15.43-16.82)." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX closed Dec 11-17 (20.4-25.4) and most of Nov 23-30. New US strikes on Iran, a further oil spike or a Chinese response to the chip law could put it back here." },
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
            🗓️ THURSDAY PRE-MARKET — Oil Jumps 6% on Iran Report · Futures Lower · Last Session of 2026
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.cyan }}>Futures (about 7:41 AM ET):</strong> S&P -0.5%, Nasdaq-100 -0.6%, Dow -0.5%; VIX 17.97 from 16.82.
            <strong style={{ color:C.red }}> Iran:</strong> Trump is weighing new strikes, with no decision yet.
            <strong style={{ color:C.yellow }}> Oil:</strong> WTI $80.95, Brent $89.42, both up about 6%.
            <strong style={{ color:C.accent }}> Fed and bonds:</strong> 10Y near 5.15%; minutes show almost all officials see more hikes; January hike ~85%.
            <strong style={{ color:C.orange }}> Copper:</strong> 15% import tariff from Jan 1; Freeport up nearly 13% before the open.
            <strong style={{ color:C.panic }}> Today:</strong> jobless claims 8:30 AM, mortgage rates 12 PM, bonds close 2 PM.
            Gold $3,549.95 spot, DXY ~107.0, Bitcoin ~$50,900.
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
          {CARDS.filter(c => ["S&P 500 — Futures Down 0.5%","Nasdaq — Futures Down 0.6%","Dow Jones — Below 50,000","VIX — Up to About 18","Breadth — 86% of Stocks Fell","Last Day of the Year — Weak Record","Copper Miners — Freeport +13%","Chip Stocks — Nvidia Fell 2.5%","Big Tech — Meta -2.3%","Cybersecurity Stocks — Up Again","Chip Export Bill — Law Tomorrow","Iran — Trump Weighs New Strikes","Cuba — Trump Praises Talks","Bitcoin — Near $50,900"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Updated Thu Dec 31)</div>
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
            Method: Base = latest close ({fmt2(SP_CURRENT)}, Wed Dec 30); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 16.82, 1 trading day left → ±1.1%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — Jumps to 5.15%","2Y Yield — Up to 4.91%","Fed Funds Rate — 4.00-4.25%","FOMC Minutes — More Hikes Likely","Fed Speakers — None Scheduled","PCE — Core 3.4%, 3-Year High","Dollar — 22-Month High","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Wed Dec 30)</div>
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
            Treasury par yields for Wednesday, Dec 30 (via centralbank.watch). Early today the 10-year traded near 5.15% and the 2-year near 4.91%.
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
          {CARDS.filter(c => ["Crude Oil (WTI) — $80.95","US Crude Stocks — Up 5.0M Barrels","Saudi Arabia — Missile Shot Down","Gold — Worst Year Since 2013","Copper Tariff — 15% From Jan 1","Jobless Claims — Due Today","Chicago PMI — 53.9","China PMI — 49.5, As Forecast","Mortgage Rates — New Reading at Noon","Trade Deficit — Record $162.7B","PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — pre-market reading at about 7:41 AM ET Thursday, Dec 31. The last official close was 16.82 on Wednesday, Dec 30. Normal zone.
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
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 20.38 Thu Dec 17; 17.39 Fri Dec 18; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23; 14.82 Thu Dec 24; 15.43 Mon Dec 28; 15.55 Tue Dec 29; 16.82 Wed Dec 30 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> 17.97 pre-market, up 6.84%.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> the last session of 2026, then a three-day weekend with a possible decision on Iran.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> new US strikes on Iran, more attacks on Saudi oil sites, or a Chinese response to the chip law → back toward 20.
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
              ⚖️ Futures: S&P -0.5% · Nasdaq-100 -0.6% · Dow -0.5% · VIX 17.97 · 10Y ~5.15% · WTI $80.95 · Gold $3,549.95
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              Jobless claims 8:30 AM ET · Open 9:30 AM · Mortgage rates 12 PM · Bonds close 2 PM · Stocks close 4 PM
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Thu Dec 31, 2026 · Pre-market — as of about 7:41 AM ET (last close Wed Dec 30)
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P 500 fut", v:"-0.5%", c:"pre-market", neg:true },
            { l:"Nasdaq-100 fut", v:"-0.6%",c:"pre-market", neg:true },
            { l:"Dow fut",     v:"-0.5%",c:"pre-market", neg:true },
            { l:"S&P 500 (Wed)", v:"7,331.44", c:"-0.84%", neg:true },
            { l:"Nasdaq (Wed)", v:"24,729.82", c:"-0.83%", neg:true },
            { l:"Dow (Wed)", v:"49,962.51", c:"-0.98%", neg:true },
            { l:"Russell 2000 (Wed)", v:"2,645.17", c:"-1.5%", neg:true },
            { l:"VIX (pre-mkt)",  v:"17.97",    c:"+6.84%",      neg:true },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~85%",  neg:true  },
            { l:"2Y",         v:"~4.91%",   c:"~+7 bp",           neg:true },
            { l:"10Y",        v:"~5.15%",   c:"~+9 bp",           neg:true  },
            { l:"30Y mortgage", v:"7.21%",  c:"new reading 12 PM ET", neg:null },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"~107.0",   c:"22-month high 107.32", neg:true },
            { l:"Gold (spot)", v:"$3,549.95", c:"+0.81%",         neg:null },
            { l:"WTI Oil", v:"$80.95", c:"+6.0%",           neg:true },
            { l:"Brent (Mar)", v:"$89.42",  c:"+6.05%",            neg:true },
            { l:"Bitcoin",    v:"$50,935",  c:"+4.74%",           neg:null  },
            { l:"NVDA (Wed)", v:"-2.5%",  c:"chip law starts Friday",            neg:true },
            { l:"FCX (pre-mkt)",  v:"~+13%",   c:"copper tariff",           neg:false },
            { l:"RBRK (pre-mkt)", v:"+5.6%",   c:"security stocks up", neg:false },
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
          Sources (Dec 30-31, 2026): Yahoo Finance (futures, VIX and Bitcoin at about 7:41 AM ET; gold at 6:00 AM ET; copper), Investing.com via Yahoo Finance (premarket movers), AP (Wednesday closes and movers), Reuters via Business Recorder (oil, gold) · StockAnalysis (yields, China PMI, chip bill) · Benzinga (Fed odds, year-end record, dollar) · Stock Titan (sectors, minutes, inventories) · Quartz (Fed minutes) · ad-hoc-news (VIX close) · FXStreet (dollar, gold, China PMI) · White House (copper tariff) · Gulf News, Euronews, Oilprice.com, Al-Monitor, citing NYT and Axios (Iran, Saudi Arabia) · House of Saud (Brent contracts) · Gulf News, Times of Israel, CNN (Cuba) · Seoul Economic Daily (China) · Finviz, Federal Reserve Board, Richmond Fed, Admiral Markets, HeyGoTrade (calendar, Fed speakers, earnings) · centralbank.watch (yield curve) · Freddie Mac PMMS (mortgages) · BEA, BLS, Census, Conference Board, Labor Department (earlier releases, dates on cards).
          Wednesday Dec 30 close: S&P 7,331.44 / Nasdaq 24,729.82 / Dow 49,962.51 / Russell 2000 2,645.17 / VIX 16.82 / WTI $76.36 / Brent February $87.03, March $84.32.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Thu Dec 31 ◀" HISTORY row is a pre-market snapshot: sp, nq (Nasdaq Composite) and dj are Wednesday's closes moved by the futures change at about 7:41 AM ET [est]; VIX is from the same time, yields are 5:37-5:41 AM ET readings, WTI is 5:15 AM ET and gold is 6:00 AM ET spot. Earlier weekday "◀" rows were also pre-market snapshots and may differ from official closes; "Sat"/"Sun" rows hold the last trading day's closes. No rows were added for Dec 25-26. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). On cards, 1M compares with the "Sat Nov 28" row (Fri Nov 27 closes). YTD figures for the S&P, Dow and Nasdaq compare with the Dec 31, 2025 close.
          Colors show market impact for equities: green = supportive, red = headwind, yellow = neutral or mixed. Index cards are colored by the futures direction for today's open.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
