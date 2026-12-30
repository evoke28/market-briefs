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

// HISTORY (Jan 2020 → Wed Dec 30 2026 · "Wed Dec 30 ◀" = pre-market snapshot: index values are Tuesday Dec 29 closes moved by the pre-market change at about 7:39 AM ET [est]; VIX is a reading from the same time; yields are 2:49 AM ET readings; WTI (February) is a 4:56 AM ET reading from Reuters; gold is spot at 6:00 AM ET)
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

// Treasury par yield curve for Tue Dec 29, 2026 (all maturities via centralbank.watch).
const YIELD_CURVE = [
  { tenor:"3M", rate:4.47 },
  { tenor:"6M", rate:4.63 },
  { tenor:"1Y", rate:4.75 },
  { tenor:"2Y", rate:4.85 },
  { tenor:"3Y", rate:4.86 },
  { tenor:"5Y", rate:4.89 },
  { tenor:"7Y", rate:4.97 },
  { tenor:"10Y",rate:5.07 },
  { tenor:"20Y",rate:5.49 },
  { tenor:"30Y",rate:5.46 },
];

// Dynamic yield curve Y-axis domain — auto-fits to actual data with 0.1% padding
const ycMin = Math.min(...YIELD_CURVE.map(d => d.rate));
const ycMax = Math.max(...YIELD_CURVE.map(d => d.rate));
const ycDomain = [
  Math.floor((ycMin - 0.1) * 10) / 10,
  Math.ceil((ycMax  + 0.1) * 10) / 10,
];

// EOY SCENARIO RULE: Base = latest close rounded to 25; Bull/Bear = close × (1 ± VIX/100 × √(days/252)), rounded to 25.
// Inputs: close 7,393.40 (Tue Dec 29), VIX 15.55 (Tue Dec 29 close), 2 NYSE sessions left (Dec 30-31) → move 1.39%. No Base tilt.
const SCENARIOS = [
  { label:"Bull",  color:"#22c55e", y2026:7500, desc:"Today's FOMC minutes hold no hawkish surprise and the 10-year slips back toward 5%. Chip stocks stop falling, Cuba talks keep new strikes off the table, and cheaper oil eases inflation worries. Thin year-end buying lifts the S&P to about 7,500, still about 4% below its Oct 6 record of 7,818.93." },
  { label:"Base",  color:"#f59e0b", y2026:7400, desc:"The last two sessions stay quiet and the S&P ends close to its 7,393.40 close of Dec 29. The minutes confirm that the Fed is leaning toward more hikes, which traders already expect, the 10-year holds around 5.0-5.1%, and the chip bill becomes law on Jan 1 with no immediate move from China." },
  { label:"Bear",  color:"#ef4444", y2026:7300, desc:"Hawkish minutes push the 10-year above Tuesday's 5.105% high, chip and AI stocks extend their losses, or Trump orders new strikes on Cuba or Iran. With the index already below its 50-day and 200-day averages, selling picks up in thin trading and the year ends near 7,300, still up for 2026." },
];

// S&P 500 reference levels for scenario returns
const SP_YEAR_START = 6845.50;   // Dec 31, 2025 close = where 2026 began
const SP_CURRENT    = 7393.40;   // Tue Dec 29, 2026 close (latest close)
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
    label:"S&P 500 — Futures Up 0.15%", val:"7,393.40", change:"Tue -0.34% · futures +0.15%",
    dir:1,
    detail:"The S&P 500 closed Tuesday, Dec 29, at 7,393.40, down 25.57 points (0.34%), its second straight loss (AP). S&P 500 futures were up 0.15% before the open (Yahoo Finance, about 7:39 AM ET). The index is up 8.0% for the year and about 5% below its Oct 6 record of 7,818.93. It is now just below its 50-day average (7,394) and its 200-day average (7,399) (TheStreet Pro). Shown in green for the futures direction.",
    hist:{ "1D":"-0.34% Tue", "Futures":"+0.15%", "1M":"+"+pct(7393.40,7297)+"%", "YTD":"+"+((SP_CURRENT/SP_YEAR_START-1)*100).toFixed(2)+"%" },
    ts:"Close Tue Dec 29 · futures about 7:39 AM ET Wed Dec 30",
  },
  {
    label:"Nasdaq — Futures Up 0.5%", val:"24,936.33", change:"Tue -0.61% · NQ futures +0.5%",
    dir:1,
    detail:"The Nasdaq Composite closed Tuesday at 24,936.33, down 154.30 points (0.61%) (AP); the Nasdaq-100 also fell 0.6% (TheStreet Pro). Nasdaq-100 futures were up 0.5% before the open (Yahoo Finance, about 7:39 AM ET), after a 0.3% gain at 5:46 AM ET (Reuters). Shown in green for the futures direction.",
    hist:{ "1D":"-0.61% Tue", "NDX Tue":"-0.6%", "1M":"Comp +"+pct(24936.33,24130)+"%", "YTD":"Comp +"+pct(24936.33,23241.99)+"%" },
    ts:"Close Tue Dec 29 · futures about 7:39 AM ET Wed Dec 30",
  },
  {
    label:"Dow Jones — Futures Flat", val:"50,455.94", change:"Tue -0.05% · futures just above flat",
    dir:0,
    detail:"The Dow closed Tuesday at 50,455.94, down 25.98 points (0.05%) (AP). Dow futures were just above flat before the open (Yahoo Finance). The Dow's 50-day average also fell below its 200-day average on Tuesday, for the first time since April 2025 (TheStreet Pro). Shown as neutral.",
    hist:{ "1D":"-0.05% Tue", "Futures":"~flat", "1M":pct(50455.94,50775)+"%", "YTD":"+"+pct(50455.94,48063.29)+"%" },
    ts:"Close Tue Dec 29 · futures about 7:39 AM ET Wed Dec 30",
  },
  {
    label:"VIX — Steady Near 15.6", val:"15.59", change:"pre-mkt +0.26% · Tue close 15.55",
    dir:-1,
    detail:"The VIX was at 15.59 before the open, up 0.04 points (0.26%) from Tuesday's 15.55 close (Yahoo Finance; Cboe data via ad-hoc-news). It rose 0.78% on Tuesday. It is in the Normal zone (15-20). The year-end scenarios use the official 15.55 close. Shown in red because it is slightly higher, but the move is very small.",
    hist:{ "Pre-mkt":"+0.26%", "Tue":"+0.78%", "1M":pct(15.59,23.81)+"%", "Zone":"Normal (15-20)" },
    ts:"About 7:39 AM ET Wed Dec 30",
  },
  {
    label:"Death Cross — S&P and Dow", val:"7,394 < 7,399", change:"first since April 2025",
    dir:-1,
    detail:"The S&P 500's 50-day average (7,394) closed below its 200-day average (7,399) on Tuesday, a pattern called a death cross. The Dow did the same. It is the first for both since April 2025 (TheStreet Pro; The Company Chronicle). The gap is very small, about 5 points for the S&P, and the pattern is a lagging signal rather than a forecast. Shown in red.",
    hist:{ "S&P 50-day":"7,394", "S&P 200-day":"7,399", "Dow 50-day":"50,892", "Dow 200-day":"50,916" },
    ts:"TheStreet Pro, The Company Chronicle · close Tue Dec 29",
  },
  {
    label:"10Y Yield — Near 5.08%", val:"5.08%", change:"about +1 bp · 30Y ~5.47%",
    dir:-1,
    detail:"The 10-year Treasury yield was up about 1 bp at 5.079% early today, and the 30-year up 1 bp at 5.474% (CNBC via Morningbeat; PreMarket Daily). On Tuesday the 10-year touched 5.105%, its highest since early December, then settled at 5.07% on the Treasury par curve, up 3 bp (Nero Signal; centralbank.watch). Shown in red: higher yields weigh on stock valuations.",
    hist:{ "vs Tue":"~+1 bp", "Tue high":"5.105%", "1M":"+"+(cur.yr10-4.94).toFixed(2)+" pp", "30Y":"~5.47%" },
    ts:"CNBC via Morningbeat · 2:49 AM ET Wed Dec 30",
  },
  {
    label:"2Y Yield — 4.87%", val:"4.87%", change:"unchanged · 2s10s ~21 bp",
    dir:0,
    detail:"The 2-year yield was unchanged at 4.870% early today (CNBC via Morningbeat; PreMarket Daily). The gap between the 10-year and the 2-year is about 21 bp. The 2-year follows Fed expectations closely, so the 2:00 PM ET minutes could move it. Shown as neutral.",
    hist:{ "vs Tue":"unchanged", "2s10s":"~21 bp", "1M":"+"+(cur.yr2-4.69).toFixed(2)+" pp", "Tue par yield":"4.85%" },
    ts:"CNBC via Morningbeat · 2:49 AM ET Wed Dec 30",
  },
  {
    label:"7-Year Auction — Weak Demand", val:"4.985%", change:"1.5 bp tail · cover 2.30",
    dir:-1,
    detail:"Tuesday's $44 billion sale of 7-year notes cleared at 4.985%, about 1.5 bp above the pre-sale level, the largest such gap (called a tail) since December 2023. The bid-to-cover ratio was 2.30, the lowest since December 2021, and dealers were left with 15.5% of the sale. All three note auctions this week tailed (TheStreet Pro). Shown in red: weak demand can push yields higher.",
    hist:{ "7Y yield":"4.985%", "Cover":"2.30 (Nov 2.43)", "Dealers":"15.5% (Nov 8.6%)", "Indirect":"50.5% (Nov 58.2%)" },
    ts:"TheStreet Pro · auction Tue Dec 29, 1:00 PM ET",
  },
  {
    label:"Fed Funds Rate — 4.00-4.25%", val:"4.00-4.25%", change:"Jan hike ~85% · minutes today 2 PM",
    dir:-1,
    detail:"Minutes of the Dec 8-9 meeting come out today at 2:00 PM ET. At that meeting the Fed raised rates 25 bp to 4.00-4.25%, its second hike of 2026, and signaled more. Traders put the chance of another hike in January at about 85% (CME FedWatch via Reuters, CNBC and Benzinga). The next FOMC meeting is Jan 26-27. Shown in red.",
    hist:{ "Jan hike":"~85%", "Tue":"~83%", "Minutes":"Today 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"CME FedWatch via Reuters, CNBC, Benzinga · Wed Dec 30",
  },
  {
    label:"Fed Speakers — None Scheduled", val:"None", change:"minutes at 2 PM are the only Fed event",
    dir:0,
    detail:"The Finviz economic calendar lists no Fed speakers today or for the rest of the week, and the Federal Reserve Board's own December calendar shows no speeches for Dec 28-31. The only Fed policy event is the FOMC minutes at 2:00 PM ET. Shown as neutral.",
    hist:{ "Finviz":"None listed", "Fed Board":"None listed", "Minutes":"Today 2 PM", "Next FOMC":"Jan 26-27" },
    ts:"Finviz, Federal Reserve Board calendar · Wed Dec 30",
  },
  {
    label:"Alphabet — Gemini Code Stolen", val:"-0.5%", change:"pre-mkt · Tue -1.6%",
    dir:-1,
    detail:"Alphabet told the SEC on Tuesday that an attacker copied code from two of its Gemini 4 AI models on Dec 24-25, after exploiting a flaw involving an employee credential (Form 8-K). Google says no customer, user or training data was accessed. Alphabet fell about 1.6% on Tuesday and was down about 0.5% in premarket trading at 5:46 AM ET (Reuters). Shown in red.",
    hist:{ "Pre-mkt":"~-0.5%", "Tue":"-1.6%", "Intrusion":"Dec 24-25", "Filing":"8-K, Dec 29" },
    ts:"Reuters, 5:46 AM ET Wed Dec 30 · Form 8-K, Dec 29",
  },
  {
    label:"Cybersecurity Stocks — Jump", val:"OKTA +4.3%", change:"pre-mkt · CRWD +3.6% · PANW +3.4%",
    dir:1,
    detail:"Security software stocks rose in premarket trading after the Gemini code theft: Okta 4.3%, Zscaler 3.7%, CrowdStrike 3.6%, Palo Alto Networks 3.4% and Fortinet 3.2% (Yahoo Finance; Investing.com, 7:24 AM ET). Okta had already gained 5% on Tuesday. Shown in green.",
    hist:{ "ZS":"+3.7%", "CRWD":"+3.6%", "PANW":"+3.4%", "FTNT":"+3.2%" },
    ts:"Yahoo Finance, Investing.com · 7:24 AM ET Wed Dec 30",
  },
  {
    label:"Chip Stocks — Slid Tuesday", val:"SOX -1.9% Tue", change:"pre-mkt AVGO +1.1% · NVDA +0.2%",
    dir:-1,
    detail:"The Philadelphia chip index fell 1.9% on Tuesday, and chip stocks took about 17 points off the S&P 500, out of a 26-point loss (TheStreet Pro). Nvidia lost 1.2% to $140.11 and Broadcom 1.5%. In premarket trading at 5:46 AM ET, Broadcom was up 1.1%, AMD 0.7%, Intel 0.6% and Nvidia 0.2% (Reuters). The chip index is still up 36% this year (Reuters). Shown in red for Tuesday's drop.",
    hist:{ "NVDA Tue":"-1.2% ($140.11)", "AVGO pre-mkt":"+1.1%", "AMD pre-mkt":"+0.7%", "INTC pre-mkt":"+0.6%" },
    ts:"Close Tue Dec 29 · pre-market 5:46 AM ET Wed Dec 30",
  },
  {
    label:"Micron — Fell 4.5% Tuesday", val:"$712.35", change:"Tue -4.54% · Mon -1.8%",
    dir:-1,
    detail:"Micron fell 4.54% to $712.35 on Tuesday after losing 1.8% on Monday (Motley Fool; Stock Titan). Investors are weighing more competition from Chinese memory maker CXMT, which the Pentagon took off its military blacklist on Monday, and tighter US limits on chip exports to China (Benzinga). Shown in red.",
    hist:{ "Tue":"-4.54%", "Mon":"-1.8%", "From high":"~-43%", "52-wk high":"$1,255" },
    ts:"Close Tue Dec 29 · Motley Fool, Stock Titan, Benzinga",
  },
  {
    label:"Oracle & Broadcom — $15.7B Loan", val:"$15.7B", change:"to buy OpenAI chips",
    dir:0,
    detail:"Oracle has arranged to borrow up to $15.7 billion from Broadcom to buy OpenAI's custom Jalapeño AI chips, The Information reported (via Invezz and The Deep Dive). The loan carries a fixed 5.50% rate and Oracle had not drawn on it as of Nov 30 (The Deep Dive, citing SEC filings). The companies had not commented. It adds to the debate over debt-funded AI spending. Shown as neutral.",
    hist:{ "Lender":"Broadcom", "Borrower":"Oracle", "Rate":"5.50% fixed", "Drawn":"None at Nov 30" },
    ts:"The Information via Invezz, The Deep Dive · Wed Dec 30",
  },
  {
    label:"Chip Export Bill — Law on Friday", val:"Jan 1", change:"unsigned · China vows countermeasures",
    dir:-1,
    detail:"The Export Controls Modernization Act of 2026 is set to become law on Friday, Jan 1, without President Trump's signature (Reuters; Benzinga). It tightens limits on advanced chips and chipmaking equipment for China. China's foreign ministry says it will take resolute countermeasures if the law is implemented (Seoul Economic Daily). One buffer: the two countries agreed last week to extend their trade truce to July 10, 2027. It is meant to keep China's broad rare earth curbs suspended, but both sides still had to publish formal rules (Asia Times). Shown in red.",
    hist:{ "Becomes law":"Jan 1, 2027", "China":"Vows countermeasures", "Trade truce":"To Jul 10, 2027", "Truce rules":"Not yet published" },
    ts:"Reuters, Benzinga, Seoul Economic Daily, Asia Times · Dec 24-30",
  },
  {
    label:"Rare Earths — Up Again Tuesday", val:"CRML +19.1%", change:"USAR +5.0% · Tue close",
    dir:0,
    detail:"Critical Metals rose 19.1% and USA Rare Earth 5.0% on Tuesday, after gains of 19.4% and 13.1% on Monday, as investors weighed how China may answer the chip bill (Stock Titan; The Company Chronicle). Shown as neutral.",
    hist:{ "CRML Tue":"+19.1%", "USAR Tue":"+5.0%", "CRML Mon":"+19.4%", "USAR Mon":"+13.1%" },
    ts:"Stock Titan · close Tue Dec 29",
  },
  {
    label:"Breadth — More Losers Tuesday", val:"204 up / 290 down", change:"Tue · 4 of 11 sectors rose",
    dir:-1,
    detail:"204 S&P 500 stocks rose on Tuesday and 290 fell. Energy led (+1.3%), while communication services (-1.2%), real estate (-0.8%) and technology (-0.7%) were weakest. The equal-weight S&P 500 slipped 0.2%. Moderna gained 6.9% after a court ruling in a patent case (TheStreet Pro; Stock Titan). Shown in red.",
    hist:{ "Up / down":"204 / 290", "Sectors":"4 of 11 up", "Top":"Energy +1.3%", "Bottom":"Comm. svcs -1.2%" },
    ts:"TheStreet Pro · close Tue Dec 29",
  },
  {
    label:"Cuba — Trump Says Talks Go Well", val:"Talks?", change:"Trump: terms delivered · Havana denies talks",
    dir:0,
    detail:"President Trump said Tuesday that Secretary of State Rubio has delivered US terms to Cuba and that talks are going very well, but warned that further action is possible if they fail (Investing.com; ABC News). Cuba's UN ambassador says there have been no talks since the strikes (Al Jazeera). There has been no military retaliation since US forces hit military sites in Havana on Monday, Dec 28 (Reuters). Defense stocks fell in premarket trading, with Northrop Grumman down 3.5% (Investing.com). Shown as neutral.",
    hist:{ "Strike":"Mon Dec 28", "Retaliation":"None so far", "Ties":"Cut by Havana Dec 28", "NOC pre-mkt":"-3.5%" },
    ts:"Investing.com, ABC News, Al Jazeera, Reuters · Dec 29-30",
  },
  {
    label:"Gulf — Tanker Hit at Saudi Refinery", val:"Jazan", change:"Houthis claim Saudi attacks",
    dir:-1,
    detail:"A projectile hit a tanker at Saudi Aramco's Jazan refinery early today; the crew was safe (UKMTO via Reuters). On Tuesday the Houthis claimed attacks on energy sites in Jazan and Najran and on an Aramco pumping station near Yanbu. The Saudi-led coalition said it shot down two cruise missiles and two drones (Reuters). Another tanker was hit entering the Strait of Hormuz, also with no injuries (Gulf News). Axios reported that Trump is considering resuming large-scale military operations against Iran in the coming weeks (via APA). Shown in red.",
    hist:{ "Jazan":"Tanker hit, crew safe", "Hormuz":"Tanker hit, crew safe", "Refinery":"400K barrels/day", "Iran":"Trump weighs action" },
    ts:"Reuters, Gulf News, APA · Dec 29-30",
  },
  {
    label:"Crude Oil (WTI) — $77.13", val:"$77.13", change:"-2.3% · Brent $87.36",
    dir:1,
    detail:"February WTI was down $1.80 (2.3%) at $77.13 and Brent down $2.01 (2.3%) at $87.36 by 4:56 AM ET (Reuters via Business Recorder). WTI settled at $78.93 on Tuesday and Brent at $89.37. The American Petroleum Institute reported an 8.5 million barrel rise in US crude stocks last week, when analysts expected a fall. The official EIA figures are due today at 10:30 AM ET. February Brent stops trading today. WTI is still up about 34% this year. Shown in green: cheaper oil eases inflation pressure.",
    hist:{ "vs Tue":"-2.3%", "Tue settle":"$78.93", "1M":pct(77.13,83.08)+"%", "YTD":"~+34%" },
    ts:"Reuters via Business Recorder · 4:56 AM ET Wed Dec 30",
  },
  {
    label:"Gold — Near 12-Month Low", val:"$3,544.91", change:"spot +0.10% · 52-wk low $3,533",
    dir:0,
    detail:"Spot gold was $3,544.91 an ounce at 6:00 AM ET, up 0.10% (Yahoo Finance), after losing about 1.4% on Tuesday as the dollar and yields rose (TheStreet Pro). It is less than 1% above its 52-week low of $3,533.11 and about 18% lower than a year ago (Yahoo Finance). Shown as neutral.",
    hist:{ "vs Tue":"+0.10%", "Tue":"about -1.4%", "1M":pct(3544.91,3669)+"%", "1Y":"~-18%" },
    ts:"6:00 AM ET Wed Dec 30",
  },
  {
    label:"Dollar — Near Highest Since March 2025", val:"DXY ~106.8", change:"up ~0.3% Tue · steady today",
    dir:-1,
    detail:"The dollar index traded around 106.8 this morning, near its highest level since March 2025, after rising 0.3% on Tuesday (FXStreet; TheStreet Pro). The euro was near $1.063 and the dollar near 162.7 yen (PiQ Markets). Shown in red: a strong dollar trims the overseas earnings of US companies.",
    hist:{ "Tue":"+0.3%", "Today":"~flat", "EUR":"~$1.063", "USD/JPY":"~162.7" },
    ts:"FXStreet, 2:44 AM ET · PiQ Markets, Wed Dec 30",
  },
  {
    label:"Bitcoin — Near $48,650", val:"$48,653", change:"+0.69%",
    dir:0,
    detail:"Bitcoin was $48,652.68 before the open, up 0.69% (Yahoo Finance, about 7:39 AM ET), after a small loss on Tuesday. Shown as neutral.",
    hist:{ "24h":"+0.69%", "Tue morning":"~$48,300" },
    ts:"About 7:39 AM ET Wed Dec 30",
  },
  {
    label:"Housing — Prices Weaker in October", val:"FHFA -0.6% m/m", change:"exp. -0.1% · Case-Shiller 2.4% y/y",
    dir:0,
    detail:"The FHFA house price index fell 0.6% in October, against a 0.1% drop expected, and its annual gain slowed to 1.5% from 2.6%. The Case-Shiller 20-city index rose 2.4% from a year earlier, as expected, down from 2.6% (Finviz). The national index was up 1.9% (CalculatedRisk). Freddie Mac's 30-year mortgage rate was 7.21% in the week of Dec 24, with the next reading Thursday. The weekly mortgage applications report is not published today; two weeks of data come out together on Jan 6 (Mortgage Bankers Association). Shown as neutral.",
    hist:{ "FHFA y/y":"1.5% (Sep 2.6%)", "CS 20-city":"2.4% (Sep 2.6%)", "30Y mortgage":"7.21%", "MBA apps":"Next Jan 6" },
    ts:"FHFA and S&P, Tue Dec 29, via Finviz, CalculatedRisk · Freddie Mac Dec 24",
  },
  {
    label:"Dallas Fed Services — -3.5", val:"-3.5", change:"prior -2.1 · manufacturing -1.9",
    dir:-1,
    detail:"The Dallas Fed's services index slipped to -3.5 in December from -2.1, and its revenue index fell to 3.0 from 4.5 (Dallas Fed). Its manufacturing index, out on Monday, fell to -1.9 from 6.8. Readings below zero mean more firms report worsening than improving conditions. Shown in red.",
    hist:{ "Services":"-3.5 (Nov -2.1)", "Revenue":"3.0 (Nov 4.5)", "Manufacturing":"-1.9 (Nov 6.8)", "Out":"Dec 28-29" },
    ts:"Dallas Fed · Tue Dec 29, 10:30 AM ET",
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
    label:"Jobless Claims — 181K", val:"181K", change:"next Thu Dec 31 · exp. 185K",
    dir:0,
    detail:"Initial jobless claims were 181,000 for the week ended Dec 19, matching the lowest since May 1969; continuing claims fell to 1.652 million (TheStreet Pro; Labor Department, released Wed Dec 23). The next report is due Thursday, Dec 31, at 8:30 AM ET with a 185,000 consensus (Finviz calendar). Shown as neutral: a tight labor market supports growth but also more hikes.",
    hist:{ "Initial":"181K", "Next exp.":"185K", "Continuing":"1.652M", "4-wk avg":"184.5K" },
    ts:"Labor Department, released Wed Dec 23 · next Dec 31, 8:30 AM ET",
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
      color:C.accent,
      title:"① FED — December Minutes at 2 PM; January Hike ~85%",
      body:"The Fed publishes the minutes of its Dec 8-9 meeting at 2:00 PM ET, the main event of the day. At that meeting it raised rates to 4.00-4.25% and signaled more hikes. Traders put the chance of another increase in January at about 85% (CME FedWatch via Reuters, CNBC and Benzinga). No Fed speakers are scheduled (Finviz; Federal Reserve Board calendar). S&P 500 futures were up 0.15% and Nasdaq-100 futures 0.5% at about 7:39 AM ET, while Dow futures were just above flat (Yahoo Finance).",
    },
    {
      color:C.red,
      title:"② BONDS — 10-Year Near 5.08% After a Weak 7-Year Auction",
      body:"The 10-year Treasury yield was about 5.08% early today, up 1 bp, and the 2-year was unchanged at 4.87% (CNBC via Morningbeat; PreMarket Daily). Tuesday's $44 billion sale of 7-year notes cleared about 1.5 bp above the pre-sale level, the largest gap since December 2023, and drew the lowest bid-to-cover ratio, 2.30, since December 2021. All three note auctions this week showed soft demand (TheStreet Pro). The 10-year touched 5.105% on Tuesday, its highest since early December (Nero Signal).",
    },
    {
      color:C.orange,
      title:"③ TECH — Chips Drag Stocks Down; Gemini Code Theft Lifts Security Names",
      body:"The S&P 500 fell 0.34% on Tuesday and the Nasdaq Composite 0.61%, with chip stocks doing most of the damage (AP; TheStreet Pro). Micron lost 4.5% on worries about Chinese rival CXMT and US export limits (Motley Fool; Benzinga). Alphabet fell about 1.6% after telling the SEC that an attacker copied code from two Gemini AI models. In premarket trading, Okta was up 4.3%, CrowdStrike 3.6% and Palo Alto Networks 3.4% (Yahoo Finance). Broadcom gained 1.1% (Reuters) as The Information reported that it will lend Oracle up to $15.7 billion to buy OpenAI chips (via Invezz).",
    },
    {
      color:C.yellow,
      title:"④ GEOPOLITICS — Trump Says Cuba Talks Go Well; Chip Bill Becomes Law Friday",
      body:"President Trump said Secretary of State Rubio has delivered US terms to Cuba and that talks are going very well, but Cuba's UN ambassador says no talks have taken place since the strikes (Investing.com; Al Jazeera). Cuba has not retaliated militarily (Reuters). The chip export bill is set to become law on Friday, Jan 1, and China has promised countermeasures (Benzinga; Seoul Economic Daily). Last week the US and China agreed to extend their trade truce to July 10, 2027, which is meant to keep China's broad rare earth curbs suspended; formal rules were still to be published (Asia Times).",
    },
    {
      color:C.cyan,
      title:"⑤ COMMODITIES & FX — Oil Falls Over 2% on a Big Stock Build; Dollar Strong",
      body:"WTI was down 2.3% at $77.13 and Brent down 2.3% at $87.36 (Reuters via Business Recorder) after the American Petroleum Institute reported an 8.5 million barrel rise in US crude stocks. That outweighed attacks on Saudi energy sites claimed by the Houthis, a tanker hit at the Jazan refinery, and an Axios report that Trump is considering new operations against Iran (Reuters; APA). The dollar index was near 106.8, close to its highest since March 2025 (FXStreet). Spot gold was $3,544.91, near its 52-week low, and Bitcoin about $48,650 (Yahoo Finance).",
    },
    {
      color:C.green,
      title:"⑥ BACKDROP — Two Sessions Left; S&P Up 8.0% in 2026",
      body:"The S&P 500 closed Tuesday at 7,393.40, up 8.0% for the year (AP). Its 50-day average fell below its 200-day average, a pattern called a death cross, for the first time since April 2025, and the Dow's did too (TheStreet Pro). The index is up about 0.2% so far in the Santa Claus rally window, which runs through Jan 5 (Reuters; Yahoo Finance). Today's data: Chicago PMI at 9:45 AM ET and EIA oil inventories at 10:30 AM ET. No major earnings are due.",
    },
  ];
  return (
    <div style={{ marginTop:20 }}>
      <div style={{ color:C.accent, fontWeight:800, fontSize:15, marginBottom:12 }}>
        🔍 WHAT'S DRIVING MARKETS — Wed Dec 30, 2026 (pre-market)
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
      items:["S&P 7,418.97 · Dow 50,481.92 · Nasdaq 25,090.63 · VIX 15.43","Goods trade deficit: record $162.7B (exp. about $146B)","Dallas Fed manufacturing: -1.9 (prior 6.8)","2Y auction 4.864%, 5Y auction 4.888%; both soft","US strike on Havana; Cuba cut diplomatic ties"] },
    { date:"Tue Dec 29", label:"✅ S&P -0.34% · Dow -0.05% · Nasdaq -0.61%", state:"done",
      items:["S&P 7,393.40 · Dow 50,455.94 · Nasdaq 24,936.33 · VIX 15.55","Case-Shiller 20-city 2.4% y/y (as expected); FHFA -0.6% m/m (exp. -0.1%)","Dallas Fed services: -3.5 (prior -2.1)","$44B 7Y auction: 4.985%, weak demand","WTI $78.93 · Brent $89.37"] },
    { date:"Wed Dec 30", label:"📌 TODAY · FOMC Minutes", state:"current",
      items:["9:45 AM: Chicago PMI, Dec (exp. 56-57, prior 57.4)","10:30 AM: EIA crude inventories (exp. about -0.5M barrels; API showed +8.5M)","2:00 PM: FOMC minutes (Dec 8-9 meeting)","8:30 PM: China official PMIs, Dec (manufacturing exp. 49.5, prior 49.4)"] },
    { date:"Thu Dec 31", label:"🔜 Last Trading Day of 2026", state:"pending",
      items:["8:30 AM: jobless claims (exp. 185K, prior 181K)","12:00 PM: Freddie Mac mortgage rates (prior 7.21%)","2:00 PM: bond market closes early; stocks keep normal hours","4:30 PM: Fed balance sheet"] },
    { date:"Fri Jan 1", label:"🔜 Markets Closed", state:"pending",
      items:["New Year's Day","Chip export bill becomes law without signature"] },
    { date:"Jan 4-8", label:"🔜 First Week of 2027", state:"pending",
      items:["Mon: IonQ joins S&P MidCap 400","Tue 10:00 AM: JOLTS job openings; Santa Claus rally window ends","Wed AMC: Constellation Brands earnings","Fri 8:30 AM: December jobs report"] },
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
      <div style={{ color:C.muted, fontSize:10, marginTop:8 }}>All times ET. Data times and results per the Finviz economic calendar. Chicago PMI forecasts: Yahoo Finance 56, NDFXBonus 56.1, Finviz 56.6, StreetSignal 57. EIA and China PMI forecasts per Reuters polls; China PMI time and early bond close per StreetSignal. JOLTS and jobs report dates per the BLS schedule. Finviz and the Federal Reserve Board calendar list no Fed speakers this week. Weekly mortgage applications, listed for today on some calendars, will not be published until Jan 6 (Mortgage Bankers Association).</div>
    </div>
  );
}

function EarningsRecap() {
  const earns = [
    { co:"MU",    date:"Thu Dec 17 AMC", eps:"Adj $39.93 vs $38.44 ✓",    rev:"$63.61B vs $62.16B ✓",   note:"Q2 guide $68.0B ± $1.5B; fell this week on CXMT competition and export limits.", verdict:"BEAT", stock:"-4.54% Tue Dec 29" },
    { co:"NKE",   date:"Thu Dec 17 AMC", eps:"$0.37 vs $0.38 ✗",          rev:"$11.02B vs $11.10B ✗",   note:"Revenue -11%; Greater China -29%; Converse -27%.", verdict:"MISS", stock:"-6.65% Fri Dec 18" },
    { co:"CCL",   date:"Fri Dec 18 BMO", eps:"Adj $0.24 vs $0.22-0.25",   rev:"$6.46B (record Q4)",      note:"FY26 revenue $27.7B; dividend +33% to $0.20; FY27 adj EPS ~$2.50.", verdict:"SPLIT", stock:"+6.51% Fri Dec 18" },
    { co:"PAYX",  date:"Tue Dec 22 BMO", eps:"Adj $1.30 vs ~$1.27-1.29 ✓", rev:"$1.626B vs ~$1.62-1.64B",  note:"Rev +4%; Mgmt Solutions growth outlook cut to 4-4.5%; PEO/Insurance raised to 8.5-9.5%; adj EPS growth 8-9%.", verdict:"BEAT", stock:"+2.9% midday Dec 22" },
    { co:"KBH",   date:"Tue Dec 22 AMC", eps:"$1.07 vs $1.23 ✗",          rev:"$1.54B vs $1.56B ✗",      note:"Net orders -24% to 1,827; deliveries -10% to 3,240; buyers paused on rates, inflation, geopolitics.", verdict:"MISS", stock:"-3.6% AH Dec 22" },
  ];
  const tonight = ["Today: no major reports","Tonight: no major reports","This week: no large companies","Jan 6 AMC: Constellation Brands","Jan 14: JPMorgan, Citi, Wells Fargo, TSMC","Jan 15: Bank of America"];
  const preopen = ["S&P 500 futures +0.15%","Nasdaq-100 futures +0.5%","Dow futures just above flat","VIX 15.59 (+0.26%)","10Y ~5.08% · 2Y ~4.87%","WTI $77.13 · gold $3,544.91 spot"];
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
        <div style={{ color:C.accent, fontWeight:700, fontSize:12, marginBottom:6 }}>📅 Pre-Market, about 7:39 AM ET (top) · Coming Up (bottom)</div>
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
          No notable earnings are due today (Yahoo Finance). January bank dates are per HeyGoTrade; the Constellation Brands and TSMC dates are per company notices and Investing Muse. Yields are 2:49 AM ET readings, WTI is 4:56 AM ET and gold is 6:00 AM ET. Paychex and KB Home figures are from their Dec 22 releases and 8-Ks; Nike and Carnival figures are from their releases and closing moves.
        </div>
      </div>
    </div>
  );
}

const VIX_ZONES = [
  { range:"< 15",    label:"Complacency",  color:C.green,  desc:"Where the VIX closed Thursday, Dec 24 (14.82), after falling 59% from its Nov 20 close of 35.89, the biggest five-week drop in Cboe data back to 1990 (24/7 Wall St.)." },
  { range:"15–20",   label:"Normal",       color:C.yellow, desc:"CURRENT ZONE (15.59 before the open, up 0.26% from Tuesday's 15.55 close). Also where it closed Dec 18-23 (15.68-17.39) and Dec 28 (15.43)." },
  { range:"20–30",   label:"Elevated",     color:C.orange, desc:"Where VIX closed Dec 11-17 (20.4-25.4) and most of Nov 23-30. Hawkish minutes today, a Chinese response to the chip bill, or new US strikes on Cuba or Iran could put it back here." },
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
            🗓️ WEDNESDAY PRE-MARKET — Fed Minutes at 2 PM · Oil Falls Over 2% · Futures Slightly Higher
          </div>
          <div style={{ color:C.text, fontSize:12, lineHeight:1.9 }}>
            <strong style={{ color:C.cyan }}>Futures (about 7:39 AM ET):</strong> S&P +0.15%, Nasdaq-100 +0.5%, Dow just above flat; VIX 15.59 from 15.55.
            <strong style={{ color:C.accent }}> Fed:</strong> minutes at 2 PM; January hike ~85%; no speakers.
            <strong style={{ color:C.red }}> Bonds:</strong> 10Y near 5.08% after a weak 7-year auction on Tuesday.
            <strong style={{ color:C.orange }}> Tech:</strong> chips fell 1.9% Tuesday; security stocks jump after the Gemini code theft.
            <strong style={{ color:C.yellow }}> Oil:</strong> WTI $77.13, Brent $87.36 after an 8.5M barrel stock build.
            <strong style={{ color:C.panic }}> Today:</strong> Chicago PMI 9:45 AM, EIA oil data 10:30 AM; two sessions left in 2026.
            Gold $3,544.91 spot, DXY ~106.8, Bitcoin ~$48,650.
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
          {CARDS.filter(c => ["S&P 500 — Futures Up 0.15%","Nasdaq — Futures Up 0.5%","Dow Jones — Futures Flat","VIX — Steady Near 15.6","Death Cross — S&P and Dow","Alphabet — Gemini Code Stolen","Cybersecurity Stocks — Jump","Chip Stocks — Slid Tuesday","Micron — Fell 4.5% Tuesday","Oracle & Broadcom — $15.7B Loan","Chip Export Bill — Law on Friday","Rare Earths — Up Again Tuesday","Breadth — More Losers Tuesday","Cuba — Trump Says Talks Go Well","Bitcoin — Near $48,650"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
          <div style={{ color:C.text, fontWeight:700, marginBottom:6 }}>EOY 2026 Scenarios (Updated Wed Dec 30)</div>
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
            Method: Base = latest close ({fmt2(SP_CURRENT)}, Tue Dec 29); Bull/Bear = close × (1 ± VIX/100 × √(days/252)). VIX 15.55, 2 trading days left → ±1.4%. Rounded to the nearest 25. Scenario ranges, not forecasts.
          </div>
        </div>
        <EarningsRecap />
      </div>
    );
    if (tab === 2) return (
      <div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
          {CARDS.filter(c => ["10Y Yield — Near 5.08%","2Y Yield — 4.87%","7-Year Auction — Weak Demand","Fed Funds Rate — 4.00-4.25%","Fed Speakers — None Scheduled","PCE — Core 3.4%, 3-Year High","Dollar — Near Highest Since March 2025","BoJ — 1.50%","ECB — Hiked to 2.75%","BoE — Held 4.00%, 5-4 Vote"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
        </div>
        <div style={{ background:C.card, borderRadius:10, padding:16, marginTop:20 }}>
          <div style={{ color:C.text, fontWeight:700, marginBottom:12 }}>Yield Curve (Tue Dec 29)</div>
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
            Treasury par yields for Tuesday, Dec 29 (via centralbank.watch). Early today the 10-year traded near 5.08% and the 2-year near 4.87%.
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
          {CARDS.filter(c => ["Trade Deficit — Record $162.7B","Dallas Fed Services — -3.5","Housing — Prices Weaker in October","PCE — Core 3.4%, 3-Year High","GDP & Durables — Mixed","Jobless Claims — 181K","Consumer Confidence — 92.2","CPI — November In Line","NFP — Nov -6K, Big Miss","Gold — Near 12-Month Low","Crude Oil (WTI) — $77.13","Gulf — Tanker Hit at Saudi Refinery"].includes(c.label)).map((c,i) => <Card key={i} card={c} />)}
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
            <strong style={{ color:C.yellow }}> Current VIX: {cur.vix.toFixed(2)}</strong> — pre-market reading at about 7:39 AM ET Wednesday, Dec 30. The last official close was 15.55 on Tuesday, Dec 29. Normal zone.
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
              <strong style={{ color:C.cyan }}>Recent official closes:</strong> 25.40 Tue Dec 15; 20.38 Thu Dec 17; 17.39 Fri Dec 18; 17.00 Mon Dec 21; 17.35 Tue Dec 22; 15.68 Wed Dec 23; 14.82 Thu Dec 24; 15.43 Mon Dec 28; 15.55 Tue Dec 29 (some earlier HISTORY rows are pre-market snapshots and can differ).<br/>
              <strong style={{ color:C.green }}>Now:</strong> 15.59 pre-market, almost unchanged.<br/>
              <strong style={{ color:C.yellow }}>Ahead:</strong> two sessions to year-end, with FOMC minutes today at 2 PM.<br/>
              <strong style={{ color:C.panic }}>Risk:</strong> hawkish minutes, new US strikes on Cuba or Iran, or a Chinese response to the chip bill → back toward 20.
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
              ⚖️ Futures: S&P +0.15% · Nasdaq-100 +0.5% · Dow flat · VIX 15.59 · 10Y ~5.08% · WTI $77.13 · Gold $3,544.91
            </div>
            <div style={{ color:C.cyan, fontSize:12, marginTop:2 }}>
              Open 9:30 AM ET · Chicago PMI 9:45 AM · EIA oil data 10:30 AM · FOMC minutes 2 PM
            </div>
            <div style={{ color:C.yellow, fontSize:13, fontWeight:700, marginTop:4 }}>
              🕐 Wed Dec 30, 2026 · Pre-market — as of about 7:39 AM ET (last close Tue Dec 29)
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div style={{ display:"flex", gap:10, overflowX:"auto", marginBottom:20, paddingBottom:4 }}>
          {[
            { l:"S&P 500 fut", v:"+0.15%", c:"pre-market", neg:false },
            { l:"Nasdaq-100 fut", v:"+0.5%",c:"pre-market", neg:false },
            { l:"Dow fut",     v:"~flat",c:"just above flat", neg:null },
            { l:"S&P 500 (Tue)", v:"7,393.40", c:"-0.34%", neg:true },
            { l:"Nasdaq (Tue)", v:"24,936.33", c:"-0.61%", neg:true },
            { l:"Dow (Tue)", v:"50,455.94", c:"-0.05%", neg:true },
            { l:"Russell 2000 (Tue)", v:"2,686.33", c:"-0.22%", neg:true },
            { l:"VIX (pre-mkt)",  v:"15.59",    c:"+0.26%",      neg:true },
            { l:"Fed Funds",  v:"4.00-4.25%", c:"Jan hike ~85%",  neg:true  },
            { l:"2Y",         v:"~4.87%",   c:"unchanged",        neg:null },
            { l:"10Y",        v:"~5.08%",   c:"~+1 bp",           neg:true  },
            { l:"30Y mortgage", v:"7.21%",  c:"+6 bp (Freddie Mac)", neg:true },
            { l:"Core PCE (Nov)", v:"3.4%",  c:"3-year high",     neg:true },
            { l:"CPI (Nov)",  v:"3.7%",     c:"core 2.9% · in line", neg:null },
            { l:"DXY",        v:"~106.8",   c:"near high since Mar 2025", neg:true },
            { l:"Gold (spot)", v:"$3,544.91", c:"+0.10%",         neg:null },
            { l:"WTI Oil (Feb)", v:"$77.13", c:"-2.3%",           neg:false },
            { l:"Brent (Feb)", v:"$87.36",  c:"-2.3%",            neg:false },
            { l:"Bitcoin",    v:"$48,653",  c:"+0.69%",           neg:null  },
            { l:"NVDA (Tue)", v:"$140.11",  c:"-1.2%",            neg:true },
            { l:"MU (Tue)",  v:"$712.35",   c:"-4.54%",           neg:true },
            { l:"OKTA (pre-mkt)", v:"+4.3%",   c:"security stocks up", neg:false },
            { l:"GOOGL (pre-mkt)",  v:"~-0.5%",   c:"Gemini code theft", neg:true },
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
          Sources (Dec 29-30, 2026): Yahoo Finance (futures, VIX and Bitcoin at about 7:39 AM ET; gold at 6:00 AM ET; security stocks), AP (Tuesday closes), Reuters, also via Business Recorder and Investing.com (futures, premarket movers, oil, Saudi attacks, polls) · CNBC via Morningbeat, PreMarket Daily, Benzinga, Nero Signal (yields, Fed odds) · TheStreet Pro, The Company Chronicle, Stock Titan, Motley Fool (Tuesday session, auction, averages) · Alphabet Form 8-K · Finviz, Federal Reserve Board, BLS, StreetSignal, NDFXBonus, HeyGoTrade (calendar, Fed speakers, earnings) · centralbank.watch (yield curve) · ABC News, Al Jazeera, Investing.com (Cuba) · Gulf News, APA citing Axios (Gulf, Iran) · Seoul Economic Daily, Asia Times (China) · Invezz, The Deep Dive (Oracle loan) · FXStreet, PiQ Markets (dollar) · CalculatedRisk (home prices) · Dallas Fed · Freddie Mac PMMS, Mortgage Bankers Association (mortgages) · BEA, BLS, Census, Conference Board, Labor Department (earlier releases, dates on cards).
          Tuesday Dec 29 close: S&P 7,393.40 / Nasdaq 24,936.33 / Dow 50,455.94 / Russell 2000 2,686.33 / VIX 15.55 / WTI February $78.93 / Brent $89.37.
          2026 starting levels (Dec 31, 2025 closes): S&P 500 6,845.50 · Dow 48,063.29 · Nasdaq Composite 23,241.99.
          "Wed Dec 30 ◀" HISTORY row is a pre-market snapshot: sp and nq (Nasdaq Composite) are Tuesday's closes moved by the futures change at about 7:39 AM ET, and dj is moved by the 0.08% premarket gain in the Dow-tracking fund DIA [est]; VIX is from the same time, yields are 2:49 AM ET readings, WTI is 4:56 AM ET and gold is 6:00 AM ET spot. Earlier weekday "◀" rows were also pre-market snapshots and may differ from official closes; "Sat"/"Sun" rows hold the last trading day's closes. No rows were added for Dec 25-26. fedF in 2026 rows records the top of the target range: 3.75 until the Sep 16 hike, 4.00 after it, and 4.25 from the Dec 9 hike (earlier years use range midpoints). On cards, 1M compares with the "Sat Nov 28" row (Fri Nov 27 closes). YTD figures for the S&P, Dow and Nasdaq compare with the Dec 31, 2025 close.
          Colors show market impact for equities: green = supportive, red = headwind, yellow = neutral or mixed. Index cards are colored by the futures direction for today's open.
          [est] = estimated. Not investment advice.
        </div>
      </div>
    </div>
  );
}
