/* =========================================================
   YyY — content: icon objects, portfolio data, content windows
   ★ 실제 내용은 아래 DATA 객체만 수정하면 됩니다.
   ========================================================= */

/* ---------- Object-photo style icons (inline SVG stand-ins; replace `img` with a photo path if you like) ---------- */
const OBJ = {
  clef: `<svg viewBox="0 0 64 64"><ellipse cx="33" cy="57.5" rx="12" ry="2.4" fill="#F2F2F2"/><path d="M1054 2250C1068 2248 1082 2245 1092 2242C1096 2241 1100 2240 1101 2240C1102 2240 1104 2239 1106 2238C1109 2237 1111 2236 1112 2236C1116 2236 1143 2223 1154 2216C1184 2197 1206 2174 1222 2143C1225 2136 1228 2130 1228 2130C1228 2129 1229 2127 1230 2125C1231 2123 1232 2120 1232 2119C1232 2118 1233 2116 1234 2114C1235 2111 1236 2109 1236 2107C1236 2106 1237 2102 1238 2099C1243 2080 1245 2057 1245 2025C1244 2009 1243 2000 1242 1993C1241 1987 1240 1981 1240 1979C1240 1977 1239 1972 1238 1968C1237 1963 1236 1958 1236 1957C1236 1956 1235 1951 1234 1946C1232 1936 1229 1921 1227 1912C1226 1905 1224 1898 1222 1886C1221 1882 1220 1875 1219 1872C1218 1869 1218 1865 1217 1862C1217 1860 1216 1856 1215 1852C1214 1848 1213 1841 1212 1836C1211 1830 1209 1821 1208 1815C1207 1809 1206 1803 1205 1801C1204 1799 1204 1796 1204 1795C1204 1793 1203 1788 1202 1783C1198 1763 1196 1751 1196 1746C1196 1746 1199 1744 1202 1742C1206 1740 1211 1738 1214 1736C1216 1734 1221 1732 1224 1730C1228 1728 1231 1726 1232 1725C1233 1725 1234 1724 1234 1724C1235 1724 1239 1721 1245 1717C1283 1691 1317 1657 1340 1622C1345 1613 1358 1587 1361 1578C1368 1559 1373 1545 1375 1531C1376 1528 1377 1522 1378 1518C1381 1499 1382 1445 1378 1427C1378 1422 1377 1416 1376 1414C1375 1403 1367 1370 1362 1358C1358 1348 1356 1342 1354 1338C1353 1336 1352 1334 1352 1333C1351 1332 1351 1331 1350 1330C1349 1329 1348 1327 1348 1325C1347 1323 1346 1321 1345 1320C1345 1319 1343 1316 1341 1313C1330 1294 1316 1275 1300 1258C1290 1248 1263 1226 1259 1224C1258 1224 1255 1222 1252 1220C1249 1218 1242 1214 1236 1212C1221 1204 1217 1202 1205 1199C1176 1190 1165 1188 1136 1187C1124 1187 1107 1187 1099 1188C1082 1189 1081 1189 1080 1179C1079 1175 1078 1170 1078 1166C1077 1163 1076 1160 1076 1159C1076 1157 1075 1152 1074 1147C1072 1138 1069 1124 1067 1114C1066 1111 1065 1104 1064 1098C1063 1092 1061 1083 1060 1078C1059 1074 1058 1067 1057 1064C1056 1060 1055 1054 1054 1049C1053 1044 1051 1036 1050 1030C1049 1024 1047 1016 1046 1011C1045 1006 1044 1000 1043 998C1043 993 1042 994 1063 971C1095 935 1111 915 1131 884C1133 881 1137 875 1139 872C1141 869 1145 862 1148 856C1152 851 1155 846 1155 845C1157 843 1167 824 1167 823C1167 823 1171 815 1176 806C1180 796 1184 788 1184 787C1184 787 1185 785 1185 784C1189 776 1196 759 1196 758C1196 757 1197 755 1197 754C1199 750 1207 727 1208 723C1208 721 1209 718 1210 716C1211 715 1212 711 1213 708C1214 701 1216 695 1218 687C1219 684 1220 679 1220 678C1220 676 1221 673 1221 672C1222 670 1223 666 1223 663C1224 660 1225 655 1225 652C1226 650 1227 645 1227 642C1228 639 1229 632 1230 626C1234 605 1236 563 1236 541C1234 502 1226 448 1214 408C1213 405 1212 401 1212 400C1212 400 1211 396 1210 393C1209 389 1207 383 1206 380C1205 376 1203 371 1203 370C1202 368 1201 364 1200 360C1196 346 1190 331 1186 321C1185 319 1184 316 1184 316C1184 314 1180 305 1177 300C1177 298 1176 297 1176 296C1176 294 1161 263 1155 253C1147 240 1144 235 1137 226C1131 218 1120 208 1119 208C1118 208 1116 207 1113 206C1103 201 1091 206 1066 224C1050 237 1027 263 1016 281C1001 308 993 323 985 342C984 346 982 350 981 352C981 353 980 355 980 356C980 357 979 359 979 360C977 364 974 373 972 378C972 380 970 384 970 386C969 389 967 395 966 398C965 402 963 408 962 412C961 415 960 419 960 420C960 421 959 425 958 428C957 432 956 437 955 440C955 442 954 447 953 450C952 454 951 460 950 465C949 469 948 474 948 476C948 478 947 483 946 488C945 493 944 500 944 504C943 508 942 516 942 520C941 525 940 540 939 554C938 574 938 582 939 612C940 630 942 650 943 656C943 662 944 669 944 671C944 673 945 682 946 690C947 697 948 707 949 711C951 725 952 734 954 741C954 746 956 753 957 758C960 778 967 811 970 822C972 828 973 835 971 837C971 837 957 851 941 867C925 883 904 905 894 915C885 926 876 935 875 936C874 937 869 942 864 948C859 954 851 962 848 966C844 970 839 976 836 978C834 981 831 984 830 986C776 1047 744 1092 717 1144C713 1151 710 1159 709 1160C709 1161 707 1164 706 1166C702 1175 700 1180 698 1184C697 1186 696 1188 696 1189C696 1190 695 1192 694 1194C693 1196 692 1199 692 1200C692 1200 691 1203 690 1205C688 1209 685 1216 682 1227C681 1231 679 1236 678 1239C677 1243 675 1251 673 1260C672 1263 671 1268 670 1271C670 1274 669 1279 668 1283C668 1287 666 1295 666 1300C663 1320 662 1346 663 1373C664 1386 665 1399 665 1403C666 1414 668 1424 670 1434C673 1450 674 1454 676 1463C677 1468 679 1474 679 1477C680 1480 681 1484 682 1485C682 1486 684 1492 685 1496C687 1501 689 1508 690 1510C691 1512 692 1516 693 1518C694 1520 695 1524 696 1526C697 1528 699 1533 700 1536C704 1545 717 1573 723 1582C726 1587 728 1591 728 1591C728 1592 747 1620 757 1632C772 1651 784 1664 802 1680C827 1704 864 1728 894 1742C900 1746 907 1749 909 1750C911 1751 913 1752 914 1752C915 1752 917 1753 918 1753C923 1755 930 1758 936 1760C938 1760 941 1761 942 1762C945 1763 959 1767 965 1768C968 1769 972 1769 973 1770C975 1770 980 1771 985 1772C990 1773 997 1774 1002 1775C1009 1776 1017 1776 1050 1776C1087 1776 1092 1776 1104 1774C1129 1770 1135 1769 1145 1766C1152 1764 1155 1764 1157 1765C1157 1766 1158 1769 1159 1773C1160 1779 1161 1784 1166 1808C1169 1823 1172 1835 1173 1840C1173 1843 1174 1848 1175 1850C1175 1852 1176 1857 1177 1860C1180 1873 1180 1876 1182 1883C1183 1887 1184 1891 1184 1893C1184 1894 1185 1898 1185 1901C1186 1903 1188 1910 1189 1914C1191 1929 1193 1935 1194 1942C1203 1977 1206 2005 1205 2045C1204 2066 1202 2078 1198 2092C1197 2095 1196 2098 1196 2099C1196 2100 1195 2102 1194 2104C1193 2107 1192 2109 1192 2110C1192 2111 1184 2127 1179 2135C1168 2152 1145 2175 1129 2184C1127 2185 1124 2187 1122 2188C1121 2189 1118 2190 1117 2191C1116 2192 1111 2194 1106 2196C1102 2198 1097 2200 1096 2200C1095 2200 1093 2201 1090 2202C1088 2203 1086 2204 1085 2204C1084 2204 1081 2205 1077 2206C1064 2210 1053 2212 1030 2212C1012 2212 1006 2211 1000 2210C974 2204 961 2198 950 2187C944 2182 941 2178 939 2173C934 2163 935 2163 946 2162C974 2162 994 2154 1016 2137C1025 2130 1033 2122 1038 2114C1041 2110 1048 2096 1048 2094C1048 2093 1049 2092 1050 2090C1052 2085 1055 2064 1055 2052C1055 2040 1052 2022 1049 2016C1049 2015 1048 2013 1048 2012C1048 2008 1038 1990 1030 1979C1015 1959 993 1944 971 1939C950 1933 925 1934 908 1942C892 1949 886 1953 874 1963C859 1975 842 1999 835 2016C832 2024 828 2038 826 2045C824 2054 823 2086 825 2094C825 2096 826 2101 827 2104C828 2112 832 2123 834 2128C834 2129 836 2133 838 2137C839 2141 841 2145 842 2146C843 2148 844 2149 844 2150C844 2151 857 2170 864 2179C879 2198 903 2217 926 2228C930 2230 936 2233 938 2234C940 2235 943 2236 944 2236C945 2236 946 2237 948 2237C949 2239 953 2240 965 2243C967 2244 972 2245 976 2246C979 2247 984 2248 986 2248C987 2248 991 2248 994 2249C1009 2252 1033 2252 1054 2250ZM1026 1736C1019 1736 1011 1735 1008 1734C1005 1734 999 1733 994 1732C989 1731 983 1730 980 1730C978 1729 973 1728 970 1727C963 1725 947 1721 936 1717C919 1710 895 1699 880 1689C850 1671 818 1641 800 1615C798 1612 795 1608 793 1605C775 1580 758 1538 753 1508C752 1504 751 1497 750 1492C746 1473 746 1413 751 1398C751 1395 752 1391 752 1390C752 1386 756 1368 760 1353C762 1346 762 1345 765 1336C766 1333 768 1329 768 1327C769 1325 770 1322 770 1320C771 1319 772 1317 772 1316C772 1315 773 1314 773 1312C774 1311 776 1307 778 1303C782 1293 792 1273 799 1260C805 1248 808 1244 818 1229C821 1224 824 1220 824 1219C824 1219 825 1218 825 1217C826 1216 829 1213 832 1209C836 1202 850 1183 860 1172C890 1136 955 1070 998 1033C1008 1024 1011 1023 1012 1028C1012 1030 1013 1035 1014 1040C1015 1045 1016 1051 1017 1054C1018 1062 1019 1068 1022 1080C1026 1099 1030 1119 1031 1127C1032 1131 1033 1137 1034 1141C1035 1145 1036 1150 1036 1151C1036 1152 1037 1157 1038 1162C1042 1179 1044 1190 1045 1194L1045 1199L1039 1202C1009 1216 997 1223 972 1245C938 1274 906 1321 894 1360C890 1374 888 1380 888 1384C887 1386 886 1391 885 1395C884 1401 884 1408 884 1429C884 1452 884 1457 886 1465C887 1471 888 1476 888 1478C888 1480 889 1483 890 1486C891 1489 892 1493 893 1496C893 1498 895 1503 896 1506C898 1510 899 1515 900 1516C901 1520 908 1534 915 1546C921 1556 935 1574 945 1585C953 1594 975 1613 981 1616C983 1617 987 1620 990 1622C994 1624 998 1627 1000 1628C1003 1629 1005 1630 1006 1631C1013 1635 1026 1641 1034 1643C1042 1645 1052 1638 1052 1631C1052 1627 1047 1621 1041 1618C1032 1613 1016 1604 1012 1601C1009 1599 1006 1597 1004 1595C992 1588 970 1561 963 1546C957 1534 956 1531 956 1529C956 1528 955 1524 954 1521C952 1515 952 1512 952 1492C952 1473 952 1469 954 1460C958 1444 961 1436 968 1422C980 1396 1007 1366 1030 1351C1036 1347 1048 1340 1049 1340C1049 1340 1051 1339 1052 1338C1057 1336 1068 1332 1069 1332C1072 1332 1073 1334 1075 1348C1076 1351 1077 1358 1078 1362C1079 1366 1080 1371 1080 1372C1080 1373 1081 1379 1082 1384C1083 1389 1085 1397 1086 1402C1087 1407 1088 1413 1088 1414C1088 1415 1089 1420 1090 1425C1092 1433 1093 1437 1095 1450C1096 1453 1097 1460 1098 1464C1100 1476 1102 1484 1103 1490C1105 1498 1108 1515 1110 1524C1112 1533 1113 1539 1115 1552C1116 1555 1117 1561 1118 1565C1119 1569 1120 1573 1120 1575C1120 1577 1121 1582 1122 1586C1123 1590 1124 1594 1124 1596C1124 1597 1125 1602 1126 1607C1127 1612 1129 1620 1130 1626C1131 1632 1133 1639 1134 1643C1134 1647 1136 1653 1136 1658C1139 1672 1140 1678 1142 1686C1143 1691 1144 1697 1144 1700C1145 1703 1146 1706 1146 1707C1148 1710 1149 1721 1148 1722C1146 1725 1130 1730 1106 1734C1096 1736 1089 1736 1066 1736C1050 1737 1032 1736 1026 1736ZM1187 1706C1186 1704 1185 1701 1184 1697C1184 1694 1183 1690 1183 1688C1182 1686 1179 1671 1177 1658C1176 1655 1175 1650 1174 1647C1174 1644 1172 1638 1171 1634C1169 1619 1168 1615 1166 1606C1165 1601 1164 1597 1164 1596C1164 1594 1163 1590 1162 1585C1158 1569 1156 1558 1156 1556C1156 1555 1155 1550 1154 1546C1153 1542 1152 1536 1151 1532C1149 1519 1147 1510 1146 1504C1145 1501 1144 1496 1143 1493C1143 1490 1142 1485 1141 1482C1140 1479 1139 1472 1138 1466C1137 1461 1135 1453 1134 1448C1133 1443 1132 1438 1132 1437C1132 1436 1131 1431 1130 1427C1129 1423 1128 1417 1127 1413C1124 1399 1122 1387 1121 1383C1121 1381 1120 1376 1119 1372C1116 1355 1115 1349 1114 1344C1111 1337 1111 1330 1112 1328C1114 1326 1114 1326 1131 1327C1140 1328 1149 1330 1152 1330C1154 1331 1157 1332 1158 1332C1162 1332 1184 1340 1194 1344C1220 1357 1242 1375 1260 1398C1264 1403 1268 1408 1268 1409C1269 1410 1270 1413 1272 1415C1279 1426 1289 1448 1293 1462C1299 1481 1300 1485 1302 1508C1305 1532 1299 1569 1290 1593C1285 1605 1279 1618 1275 1626C1271 1633 1269 1636 1262 1646C1248 1666 1219 1693 1201 1703C1200 1704 1197 1706 1195 1707C1190 1710 1188 1710 1187 1706ZM1005 800C1005 799 1004 796 1003 792C1003 789 1002 785 1001 782C999 775 995 750 993 738C992 734 991 726 990 721C990 716 988 701 987 688C986 669 986 660 987 642C988 629 989 614 990 608C990 603 991 596 992 594C992 590 995 575 997 565C999 554 1000 551 1002 544C1003 541 1004 537 1004 536C1004 534 1005 532 1006 530C1007 527 1008 525 1008 523C1008 522 1009 519 1010 517C1011 514 1012 512 1012 510C1012 509 1013 507 1014 504C1015 502 1016 500 1016 499C1016 498 1017 496 1017 494C1018 493 1020 489 1022 485C1029 466 1039 449 1055 426C1060 419 1075 403 1084 398C1099 387 1116 380 1128 380C1134 380 1136 381 1145 384C1152 388 1155 390 1163 396C1169 402 1173 407 1175 412C1189 438 1191 473 1181 529C1178 540 1174 555 1169 571C1167 576 1165 581 1165 584C1164 586 1162 589 1162 590C1161 592 1160 594 1160 595C1160 596 1159 598 1158 600C1157 602 1155 606 1154 608C1149 621 1133 650 1130 655C1129 657 1128 658 1128 658C1128 660 1105 694 1092 711C1075 734 1061 749 1034 776C1012 798 1007 802 1005 800Z" fill="#000" fill-rule="evenodd" transform="translate(7.061 0.017) scale(0.02443)"/></svg>`,
  pencil: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="55" rx="23" ry="3" fill="#F2F2F2"/>
   <g transform="rotate(-36 32 32)"><rect x="1" y="27.5" width="6" height="9" rx="2" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="6" y="27" width="6" height="10" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M7.5 27v10M10 27v10" stroke="#000" stroke-width="1"/>
   <rect x="12" y="27" width="32" height="10" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M12 30.4h32M12 33.6h32" stroke="#000" stroke-width="1"/>
   <path d="M44 27 L57 32 L44 37 Z" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M44 27 L57 32 L44 32 Z" fill="#fff" stroke="#000" stroke-width="1"/><path d="M53.2 30.5 L57 32 L53.2 33.5Z" fill="#000"/></g></svg>`,
  stamp: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="55" rx="22" ry="3.2" fill="#F2F2F2"/><circle cx="32" cy="13" r="9" fill="#F2F2F2" stroke="#000" stroke-width="1"/><path d="M28 20h8l2 12H26z" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <rect x="13" y="31" width="38" height="14" rx="1.5" fill="#000"/><rect x="13" y="31" width="38" height="2" fill="#fff" stroke="#000" stroke-width="1"/><rect x="15" y="45" width="34" height="5" fill="#000"/><rect x="15" y="49" width="34" height="1.5" fill="#000"/></svg>`,
  vhs: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="54" rx="26" ry="3" fill="#F2F2F2"/><rect x="5" y="15" width="54" height="36" rx="2" fill="#000"/><rect x="5" y="15" width="54" height="1.5" fill="#fff" stroke="#000" stroke-width="1"/>
   <rect x="11" y="19" width="42" height="9" fill="#fff" stroke="#000" stroke-width="1"/><path d="M14 22h22M14 25h14" stroke="#000" stroke-width="1"/><text x="51" y="26" font-size="5" text-anchor="end" font-family="SUITE" font-weight="700" fill="#000">YyY</text>
   <rect x="17" y="31" width="30" height="13" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="25" cy="37.5" r="4.5" fill="#000" stroke="#000" stroke-width="1"/><circle cx="39" cy="37.5" r="4.5" fill="#000" stroke="#000" stroke-width="1"/><circle cx="25" cy="37.5" r="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="39" cy="37.5" r="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/></svg>`,
  brush: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="54" rx="24" ry="2.8" fill="#F2F2F2"/>
   <g transform="rotate(-34 32 32)"><rect x="0" y="29" width="40" height="8" rx="4" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="5" y="30.5" width="22" height="1.4" rx=".7" fill="#fff" stroke="#000" stroke-width="1"/><rect x="11" y="31.5" width="12" height="3.5" rx="1.75" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <path d="M39 31h9v4h-9z" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="47" y="29.5" width="15" height="7" rx="3.5" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <g fill="#fff" stroke="#000" stroke-width="1"><rect x="48.5" y="21.5" width="2.4" height="8.5"/><rect x="51.5" y="21" width="2.4" height="9"/><rect x="54.5" y="21.5" width="2.4" height="8.5"/><rect x="57.5" y="22.5" width="2.4" height="7.5"/></g>
   <g fill="#F2F2F2"><rect x="50" y="23" width="1.2" height="7"/><rect x="56" y="23" width="1.2" height="7"/></g></g></svg>`,
  polaroid: `<svg viewBox="0 0 64 64">
   <ellipse cx="33" cy="56" rx="22" ry="3" fill="#F2F2F2"/>
   <g transform="rotate(9 34 30)"><rect x="17" y="7" width="34" height="41" fill="#fff" stroke="#000" stroke-width="1"/><rect x="20" y="10" width="28" height="27" fill="#F2F2F2" stroke="#000" stroke-width="1"/></g>
   <g transform="rotate(-7 30 32)"><rect x="12" y="11" width="34" height="41" fill="#fff" stroke="#000" stroke-width="1"/><rect x="15" y="14" width="28" height="27" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="35" cy="21" r="4" fill="#fff" stroke="#000" stroke-width="1"/><path d="M15 41 L24 30 L30 36 L35 31 L43 41Z" fill="#000"/><rect x="18" y="45" width="14" height="1.3" fill="#F2F2F2" stroke="#000" stroke-width="1"/></g></svg>`,
  console: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="58" rx="19" ry="2.8" fill="#F2F2F2"/><path d="M14 6a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v46a6 6 0 0 1-6 6H17a3 3 0 0 1-3-3z" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <rect x="18" y="8" width="28" height="23" rx="2" fill="#000"/><rect x="22" y="11" width="20" height="16" fill="#F2F2F2" stroke="#000" stroke-width="1"/><g fill="#000"><rect x="25" y="20" width="3" height="3"/><rect x="28" y="17" width="3" height="3"/><rect x="31" y="20" width="3" height="3"/><rect x="35" y="14" width="3" height="3"/></g>
   <path d="M21 41h4v-4h4v4h4v4h-4v4h-4v-4h-4z" fill="#000"/><circle cx="44" cy="41" r="3" fill="#000"/><circle cx="38" cy="45" r="3" fill="#000"/><g stroke="#000" stroke-width="1.2" stroke-linecap="round"><path d="M27 52l3-1M33 52l3-1"/><path d="M41 55l5-3M43 56l5-3"/></g></svg>`,
  radio: `<svg viewBox="0 0 64 64">
   <ellipse cx="32" cy="55" rx="26" ry="3" fill="#F2F2F2"/><path d="M44 19 L57 2" stroke="#000" stroke-width="1.6" stroke-linecap="round"/><circle cx="57" cy="2.5" r="1.4" fill="#000"/>
   <path d="M20 19 Q32 9 44 19" fill="none" stroke="#000" stroke-width="2"/><rect x="5" y="18" width="54" height="34" rx="4" fill="#F2F2F2" stroke="#000" stroke-width="1"/>
   <circle cx="21" cy="35" r="11" fill="#000"/><circle cx="21" cy="35" r="10" fill="#000"/><rect x="37" y="23" width="17" height="9" fill="#fff" stroke="#000" stroke-width="1"/><path d="M39 28h13" stroke="#000" stroke-width="1"/><path d="M46 24v7" stroke="#000" stroke-width="1"/>
   <circle cx="41" cy="42" r="4.2" fill="#000"/><circle cx="51" cy="42" r="4.2" fill="#000"/><circle cx="40" cy="40.6" r="1" fill="#F2F2F2" stroke="#000" stroke-width="1"/><circle cx="50" cy="40.6" r="1" fill="#F2F2F2" stroke="#000" stroke-width="1"/></svg>`,
  notebook: `<svg viewBox="0 0 64 64"><ellipse cx="33" cy="57" rx="20" ry="3" fill="#F2F2F2"/><g transform="rotate(-7 32 32)">
   <rect x="16" y="11" width="35" height="44" rx="2" fill="#F2F2F2" stroke="#000" stroke-width="1"/><rect x="13" y="8" width="35" height="44" rx="2" fill="#fff" stroke="#000" stroke-width="1"/>
   <path d="M19 21h23M19 27h23M19 33h23M19 39h15" stroke="#000" stroke-width="1"/><path d="M36 41.5c1.4-1.9 4.2-1.2 4.2.9 0 1.8-2.4 3.1-4.2 4.4-1.8-1.3-4.2-2.6-4.2-4.4 0-2.1 2.8-2.8 4.2-.9z" fill="#000" transform="translate(13 9) scale(.8)"/>
   <g fill="#fff" stroke="#000" stroke-width="1"><circle cx="19" cy="8" r="2.3"/><circle cx="25" cy="8" r="2.3"/><circle cx="31" cy="8" r="2.3"/><circle cx="37" cy="8" r="2.3"/><circle cx="43" cy="8" r="2.3"/></g></g></svg>`
};

/* ---------- Monochrome generative plates (thumbnail placeholders) ---------- */
function plate(seed, label = '') {
  const k = seed % 6, s = seed * 37;
  const g = [];
  if (k === 0) g.push(`<rect width="400" height="300" fill="#F2F2F2"/><text x="200" y="232" font-size="250" text-anchor="middle" font-family="'Relationship of Melodrame',serif" fill="#000">${'YyRAMO'[seed % 6]}</text>`);
  if (k === 1) { g.push('<rect width="400" height="300" fill="#fff"/>'); for (let i = 0; i < 11; i++) for (let j = 0; j < 8; j++) g.push(`<circle cx="${30 + i * 34}" cy="${32 + j * 34}" r="${(i * 7 + j * 3 + s) % 9 === 0 ? 14 : 4}" fill="#000"/>`); }
  if (k === 2) { g.push('<rect width="400" height="300" fill="#fff"/>'); let y = 12; for (let i = 0; y < 300; i++) { const h = 2 + ((i * 13 + s) % 18); g.push(`<rect x="0" y="${y}" width="400" height="${h}" fill="#000"/>`); y += h + 6 + (i % 4) * 3; } }
  if (k === 3) g.push(`<rect width="400" height="300" fill="#000"/><text x="200" y="165" font-size="44" text-anchor="middle" font-family="SUITE" fill="#fff">${esc(KAO[seed % KAO.length])}</text>`);
  if (k === 4) { g.push('<rect width="400" height="300" fill="#F2F2F2"/>'); for (let r = 140; r > 4; r -= 12) g.push(`<circle cx="${200 + (s % 40) - 20}" cy="150" r="${r}" fill="none" stroke="#000" stroke-width="${1 + (r % 3)}"/>`); }
  if (k === 5) { g.push('<rect width="400" height="300" fill="#000"/>'); for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) if ((i + j + seed) % 3 === 0) g.push(`<rect x="${i * 50}" y="${j * 50}" width="50" height="50" fill="${(i * j + s) % 7 ? '#F2F2F2' : '#3E33ED'}"/>`); }
  if (label) g.push(`<text x="14" y="288" font-size="11" font-family="SUITE" letter-spacing="1" fill="${k === 3 || k === 5 ? '#fff' : '#000'}">${esc(label)}</text>`);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">${g.join('')}</svg>`;
}

/* ---------- DATA (샘플 — 실제 프로젝트로 교체하세요) ---------- */
const DATA = {
  graphic: [
    { title: 'Quiet Objects', year: 2026, cat: 'Poster', desc: '일상 사물의 실루엣을 흑백 그리드 위에 배치한 포스터 시리즈.' },
    { title: 'Small Faces', year: 2026, cat: 'Typography', desc: '특수문자만으로 표정을 조합한 카오모지 타이포그래피 실험.' },
    { title: 'Y Index', year: 2025, cat: 'Editorial', desc: '알파벳 Y를 주제로 한 소책자. 판형과 여백의 리듬을 탐구.' },
    { title: 'Grey Matter', year: 2025, cat: 'Book design', desc: '회색 단계만으로 구성한 표지 디자인과 내지 시스템.' },
    { title: 'Room Tone', year: 2024, cat: 'Exhibition', desc: '소리 없는 방의 소리를 시각화한 전시 그래픽.' },
    { title: 'Soft Error', year: 2024, cat: 'Poster', desc: '오류 메시지의 문법을 빌려온 행사 포스터.' }
  ],
  branding: [
    { name: 'Brand A', year: 2026, desc: '' },
    { name: 'Brand B', year: 2025, desc: '' },
    { name: 'Brand C', year: 2024, desc: '' }
  ],
  brandSections: ['Brand identity', 'Logo', 'Visual system', 'Packaging', 'Mockups'],
  motion: [
    // src: 'media/film.mp4' 처럼 영상 파일 경로, yt: 'https://youtu.be/...' 처럼 링크를 넣으면 연결됩니다.
    { title: 'Coseio Snail Girl', year: '', desc: '', src: 'media/motion-01.mp4', thumb: 'img/motion-01.jpg', yt: '' },
    { title: 'Motion 02', year: 2025, desc: '', src: '', yt: '' },
    { title: 'Motion 03', year: 2024, desc: '', src: '', yt: '' }
  ],
  about: {
    photo: '', nameEn: 'Yoo Hyunkyung', name: 'yyy',
    intro: '귀엽고 재미있는 디자인을 좋아합니다.',
    interests: ['Graphic', 'Typography'],
    skills: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'Figma'],
    education: ['가천대학교 시각디자인과 재학중'],
    contact: { email: 'salmonnn717@gmail.com', instagram: 'yyy.71o' }
  },
  archive: [
    // [제목, 크기, 이미지 경로] — 이미지가 있으면 사진이, 없으면 패턴이 표시됩니다
    ['All About Lily Chou-Chou', 'w2 h2', 'img/archive-01.jpg'], ['scrap', ''], ['type specimen', 'h2'], ['found photo', ''], ['ticket', ''],
    ['texture', 'w2'], ['receipt', ''], ['sketch', 'w2 h2'], ['memo', ''], ['label', ''], ['window', 'w2'], ['tape', '']
  ]
};

/* ---------- Initial windows ---------- */
/* ---------- Green apple: one 4×3 sprite sheet (img/apple-sprite.webp), 12 bite frames ---------- */
const APPLE = { f: clamp(+sess.get('yyy.apple', 0) || 0, 0, 11), N: 12 };
const applePos = f => `${(f % 4) * 100 / 3}% ${Math.floor(f / 4) * 50}%`;
const appleEl = () => `<div class="apl" role="img" aria-label="green apple, bite ${APPLE.f + 1} of 12" style="background-position:${applePos(APPLE.f)}"></div>`;
document.head.insertAdjacentHTML('beforeend', `<style>
.apl{width:100%;aspect-ratio:344/320;background:url('img/apple-sprite.webp') 0 0/400% 300% no-repeat;will-change:transform}
.apl.chomp{animation:chomp .28s cubic-bezier(.3,1.4,.5,1)}
@keyframes chomp{0%{transform:scale(1)}30%{transform:scale(.9) rotate(-4deg);filter:brightness(1.06)}100%{transform:scale(1) rotate(0)}}
.ic .im .apl{width:64px}
.ic.sel .im .apl{outline:1px dotted var(--k);outline-offset:3px}
</style>`);
function biteApple(x, y) {
  const reset = APPLE.f >= APPLE.N - 1;
  APPLE.f = reset ? 0 : APPLE.f + 1;
  sess.set('yyy.apple', APPLE.f);
  $$('.apl').forEach(el => {
    el.classList.remove('chomp'); void el.offsetWidth; el.classList.add('chomp');
    el.style.backgroundPosition = applePos(APPLE.f);
    el.setAttribute('aria-label', `green apple, bite ${APPLE.f + 1} of 12`);
  });
  SND.tone(reset ? 660 : 260 + APPLE.f * 45, .06, 'triangle', .05, reset ? 1.5 : .7);
  const msg = reset ? 'a new apple appears ( ᵔ ᴗ ᵔ )' : APPLE.f === APPLE.N - 1 ? 'only the core left (ᴗ˳ᴗ)' : pick(['crunch.', 'crunch crunch.', 'munch.', 'nom.']);
  if (x != null) { const t = document.createElement('div'); t.className = 'pop'; t.style.cssText = `position:fixed;left:${x}px;top:${y - 10}px;z-index:99999;font-size:11px;font-family:var(--ui)`; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1400); }
}
function openImage(intro) {
  const P = intro ? introPoint() : null;
  openWin('image', {
    title: 'apple.jpg', w: 236, noMax: true, resizable: false, silent: true,
    x: R => P ? P.x : R.width * .6, y: R => P ? P.y : R.height * .08,
    render(wc) {
      wc.innerHTML = `<div style="aspect-ratio:1;display:grid;place-items:center;background:var(--w);position:relative;cursor:pointer" id="appleBox">
        <div style="width:70%" id="appleImg">${appleEl()}</div></div>`;
      $('#appleBox', wc).onclick = e => biteApple(e.clientX, e.clientY);
    }
  });
}
/* =========================================================
   INTRO POPUPS — separate component (not WM windows)
   No title bar, no drag, no min/max, no taskbar tab. Close (X) only.
   Layout is measured from the reference frame (1472 × 718 desktop units)
   and scaled uniformly with --k so the composition stays identical.
   ========================================================= */
/* Composition from the 1656 × 885 reference desktop: three objects in a staggered row
   between the left icon column and the right icons — WELCOME (low), HOW TO USE (high), apple.jpg (middle).
   Popups keep their designed size (never shrink below 1×); only the gaps and positions flex. */
const INTRO = {
  size: { welcome: [360, 170], howto: [480, 0], apple: [236, 262] },   // howto height follows its content
  top: { welcome: .385, howto: .175, apple: .31 },                       // fraction of desktop height
  gaps: [34, 131, 42, 104]                                               // left / welcome→howto / howto→apple / right, as ratios
};
function introPlan() {
  const W = innerWidth, H = innerHeight - 42;
  const L = 200, R = W - 120;                     // keep clear of the left icon columns and the right icons
  const aw = INTRO.size.apple[0], ah = INTRO.size.apple[1];
  let s = clamp(Math.min(W / 1656, H / 885), 1, 1.2);
  const row = INTRO.size.welcome[0] + INTRO.size.howto[0];
  if (R - L - (row * s + aw) >= 0) {
    // wide: staggered row — WELCOME (low) · HOW TO USE (high) · apple.jpg (middle)
    const ww = INTRO.size.welcome[0] * s, hw = INTRO.size.howto[0] * s, free = R - L - (ww + hw + aw), g = INTRO.gaps, gs = g.reduce((x, y) => x + y, 0);
    const gap = i => free * g[i] / gs;
    const wx = L + gap(0), hx = wx + ww + gap(1), ax = hx + hw + gap(2);
    return { s, W, H, mode: 'row',
      welcome: { x: wx, y: H * INTRO.top.welcome, w: ww, h: INTRO.size.welcome[1] * s },
      howto: { x: hx, y: H * INTRO.top.howto, w: hw },
      apple: { x: ax, y: H * INTRO.top.apple } };
  }
  // medium: apple.jpg top-left, WELCOME under it, HOW TO USE on the right — nothing overlaps, kaomoji stays clear
  s = clamp((R - L - 28) / row, .8, 1);
  const ww = INTRO.size.welcome[0] * s, wh = INTRO.size.welcome[1] * s, hw = INTRO.size.howto[0] * s, hh = 330 * s;
  const ch = $('#chara'), charTop = ch ? ch.getBoundingClientRect().top : H;
  const ax = L + 8, ay = 10;
  const wx = L, wy = Math.min(Math.max(H * .4, ay + ah + 14), H - wh - 12);
  const hx = Math.max(wx + ww + 28, R - hw), hy = Math.max(10, Math.min(H * .175, charTop - hh - 14));
  return { s, W, H, mode: 'stack2',
    welcome: { x: wx, y: wy, w: ww, h: wh },
    howto: { x: hx, y: hy, w: hw },
    apple: { x: ax, y: ay } };
}
document.head.insertAdjacentHTML('beforeend', `<style>
#intro{position:absolute;inset:0;pointer-events:none}
.ipop{position:absolute;pointer-events:auto;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;background:#fff;border:1px solid #000;box-sizing:border-box;animation:ipIn .28s ease-out both}
.ipop.drag{cursor:grabbing}
#intro.stack .ipop{cursor:auto;touch-action:auto}
.ipop .ix{cursor:pointer}
.ipop.out{animation:ipOut .18s ease-in forwards}
@keyframes ipIn{from{opacity:0;transform:translateY(8px)}}
@keyframes ipOut{to{opacity:0;transform:translateY(4px)}}
.ipop .ix{position:absolute;width:calc(26px*var(--k));height:calc(26px*var(--k));display:grid;place-items:center}
.ipop .ix svg{width:calc(15px*var(--k));height:calc(15px*var(--k));stroke:#000;stroke-width:1.4;fill:none}
.ipop .ix:hover svg{stroke-width:2}
.ip-w .ix{right:calc(10px*var(--k));top:calc(10px*var(--k))}
.ip-h .ix{right:calc(12px*var(--k));top:calc(12px*var(--k))}
.ip-w{display:grid;place-items:center}
.ip-w p{margin:0;font:400 calc(38px*var(--k))/1 var(--serif);letter-spacing:-.005em;white-space:nowrap}
.ip-h{display:flex;flex-direction:column;padding:calc(30px*var(--k)) calc(38px*var(--k)) calc(26px*var(--k))}
.ip-h h2{margin:0 0 calc(22px*var(--k));text-align:center;font:400 calc(22px*var(--k))/1.2 var(--serif)}
.ip-h .en{margin:0 0 calc(20px*var(--k));font:400 calc(13.5px*var(--k))/calc(20px*var(--k)) var(--ui);letter-spacing:.012em;text-align:justify;text-align-last:left}
.ip-h .ko{margin:0;font:400 calc(13px*var(--k))/calc(21px*var(--k)) var(--kr);letter-spacing:-.02em;text-align:justify;text-align-last:left;word-break:keep-all}
.ip-h img{display:block;margin:calc(24px*var(--k)) auto 0;height:calc(17px*var(--k));width:auto}
#intro.stack .ipop{position:relative;left:auto!important;top:auto!important;width:auto!important;height:auto!important;margin:12px}
#intro.stack{overflow:auto;pointer-events:auto;display:flex;flex-direction:column}
#intro.stack .ip-w{padding:44px 20px}
#intro.stack .ip-w p{white-space:normal;text-align:center}
#intro.stack:empty{pointer-events:none}
#intro.stack .ip-h img{margin-top:calc(34px*var(--k))}
#intro.stack .ip-h .en,#intro.stack .ip-h .ko{text-align:left}
</style>`);
const XSVG = '<svg viewBox="0 0 22 22"><path d="M1 1l20 20M21 1L1 21"/></svg>';
function introLayer() {
  let L = $('#intro');
  if (!L) { L = document.createElement('div'); L.id = 'intro'; $('#wins').prepend(L); }
  return L;
}
function layoutIntro() {
  const L = $('#intro'); if (!L) return;
  const P = introPlan(), stack = P.W < 760;
  L.classList.toggle('stack', stack);
  L.style.setProperty('--k', (stack ? 1 : P.s).toFixed(4));
  $$('.ipop', L).forEach(el => {
    const r = P[el.dataset.id];
    el.style.width = r.w + 'px'; el.style.height = r.h ? r.h + 'px' : 'auto';
    if (el.dataset.moved && !stack) { el.style.left = clamp(parseFloat(el.style.left), -r.w + 80, P.W - 60) + 'px'; el.style.top = clamp(parseFloat(el.style.top), 0, P.H - 40) + 'px'; }
    else { el.style.left = r.x + 'px'; el.style.top = r.y + 'px'; }
  });
  L.style.pointerEvents = stack && L.children.length ? 'auto' : '';
}
function openIntro(id) {
  const L = introLayer();
  const ex = $(`.ipop[data-id="${id}"]`, L);
  if (ex) { ex.style.zIndex = ++WM.z; return; }
  const el = document.createElement('section');
  el.className = 'ipop ' + (id === 'welcome' ? 'ip-w' : 'ip-h'); el.dataset.id = id;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', id === 'welcome' ? 'Welcome' : 'How to use');
  el.innerHTML = id === 'welcome'
    ? `<p>Welcome to YyY website :)</p><button class="ix" aria-label="닫기">${XSVG}</button>`
    : `<button class="ix" aria-label="닫기">${XSVG}</button><h2>&lt; HOW TO USE &gt;</h2>
       <p class="en">Click the desktop icons to explore different rooms, open windows, and discover what's inside. You can drag the windows around, minimize or close them, and switch between open tabs using the taskbar. Feel free to explore, play around, and make yourself at home!</p>
       <p class="ko">바탕화면의 아이콘을 클릭해 다양한 공간을 둘러보세요. 창은 드래그해서 자유롭게 이동할 수 있고, 최소화하거나 닫을 수도 있어요. 작업 표시줄에서 열려 있는 창을 전환할 수도 있답니다. 이것저것 눌러보고 자유롭게 구경해 보세요!</p>
       <img src="img/logo.png" alt="YyY">`;
  el.style.zIndex = ++WM.z;
  el.addEventListener('pointerdown', e => {
    el.style.zIndex = ++WM.z;
    if (e.button !== 0 || e.target.closest('.ix') || $('#intro').classList.contains('stack')) return;
    const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop, R = deskRect();
    let moved = false; el.setPointerCapture(e.pointerId);
    const mv = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3) return;
      moved = true; el.classList.add('drag'); el.dataset.moved = 1;
      el.style.left = clamp(ox + ev.clientX - sx, -el.offsetWidth + 80, R.width - 60) + 'px';
      el.style.top = clamp(oy + ev.clientY - sy, 0, R.height - 40) + 'px';
    };
    const up = () => { el.classList.remove('drag'); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
  $('.ix', el).onclick = () => closeIntro(id);
  if (id === 'welcome' && $('.ipop[data-id="howto"]', L)) L.insertBefore(el, L.firstChild); else L.appendChild(el);
  layoutIntro();
}
function closeIntro(id) {
  const el = $(`#intro .ipop[data-id="${id}"]`); if (!el) return;
  SND.close(); el.classList.add('out');
  setTimeout(() => { el.remove(); layoutIntro(); }, 180);
}
function introPoint() {
  const P = introPlan();
  return P.W < 760 ? { x: P.W - 250, y: 12 } : P.apple;
}
function openIntros() { openIntro('welcome'); openIntro('howto'); if (innerWidth >= 760) openImage(true); }
addEventListener('resize', layoutIntro);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || WM.active && activeRec()) return;
  const top = $$('#intro .ipop').sort((a, b) => +b.style.zIndex - +a.style.zIndex)[0];
  if (top) closeIntro(top.dataset.id);
});

/* ---------- Shared styles for content windows ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
.ch{padding:20px 22px 14px;border-bottom:1px solid var(--k);display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}
.ch .ttl{font-size:40px}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:1px;background:var(--k);border-bottom:1px solid var(--k)}
.card{background:var(--w);text-align:left;display:grid;align-content:start}
.card .th{aspect-ratio:4/3;overflow:hidden;border-bottom:1px solid var(--lg);transition:filter .2s}
.card:hover .th{outline:2px solid #3E33ED;outline-offset:-2px}
.card .mt{padding:10px 12px 14px;display:grid;gap:3px}
.card .mt b{font:400 21px/1.1 var(--serif)}
.card .mt .r{display:flex;justify-content:space-between;font:600 10px var(--ui);letter-spacing:.08em;color:var(--dg)}
.card .mt p{margin:2px 0 0;font-size:12.5px;color:var(--dg)}
.mo{display:flex;flex-direction:column;height:100%;min-height:0}
.mo .ch{flex:none}
.mo .scr{flex:1 1 auto;min-height:180px;position:relative;background:#000;color:#fff;border-bottom:1px solid var(--k);overflow:hidden}
.mo .scr video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}
.mo .scr .empty{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;padding:20px;text-align:center}
.mstrip{flex:none;display:flex;background:var(--w);overflow-x:auto;scroll-snap-type:x proximity}
.mstrip .card{flex:0 0 220px;scroll-snap-align:start;border-right:1px solid var(--k)}
.mstrip .card .th{position:relative;aspect-ratio:16/9}
.mstrip .card .th img{width:100%;height:100%;object-fit:cover;display:block}
.mstrip .card .pl{position:absolute;inset:0;display:grid;place-items:center}
.mstrip .card.on{outline:2px solid var(--k);outline-offset:-2px}
.mstrip .card.on .th{filter:none}
.split{display:grid;grid-template-columns:180px 1fr;height:100%}
.side{border-right:1px solid var(--k);display:flex;flex-direction:column}
.side button{text-align:left;padding:12px 14px;border-bottom:1px solid var(--lg);display:grid;gap:2px}
.side button b{font:400 22px/1 var(--serif)}.side button small{font:600 10px var(--ui);letter-spacing:.08em;color:var(--mg)}
.side button.on{background:var(--k);color:var(--w)}
.plates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:0 20px 24px}
.plates figure{margin:0;display:grid;gap:6px}
.plates .pl{aspect-ratio:4/3;border:1px solid var(--k);overflow:hidden}
.plates figcaption{font:700 10px var(--ui);letter-spacing:.1em}
.plates figure:first-child{grid-column:1/-1}.plates figure:first-child .pl{aspect-ratio:16/7}
.meta{display:grid;grid-template-columns:90px 1fr;font-size:12px;border-top:1px solid var(--k)}
.meta dt,.meta dd{margin:0;padding:6px 0;border-bottom:1px solid var(--lg)}
.meta dt{font:700 10px/21px var(--ui);letter-spacing:.1em;color:var(--mg)}
.arch{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:92px;gap:10px;padding:18px 20px 24px;grid-auto-flow:dense;background:var(--ow)}
.arch button{position:relative;border:1px solid var(--k);overflow:hidden;background:var(--w);transition:transform .2s}
.arch button:hover{transform:rotate(-1deg) scale(1.02);z-index:2}
.arch .w2{grid-column:span 2}.arch .h2{grid-row:span 2}
.arch .cap{position:absolute;left:0;bottom:0;background:var(--w);font:600 9.5px var(--ui);letter-spacing:.08em;padding:2px 6px;border-top:1px solid var(--k);border-right:1px solid var(--k)}
.arch .tape{position:absolute;top:-4px;left:50%;width:46px;height:14px;background:#F2F2F2;border:1px solid #000;transform:translateX(-50%) rotate(-4deg)}
@media(max-width:640px){.split{grid-template-columns:1fr}.side{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--k)}.side button{flex:none}.arch{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style>`);

/* ---------- GRAPHIC ---------- */
function openGraphic() {
  openWin('graphic', {
    title: 'GRAPHIC', w: 760, h: 560,
    render(wc) {
      wc.innerHTML = `<div class="ch"><div><h2 class="ttl">Graphic</h2></div></div>
        <div class="gal">${DATA.graphic.map((p, i) => `<button class="card" data-i="${i}"><div class="th">${plate(i)}</div>
        <div class="mt"><div class="r"><span>${esc(p.cat)}</span><span>${p.year}</span></div><b>${esc(p.title)}</b><p class="kr">${esc(p.desc)}</p></div></button>`).join('')}</div>`;
      $$('.card', wc).forEach(b => b.onclick = () => openProject(+b.dataset.i));
    }
  });
}
function openProject(i) {
  const p = DATA.graphic[i];
  openWin('proj' + i, {
    title: p.title.toUpperCase() + '.prj', w: 560, h: 600,
    render(wc) {
      wc.innerHTML = `<div style="border-bottom:1px solid var(--k);aspect-ratio:16/10">${plate(i)}</div>
        <div style="padding:20px 22px 8px"><h2 class="ttl">${esc(p.title)}</h2>
        <p class="kr" style="font-size:13px;margin:12px 0 16px">${esc(p.desc)}</p>
        <dl class="meta"><dt>YEAR</dt><dd>${p.year}</dd><dt>CATEGORY</dt><dd>${esc(p.cat)}</dd>${p.role ? `<dt>ROLE</dt><dd>${esc(p.role)}</dd>` : ''}${p.tools ? `<dt>TOOLS</dt><dd>${esc(p.tools)}</dd>` : ''}</dl></div>
        <div class="plates" style="padding-top:12px"><figure><div class="pl">${plate(i + 2)}</div></figure><figure><div class="pl">${plate(i + 3)}</div></figure><figure><div class="pl">${plate(i + 4)}</div></figure></div>`;
    }
  });
}

/* ---------- BRANDING ---------- */
function openBranding() {
  openWin('branding', {
    title: 'BRANDING', w: 780, h: 560,
    render(wc) {
      wc.innerHTML = `<div class="split"><div class="side">${DATA.branding.map((b, i) => `<button data-i="${i}"><small>${b.year}</small><b>${esc(b.name)}</b></button>`).join('')}</div><div class="bd" style="overflow:auto"></div></div>`;
      const show = i => {
        const b = DATA.branding[i];
        $$('.side button', wc).forEach(x => x.classList.toggle('on', +x.dataset.i === i));
        $('.bd', wc).innerHTML = `<div style="padding:20px 20px 16px"><h2 class="ttl">${esc(b.name)}</h2>
          ${b.desc ? `<p class="kr" style="font-size:13px;margin:10px 0 0;max-width:520px">${esc(b.desc)}</p>` : ''}</div>
          <div class="plates">${DATA.brandSections.map((s, j) => `<figure><div class="pl">${plate(i * 5 + j + 1)}</div><figcaption>${String(j + 1).padStart(2, '0')} ${esc(s.toUpperCase())}</figcaption></figure>`).join('')}</div>`;
        $('.bd', wc).scrollTop = 0;
      };
      $$('.side button', wc).forEach(x => x.onclick = () => show(+x.dataset.i));
      show(0);
    }
  });
}

/* ---------- MOTION ---------- */
function openMotion() {
  openWin('motion', {
    title: 'MOTION', w: 720, h: 700, minW: 360, minH: 360,
    render(wc, api) {
      let objUrl = null;
      api.onClose(() => objUrl && URL.revokeObjectURL(objUrl));
      // column layout: title / stage (takes the free height) / one row of works that scrolls sideways
      wc.style.overflow = 'hidden';
      wc.innerHTML = `<div class="mo">
        <div class="ch"><div><h2 class="ttl">Motion</h2></div></div>
        <div class="scr"></div>
        <div class="mstrip">${DATA.motion.map((m, i) => `<button class="card" data-i="${i}"><div class="th">${m.thumb ? `<img src="${esc(m.thumb)}" alt="">` : plate(i + 3)}<span class="pl"><svg width="34" height="34" viewBox="0 0 38 38"><circle cx="19" cy="19" r="18" fill="#fff" stroke="#000"/><path d="M15 12l11 7-11 7z"/></svg></span></div>
        <div class="mt"><div class="r"><span>VIDEO</span><span>${esc(m.year)}</span></div><b>${esc(m.title)}</b>${m.desc ? `<p class="kr">${esc(m.desc)}</p>` : ''}</div></button>`).join('')}</div></div>`;
      const scr = $('.scr', wc);
      const vid = (attrs, src) => `<video controls playsinline ${attrs}${src ? ` src="${esc(src)}"` : ''}></video>`;
      const play = i => {
        const m = DATA.motion[i];
        $$('.card', wc).forEach(c => c.classList.toggle('on', +c.dataset.i === i));
        if (m.src) { scr.innerHTML = vid(`preload="metadata"${m.thumb ? ` poster="${esc(m.thumb)}"` : ''}`, m.src); $('video', scr).onerror = () => fallback(m); return; }
        fallback(m);
      };
      const fallback = m => {
        scr.innerHTML = `<div class="empty">
          <div style="font:30px var(--mono)">(・_・;)</div>
          <div class="kr" style="font-size:13px;color:#F2F2F2">${esc(m.title)} — 아직 등록된 영상이 없어요.</div>
          ${m.yt ? `<a href="${esc(m.yt)}" target="_blank" rel="noopener" style="color:#fff;font:600 11px var(--ui)">YOUTUBE에서 보기 ↗</a>` : ''}
          <label class="btn" style="background:#000;color:#fff;border-color:#fff;cursor:pointer">로컬 영상으로 미리보기<input type="file" accept="video/*" hidden></label></div>`;
        $('input', scr).onchange = e => {
          const f = e.target.files[0]; if (!f) return;
          if (objUrl) URL.revokeObjectURL(objUrl); objUrl = URL.createObjectURL(f);
          scr.innerHTML = vid('autoplay'); $('video', scr).src = objUrl;
        };
      };
      $$('.card', wc).forEach(c => c.onclick = () => play(+c.dataset.i));
      play(0);
    }
  });
}

/* ---------- ABOUT ME ---------- */
function openAbout() {
  const A = DATA.about, ph = (v, t) => v ? esc(v) : `<span class="ph">${t}</span>`;
  const list = (a, t) => a.length ? a.map(x => `<li>${esc(x)}</li>`).join('') : `<li class="ph">${t}</li>`;
  openWin('about', {
    title: 'ABOUT ME', w: 600, h: 600,
    render(wc) {
      wc.innerHTML = `<div style="display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr);gap:22px;padding:22px">
        <div style="display:grid;gap:8px;align-content:start"><div style="aspect-ratio:3/4;border:1px dashed var(--k);display:grid;place-items:center;background:var(--ow)"><div style="text-align:center"><div style="font:26px var(--mono)">( ᵔ ᴗ ᵔ )</div><div class="note" style="margin-top:6px">profile.jpg</div></div></div>
          <span class="note">프로필 이미지 자리</span></div>
        <div><p class="eyebrow" style="margin:0 0 6px">ABOUT ME</p><h2 class="ttl" style="font-size:38px">${A.nameEn ? esc(A.nameEn) : '<span class="ph">Your Name</span>'}</h2>
          <p class="kr" style="margin:4px 0 14px;font-size:15px;font-weight:600">${ph(A.name, '이름')}</p>
          <p class="kr" style="margin:0 0 18px;font-size:13px">${ph(A.intro, '짧은 자기소개를 입력하세요. 어떤 디자인을 좋아하고, 무엇을 만들고 싶은지 2–3문장으로.')}</p>
          <dl class="meta"><dt>INTERESTS</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.interests, '디자인 관심 분야')}</ul></dd>
          <dt>SKILLS</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.skills, '툴 / 스킬')}</ul></dd>
          <dt>EDUCATION</dt><dd><ul style="margin:0;padding:0;list-style:none" class="kr">${list(A.education, '학력')}</ul></dd>
          <dt>CONTACT</dt><dd class="kr">${ph(A.contact.email, 'email')}<br>${A.contact.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(A.contact.instagram)}/" target="_blank" rel="noopener" style="color:inherit">${esc(A.contact.instagram)}</a>` : ph('', 'instagram')}</dd></dl>
          <div class="robot" style="margin-top:22px;border:1px solid var(--k);display:flex;align-items:center;gap:12px;padding:10px 12px;max-width:290px;background:var(--ow)">
            <button class="rb" aria-label="I'm not a robot" style="width:22px;height:22px;border:1px solid var(--k);background:var(--w);display:grid;place-items:center;flex:none"></button>
            <span class="rt" style="font:600 12px var(--ui)">I'm not a robot</span><span style="margin-left:auto;font:9px var(--mono);color:var(--mg);text-align:right">yyyCAPTCHA<br>privacy · terms</span></div>
        </div></div>`;
      let st = 0;
      const rb = $('.rb', wc), rt = $('.rt', wc);
      rb.onclick = () => {
        if (st === 3) return;
        rb.innerHTML = '<span style="width:12px;height:12px;border:2px solid var(--k);border-right-color:transparent;border-radius:50%;animation:spin .6s linear infinite"></span>';
        setTimeout(() => {
          if (st === 0) { rb.innerHTML = '✓'; rt.textContent = 'hmm… are you sure? (¬_¬ )'; st = 1; setTimeout(() => { rb.innerHTML = ''; st = 2; rt.textContent = 'please verify again, human.'; }, 1300); }
          else { rb.innerHTML = '✓'; rt.textContent = 'verified human ( ᵔ ᴗ ᵔ )'; st = 3; SND.tone(990, .08, 'triangle', .06, 1.4); }
        }, 700);
      };
      if (wc.clientWidth < 460) wc.firstElementChild.style.gridTemplateColumns = '1fr';
    }
  });
}

/* ---------- ARCHIVE ---------- */
function openArchive() {
  openWin('archive', {
    title: 'ARCHIVE', w: 780, h: 580,
    render(wc) {
      wc.innerHTML = `<div class="ch"><div><h2 class="ttl">Archive</h2></div></div>
        <div class="arch">${DATA.archive.map(([c, sz, src], i) => `<button class="${sz}" data-i="${i}">${src ? `<img src="${esc(src)}" alt="${esc(c)}" style="width:100%;height:100%;object-fit:cover;display:block">` : plate(i * 7 + 1)}${i % 4 === 1 ? '<span class="tape"></span>' : ''}<span class="cap">${String(i + 1).padStart(2, '0')} ${esc(c.toUpperCase())}</span></button>`).join('')}</div>`;
      $$('.arch button', wc).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, [c, , src] = DATA.archive[i];
        openWin('arc' + i, { title: src ? c : 'scrap_' + String(i + 1).padStart(2, '0') + '.jpg', w: src ? 560 : 420, render(w2) { w2.innerHTML = src ? `<img src="${esc(src)}" alt="${esc(c)}" style="width:100%;height:auto;display:block">` : `<div style="aspect-ratio:4/3">${plate(i * 7 + 1)}</div>`; } });
      });
    }
  });
}

