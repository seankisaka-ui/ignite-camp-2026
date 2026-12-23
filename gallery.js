(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Older phone browsers can't lay out the scroll scenes, so they get the still version of the page.
  const modern = !!window.CSS && CSS.supports("translate", "1px") && CSS.supports("height", "1svh") && CSS.supports("overflow", "clip");
  // index.html?still opens a light version with no movement or blur, for phones that struggle.
  const still = new URLSearchParams(location.search).has("still");
  if (still) root.classList.add("still");
  const animate = modern && !reduced.matches && !still;
  if (animate) root.classList.add("motion");
  // On a slow connection the opening is already on screen by now, so don't hide it again to animate it.
  const late = performance.now() > 2500;
  if (late) root.classList.add("late");
  // If setup ever fails, drop back to the still version instead of leaving blank sections.
  let ready = false;
  addEventListener("error", () => { if (!ready) root.classList.remove("motion"); });
  reduced.addEventListener("change", () => location.reload());

  /* ---------- Photos and albums ---------- */

  const dayOne = [
    337, 339, 341, 342, 343, 344, 346, 348, 349, 350, 351, 352, 353, 364, 375, 377,
    382, 411, 412, 413, 414, 415, 416, 417, 418, 422, 426, 433, 434, 444, 445, 453,
    454, 455, 456, 457, 458, 460, 461, 463, 466, 468, 472, 476, 477, 478, 481, 482,
    495, 496, 497, 498, 499, 500, 501, 502, 504, 505, 506, 507, 508, 515, 516, 517,
    518, 520, 521, 524, 525, 533, 536, 537, 538, 539, 540, 541, 543, 544, 545, 546,
    547, 550, 551, 553,
  ];
  const dayTwo = [567, 568, 576, 577, 579, 580, 595, 598, 599, 601, 602, 603, 606, 609, 610, 616, 629, 630, 633, 635, 636, 638, 639, 653, 665, 671, 672, 673, 674, 675, 676, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 695, 696, 702, 703, 704, 708, 710, 719, 724, 725, 727, 728, 735, 736, 738, 739, 740, 741, 742, 749, 750, 754, 762, 763, 765, 766, 767, 768, 769, 770, 771, 772];
  const dayThree = [
    876, 877, 878, 888, 892, 905, 906, 907, 908, 909, 910, 915, 916, 917, 918, 930,
    937, 939, 940, 941, 942, 943, 944, 945, 946, 947, 948, 950, 951, 952, 956, 964,
    968, 969, 972, 973, 974, 975, 977, 984, 985, 993, 994, 996, 997, 998, 999, 1005,
    1006, 1009, 1016, 1017, 1021, 1022, 1023, 1024, 1044, 1045, 1046, 1047, 1048, 1049, 1051, 1053,
    1054, 1055, 1057, 1058, 1059, 1063, 1064, 1068, 1069, 1070, 1071, 1072, 1073, 1094, 1099, 1100,
    1101, 1102, 1103, 1104, 1106, 1110, 1128, 1133, 1134, 1138, 1139, 1140, 1142, 1180, 1181, 1192,
    1193, 1194, 1195, 1199, 1200, 1206, 1207, 1208, 1209, 1210, 1211, 1212, 1213, 1218, 1219, 1220,
    1221, 1222, 1225, 1227, 1242, 1243, 1244, 1245, 1246, 1258, 1259, 1260, 1266, 1274, 1276, 1291,
    1292, 1293, 1297, 1298, 1299, 1300, 1301, 1302, 1303, 1307, 1312, 1314, 1315, 1316, 1317, 1318,
    1319, 1331, 1332, 1333, 1334, 1341, 1343, 1352, 1353, 1354, 1356,
  ];
  const dayFour = [
    1358, 1359, 1360, 1361, 1362, 1363, 1364, 1365, 1366, 1367, 1370, 1372, 1373, 1374, 1375, 1376,
    1385, 1391, 1394, 1395, 1396, 1397, 1398, 1399, 1401, 1406, 1407, 1408, 1409, 1410, 1411, 1412,
    1413, 1414, 1415, 1416, 1417, 1418, 1419, 1420, 1421, 1422, 1423, 1424, 1425, 1426, 1427, 1428,
    1430, 1431, 1432, 1433, 1437, 1438, 1439, 1440, 1441, 1443, 1444, 1452, 1453, 1456, 1459, 1461,
    1462, 1463, 1464, 1465, 1466, 1467, 1470, 1472, 1475, 1476, 1477, 1478, 1479, 1480, 1485, 1486,
    1487, 1489, 1490, 1491, 1492, 1493, 1495, 1496, 1497, 1498, 1499, 1500, 1501, 1502, 1503, 1504,
    1505, 1506, 1507, 1515, 1516, 1517, 1518, 1519, 1521, 1522, 1523, 1524, 1525, 1527, 1528, 1529,
    1530, 1533, 1534, 1535, 1536, 1537, 1538, 1540, 1541, 1542, 1543, 1544, 1546, 1547, 1548, 1549,
    1550, 1551, 1552, 1554, 1555, 1557, 1559, 1561, 1562, 1563, 1571, 1597, 1608, 1736,
  ];
  const dayFive = [
    1724, 1725, 1726, 1729, 1737, 1738, 1739, 1744, 1745, 1747, 1748, 1750, 1751, 1753, 1757, 1760,
    1761, 1762, 1764, 1766, 1767, 1768, 1770, 1774, 1776, 1779, 1780, 1781, 1782, 1783, 1785, 1786,
    1787, 1788, 1794, 1796, 1801, 1804, 1810, 1811, 1817, 1818, 1821, 1822, 1823, 1824, 1825, 1826,
    1827, 1828, 1833, 1834, 1837, 1838, 1839, 1840, 1845, 1848, 1850, 1859, 1860, 1862, 1864, 1865,
    1868, 1869, 1876, 1879, 1891, 1896, 1897, 1899, 1900, 1901, 1902, 1903, 1904, 1906, 1907, 1908,
    1909, 1910, 1911, 1912, 1913, 1914, 1916, 1917, 1918, 1920, 1921, 1924, 1925, 1926, 1928, 1929,
    1930, 1934, 1935, 1936, 1937, 1938, 1939, 1943, 1944, 1945, 1946, 1947, 1948, 1949, 1952, 1953,
    1954, 1955, 1956, 1957, 1958, 1960, 1961, 1965, 1966, 1967, 1968, 1969, 1970, 1972, 1979, 1984,
    1988, 1989, 1990, 1991, 1992, 1993, 1994, 1999, 2000, 2001, 2002, 2003, 2005, 2010, 2013, 2014,
    2016, 2017, 2022, 2024, 2026, 2028, 2038, 2042, 2049, 2050, 2051, 2052, 2053, 2057, 2058, 2065,
    2066, 2067, 2068, 2071, 2072, 2077, 2078, 2079, 2080, 2081, 2082, 2083, 2084, 2087, 2088, 2089,
    2090, 2091, 2097, 2098, 2102, 2103, 2105, 2106, 2107, 2108, 2109, 2111, 2113, 2114, 2115, 2124,
    2125, 2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134, 2136, 2138, 2141, 2143, 2144, 2146,
    2148, 2149, 2150, 2151, 2152, 2153, 2154, 2155, 2156, 2157, 2158, 2159, 2160, 2161, 2162, 2163,
    2164, 2165, 2166, 2167, 2168, 2169, 2170, 2171, 2172, 2174, 2175, 2176, 2177, 2178, 2179, 2180,
    2181, 2182, 2185, 2187, 2188, 2189, 2190, 2191, 2195, 2197, 2198, 2199, 2200, 2201, 2206, 2211,
    2213, 2214, 2215, 2216, 2217, 2218, 2220, 2221, 2222, 2223, 2224, 2227, 2228, 2230, 2233, 2235,
    2236, 2239, 2240, 2241, 2243,
  ];
  // The week of camp. To publish a new day, fill its ids and cover here.
  // Steps, file names and the cover tile are written up in README.md.
  // Day 1 is also split into activity albums below. Later days each
  // become one album, and the albums button follows the newest day.
  const days = [
    { key: "day-one", name: "Day 1", week: "Sunday", date: 13, cover: 353, ids: dayOne },
    { key: "day-two", name: "Day 2", week: "Monday", date: 14, cover: 653, ids: dayTwo },
    { key: "day-three", name: "Day 3", week: "Tuesday", date: 15, cover: 876, ids: dayThree },
    { key: "day-four", name: "Day 4", week: "Wednesday", date: 16, cover: 1358, ids: dayFour },
    { key: "day-five", name: "Day 5", week: "Thursday", date: 17, cover: 1724, ids: dayFive },
    { key: "day-six", name: "Day 6", week: "Friday", date: 18, ids: [] },
    { key: "day-seven", name: "Day 7", week: "Saturday", date: 19, ids: [] },
  ];
  const photos = days.flatMap((d) => d.ids);
  const albums = [
    { key: "field", name: "Out on the field", cover: 349, has: (n) => n <= 353 },
    { key: "ready", name: "Setting up the hall", cover: 364, has: (n) => n >= 354 && n <= 364 },
    { key: "seats", name: "Taking our seats", cover: 375, has: (n) => n >= 366 && n <= 386 },
    { key: "prayer", name: "Praying together", cover: 426, has: (n) => (n >= 402 && n <= 429) || (n >= 464 && n <= 468) },
    { key: "greeting", name: "Greeting each other", cover: 456, has: (n) => n >= 437 && n <= 463 },
    { key: "worship", name: "Worship", cover: 476, has: (n) => n === 433 || n === 434 || (n >= 470 && n <= 529 && n !== 525) || n >= 550 },
    { key: "word", name: "The Word and notes", cover: 537, has: (n) => n === 525 || (n >= 531 && n <= 548) },
  ].map((a) => ({ ...a, ids: dayOne.filter(a.has) }));
  // Day 1 is split into the albums above; every later day with photos is one album.
  albums.push(...days.slice(1).filter((d) => d.ids.length));
  const groups = [{ key: "all", name: "All", ids: photos }, ...days.filter((d) => d.ids.length), ...albums.filter((a) => !days.includes(a))];
  const listOf = (key) => groups.find((g) => g.key === key)?.ids || photos;
  const albumOf = (id) => albums.find((a) => a.ids.includes(id));
  const src = (id, thumb) => `assets/photos/1s3a${String(id).padStart(4, "0")}${thumb ? "-thumb" : ""}.webp`;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const tile = (id) => `assets/tiles/${id}.webp`;
  const describe = (id) => {
    const a = albumOf(id);
    return `${a.name}, photo ${a.ids.indexOf(id) + 1} of ${a.ids.length}`;
  };
  const picture = (url, alt = "", lazy = true) => {
    const img = new Image();
    if (lazy) img.loading = "lazy";
    img.decoding = "async";
    img.alt = alt;
    img.src = url;
    return img;
  };

  /* ---------- Viewer, archive, clips ---------- */

  // Phones from before 2022 have no <dialog>.
  if (!window.HTMLDialogElement) $$("dialog").forEach((d) => {
    d.classList.add("plain-dialog");
    d.showModal = () => { d.setAttribute("open", ""); root.style.overflow = "hidden"; };
    d.close = () => {
      d.removeAttribute("open");
      if (!$("dialog[open]")) root.style.overflow = "";
      d.dispatchEvent(new Event("close"));
    };
    $("form", d).addEventListener("submit", (e) => { e.preventDefault(); d.close(); });
  });

  const jpegPath = (id) => src(id).replace(/\.webp$/, ".jpg");
  const photoDownload = (id, showLabel = false) => {
    const link = document.createElement("a");
    link.className = "photo-download";
    link.setAttribute("aria-label", "Download JPEG");
    link.title = "Download JPEG";
    link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>';
    if (showLabel) link.append("Download JPEG");
    setDownloadPhoto(link, id);
    return link;
  };
  const setDownloadPhoto = (link, id) => {
    link.href = jpegPath(id);
    link.download = link.href.split("/").pop();
  };
  // Share the JPEG when the phone supports it, and download it otherwise.
  const sharePhoto = async (id) => {
    const path = jpegPath(id);
    const filename = path.split("/").pop();
    const title = "Ignite Camp 2026";
    const text = describe(id);
    if (navigator.share) {
      try {
        const res = await fetch(path);
        if (!res.ok) throw new Error("missing photo");
        const blob = await res.blob();
        const file = new File([blob], filename, { type: blob.type || "image/jpeg" });
        const payload = { files: [file], title, text };
        if (!navigator.canShare || navigator.canShare(payload)) {
          await navigator.share(payload);
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
      try {
        await navigator.share({ title, text, url: new URL(path, location.href).href });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = path;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
  };

  const viewer = $(".viewer");
  const viewerImage = $(".viewer-image");
  const viewerDownload = photoDownload(photos[0], true);
  const shareButton = document.createElement("button");
  shareButton.type = "button";
  shareButton.className = "photo-download photo-share";
  shareButton.setAttribute("aria-label", "Share photo");
  shareButton.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-share"/></svg>';
  shareButton.append("Share");
  shareButton.addEventListener("click", () => sharePhoto(list[at]));
  $(".viewer-bar form").before(shareButton, viewerDownload);
  let list = photos;
  let at = 0;
  const show = (i) => {
    at = (i + list.length) % list.length;
    viewerImage.src = src(list[at]);
    setDownloadPhoto(viewerDownload, list[at]);
    viewerImage.alt = describe(list[at]);
    $(".viewer-bar p").textContent = describe(list[at]);
    picture(src(list[(at + 1) % list.length]), "", false);
  };
  const openPhoto = (id, from) => {
    list = from || albumOf(id).ids;
    show(list.indexOf(id));
    viewer.showModal();
  };
  $$("[data-view]").forEach((b) => b.addEventListener("click", () => show(at + Number(b.dataset.view))));
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  let touchX = null;
  viewerImage.addEventListener("pointerdown", (e) => { touchX = e.clientX; });
  viewerImage.addEventListener("pointerup", (e) => {
    const d = e.clientX - touchX;
    if (touchX !== null && Math.abs(d) > 45) show(at - Math.sign(d));
    touchX = null;
  });
  viewerImage.draggable = false;

  const archive = $(".archive");
  const grid = $(".archive-grid");
  let current = photos;
  const fill = (key) => {
    current = listOf(key);
    $("#archive-title").textContent = key === "all" ? `All ${photos.length} photos` : groups.find((g) => g.key === key).name;
    $$(".chips button").forEach((b) => {
      const on = b.dataset.album === key;
      b.setAttribute("aria-pressed", on);
      if (on) requestAnimationFrame(() => b.parentElement.scrollTo({ left: b.offsetLeft - 24 }));
    });
    grid.replaceChildren(...current.map((id) => {
      const a = document.createElement("a");
      a.href = src(id);
      a.dataset.photo = id;
      a.append(picture(src(id, true), describe(id)));
      const item = document.createElement("div");
      item.className = "archive-photo";
      item.append(a, photoDownload(id));
      return item;
    }));
    archive.scrollTop = 0;
  };
  $(".chips").append(...groups.map((a) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.album = a.key;
    b.textContent = a.name;
    b.addEventListener("click", () => fill(a.key));
    return b;
  }));

  const clips = { voices: "Campers singing", hands: "Hands raised in the rows", stage: "The stage during worship", word: "The speaker at the lectern" };
  const cinema = $(".cinema");
  const video = $("video", cinema);
  cinema.addEventListener("close", () => { video.pause(); video.removeAttribute("src"); video.load(); });

  document.addEventListener("click", (e) => {
    if (e.target.matches("dialog") && e.target !== viewer) return e.target.close();
    const open = e.target.closest("[data-open-archive]");
    if (open) { fill(open.dataset.openArchive); archive.showModal(); return; }
    const clip = e.target.closest("[data-clip]");
    if (clip) {
      const name = clip.dataset.clip;
      cinema.setAttribute("aria-label", clips[name]);
      video.poster = `assets/clips/${name}.webp`;
      video.src = `assets/clips/${name}.mp4`;
      cinema.showModal();
      video.play().catch(() => {});
      return;
    }
    const photo = e.target.closest("[data-photo]");
    if (photo && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) {
      e.preventDefault();
      openPhoto(Number(photo.dataset.photo), archive.contains(photo) ? current : null);
    }
  });

  /* ---------- Header ---------- */

  const nav = $("#site-nav");
  const toggle = $(".menu-toggle");
  const menu = (open) => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); };
  toggle.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); toggle.focus(); }
  });
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".site-header")) menu(false); });

  let paused = false;
  const motionButton = $("[data-motion]");
  if (!animate) motionButton.hidden = true;
  motionButton.addEventListener("click", () => {
    paused = !paused;
    root.classList.toggle("paused", paused);
    motionButton.setAttribute("aria-pressed", paused);
    $("use", motionButton).setAttribute("href", paused ? "#i-play" : "#i-pause");
  });

  /* ---------- Words ---------- */

  let count = 0;
  const split = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 3) {
        const out = document.createDocumentFragment();
        for (const part of child.textContent.split(/(\s+)/)) {
          if (!part.trim()) { if (part) out.append(" "); continue; }
          const s = document.createElement("span");
          s.className = "w";
          s.style.setProperty("--i", count++);
          s.textContent = part;
          out.append(s);
        }
        child.replaceWith(out);
      } else if (child.matches?.("svg")) {
        child.classList.add("w");
        child.style.setProperty("--i", count++);
      } else if (child.nodeType === 1 && child.tagName !== "BR") split(child);
    }
  };
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }, { threshold: 0.3 });
  if (animate) {
    $$("[data-words]").forEach((el) => { if (late && el.closest(".hero")) return; count = 0; split(el); if (!el.closest(".vision")) seen.observe(el); });
    $$(".fan, .steps, .slides, .statement").forEach((el) => seen.observe(el));
  }

  /* ---------- Marquees ---------- */

  $$("[data-marquee]").forEach((m) => {
    m.style.setProperty("--t", `${m.dataset.marquee}s`);
    if (!animate) return;
    const first = $("ul", m);
    for (let i = 0; i < 2; i++) { const copy = first.cloneNode(true); copy.setAttribute("aria-hidden", "true"); m.append(copy); }
  });

  /* ---------- Staircase ---------- */

  const stairs = $$("[data-steps] a");
  let first = 0;
  $$("[data-step-dir]").forEach((b) => b.addEventListener("click", () => {
    first = (first + Number(b.dataset.stepDir) + stairs.length) % stairs.length;
    stairs.forEach((a, i) => a.style.setProperty("--k", (i - first + stairs.length) % stairs.length));
  }));

  /* ---------- Slides ---------- */

  const slides = $$(".slides > img");
  const picks = $$(".slide-picks button");
  const slideClips = ["stage", "voices", "hands", "word"];
  let slide = 0;
  const goTo = (n) => {
    n = (n + slides.length) % slides.length;
    if (n === slide) return;
    slides.forEach((s) => s.classList.remove("was"));
    slides[slide].classList.replace("on", "was");
    slides[n].classList.add("on");
    picks[slide].removeAttribute("aria-current");
    picks[n].setAttribute("aria-current", "true");
    slide = n;
    $(".slide-watch").dataset.clip = slideClips[n];
  };
  picks.forEach((p, i) => p.addEventListener("click", () => goTo(i)));
  $$("[data-slide]").forEach((b) => b.addEventListener("click", () => goTo(slide + Number(b.dataset.slide))));

  /* ---------- Albums rail ---------- */

  const rail = $(".rail");
  rail.append(...albums.map((a) => {
    const b = document.createElement("button");
    b.className = "album";
    b.type = "button";
    b.dataset.openArchive = a.key;
    const frame = document.createElement("span");
    frame.append(picture(tile(a.cover)));
    const name = document.createElement("strong");
    name.textContent = a.name;
    const size = document.createElement("small");
    size.textContent = `${a.ids.length} photos`;
    b.append(frame, name, size);
    return b;
  }));
  const newestDay = days.reduce((picked, d) => (d.ids.length ? d : picked), null);
  const latestButton = $(".albums-all");
  if (latestButton && newestDay) {
    latestButton.dataset.openArchive = newestDay.key;
    latestButton.textContent = `See ${newestDay.name} photos`;
  }
  const bar = $(".progress span");
  const railButtons = $$("[data-rail]");
  const railState = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const seenPart = rail.clientWidth / rail.scrollWidth;
    const p = max > 0 ? rail.scrollLeft / max : 1;
    bar.style.transform = `scaleX(${seenPart + (1 - seenPart) * p})`;
    railButtons[0].disabled = rail.scrollLeft < 4;
    railButtons[1].disabled = rail.scrollLeft > max - 4;
  };
  rail.addEventListener("scroll", railState, { passive: true });
  // Size the cards so a whole number of them fill the row. A leftover
  // sliver is what cut "76 photos" down to "1otos" at the end of the row.
  const fitAlbums = () => {
    const style = getComputedStyle(rail);
    const gap = parseFloat(style.columnGap) || 0;
    const pad = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
    const avail = rail.clientWidth - pad;
    if (avail < 80) return;
    const preferred = Math.min(15.5 * 16, Math.max(11.5 * 16, avail * 0.22));
    let perView = Math.max(1, Math.round((avail + gap) / (preferred + gap)));
    if (matchMedia("(max-width: 760px)").matches) perView = Math.min(perView, 2);
    perView = Math.min(perView, Math.max(1, albums.length));
    const card = (avail - gap * Math.max(0, perView - 1)) / perView;
    rail.style.setProperty("--album-w", `${card}px`);
    rail.dataset.perView = String(perView);
  };
  const pageStride = () => {
    const card = parseFloat(getComputedStyle(rail).getPropertyValue("--album-w")) || 0;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const per = Number(rail.dataset.perView) || 1;
    return per * (card + gap);
  };
  const snapRail = () => {
    const page = pageStride();
    if (!page) return;
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    let target = Math.round(rail.scrollLeft / page) * page;
    if (max - rail.scrollLeft < page * 0.4) target = max;
    target = Math.max(0, Math.min(max, target));
    if (Math.abs(target - rail.scrollLeft) < 2) return;
    rail.scrollTo({ left: target, behavior: "auto" });
  };
  if ("onscrollend" in rail) rail.addEventListener("scrollend", snapRail);
  else {
    let snapWait = 0;
    rail.addEventListener("scroll", () => { clearTimeout(snapWait); snapWait = setTimeout(snapRail, 140); }, { passive: true });
  }
  railButtons.forEach((b) => b.addEventListener("click", () => {
    const page = pageStride() || rail.clientWidth;
    rail.scrollBy({ left: Number(b.dataset.rail) * page, behavior: animate ? "smooth" : "auto" });
  }));

  /* ---------- Ring of days ---------- */

  const ring = $(".ring");
  const dayButton = $(".day-open button");
  const dayNone = $(".day-none");
  const openDay = (d) => { fill(d.key); archive.showModal(); };
  const dayCards = days.map((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "day";
    const face = document.createElement("span");
    face.className = "day-face";
    if (d.ids.length) face.append(picture(tile(d.cover)));
    else {
      const week = document.createElement("span"), date = document.createElement("b");
      week.textContent = d.week;
      date.textContent = d.date;
      face.append(week, date);
    }
    const name = document.createElement("span");
    name.className = "day-name";
    name.textContent = d.name;
    b.append(face, name);
    b.addEventListener("click", () => {
      if (dragged) return;
      if (i !== day) turnTo(i);
      else if (d.ids.length) openDay(d);
    });
    return b;
  });
  ring.append(...dayCards);
  const dates = days.map((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `${d.name}, ${d.week} ${d.date} December`);
    b.classList.toggle("empty", !d.ids.length);
    const week = document.createElement("small");
    week.textContent = d.week.slice(0, 3);
    b.append(week, String(d.date));
    b.addEventListener("click", () => turnTo(i));
    return b;
  });
  $(".week").append(...dates);

  const D = days.length;
  const lap = (v) => ((v % D) + D) % D;
  // Shortest way round the ring from one position to another.
  const gapTo = (a, b) => lap(b - a + D / 2) - D / 2;
  let day = -1, spot = 0, aim = 0, spin = 0, cardW = 0, spinning = false, spinLast = 0;
  let grab = null, dragged = false;
  const pickDay = (i, say = true) => {
    if (i === day) return;
    day = i;
    const d = days[i], n = d.ids.length;
    dayCards.forEach((c, k) => {
      c.tabIndex = k === i ? 0 : -1;
      c.setAttribute("aria-label", k !== i ? `Turn to ${days[k].name}` : n ? `Open ${n} photos from ${d.name}` : `${d.name}, no photos yet`);
    });
    dates.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    dayButton.hidden = !n;
    dayNone.hidden = !!n;
    if (n) { dayButton.dataset.openArchive = d.key; dayButton.textContent = `See ${n} photos from ${d.name}`; }
    else dayNone.textContent = `No photos from ${d.week} yet.`;
    if (say) $(".day-open .sr").textContent = `${d.name}, ${d.week} ${d.date} December. ${n ? `${n} photos` : "No photos yet"}.`;
  };
  const drawRing = () => {
    dayCards.forEach((c, i) => {
      const d = gapTo(spot, i), far = Math.abs(d);
      const turn = -75 * Math.tanh(d * 0.6), back = -1.9 * (d * d) / (d * d + 0.9);
      c.style.transform = `translate3d(${(d * 1.16 * cardW).toFixed(1)}px,0,${(back * cardW).toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`;
      c.style.opacity = (far < 1 ? 1 - far * 0.14 : 0.86 * clamp((2.7 - far) / 1.4)).toFixed(3);
      c.style.visibility = far > 2.69 ? "hidden" : "";
    });
  };
  const spinTick = (now) => {
    let left = Math.min(0.25, Math.max(0, now - spinLast) / 1000);
    spinLast = now;
    if (!grab) {
      // small fixed steps, so slow phones turn at the same speed as fast ones
      for (; left > 0; left -= 0.008) {
        const dt = Math.min(0.008, left);
        spin += ((aim - spot) * 95 - spin * 17) * dt;
        spot += spin * dt;
      }
      if (Math.abs(aim - spot) < 0.001 && Math.abs(spin) < 0.01) { spot = aim = lap(aim); spin = 0; spinning = false; }
    }
    drawRing();
    if (spinning) requestAnimationFrame(spinTick);
  };
  const settle = () => {
    if (!animate) { spot = aim = lap(aim); spin = 0; drawRing(); return; }
    if (!spinning) { spinning = true; spinLast = performance.now(); requestAnimationFrame(spinTick); }
  };
  const turnTo = (i) => { aim = spot + gapTo(spot, i); pickDay(i); settle(); };

  ring.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    dragged = false;
    grab = { id: e.pointerId, x: e.clientX, from: spot, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  });
  ring.addEventListener("pointermove", (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const dx = e.clientX - grab.x;
    if (!grab.moved) {
      if (Math.abs(dx) < 7) return;
      grab.moved = dragged = true;
      grab.x = e.clientX;
      ring.setPointerCapture(e.pointerId);
      ring.classList.add("held-fast");
      return;
    }
    const dt = e.timeStamp - grab.lastT;
    if (dt > 0) grab.v = mix(grab.v, -(e.clientX - grab.lastX) / cardW / (dt / 1000), 0.4);
    grab.lastX = e.clientX; grab.lastT = e.timeStamp;
    spot = grab.from - dx / cardW;
    spin = 0;
    pickDay(lap(Math.round(spot)), false);
    if (!spinning) drawRing();
  });
  const letGo = (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const { moved, v, lastT } = grab;
    grab = null;
    ring.classList.remove("held-fast");
    if (!moved) { settle(); return; }
    setTimeout(() => { dragged = false; }); // after the click that ends a drag
    const throwBy = e.timeStamp - lastT > 90 ? 0 : Math.max(-9, Math.min(9, v));
    spin = throwBy;
    aim = Math.round(spot + throwBy * 0.12);
    day = -1; // say the day aloud once it lands
    pickDay(lap(aim));
    settle();
  };
  ring.addEventListener("pointerup", letGo);
  ring.addEventListener("pointercancel", letGo);
  ring.addEventListener("dragstart", (e) => e.preventDefault());
  ring.addEventListener("keydown", (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    turnTo(lap(day + by));
    dayCards[day].focus({ preventScroll: true });
  });

  // Open on the newest day that has photos.
  const newest = days.reduce((n, d, i) => (d.ids.length ? i : n), 0);
  pickDay(newest, false);
  spot = aim = newest;
  if (animate) {
    spot = newest - 1.6; // turns into place when it scrolls into view
    const arrive = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      arrive.disconnect();
      settle();
    }, { threshold: 0.45 });
    arrive.observe(ring);
  }

  /* ---------- Folder ---------- */

  const places = {
    field: [350, 346, 341, 351, 344, 349],
    hall: [375, 500, 434, 525, 508, 543],
  };
  const cards = $$(".deck .card");
  const photoCards = cards.filter((c) => c.dataset.photo);
  const folderButtons = $$("[data-place]");
  $(".folder").addEventListener("focusin", (e) => {
    if (!animate || $(".stage").classList.contains("filed")) return;
    const box = $(".unfold").getBoundingClientRect();
    scrollTo({ top: scrollY + box.bottom - innerHeight, behavior: "instant" });
  });
  folderButtons.forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    folderButtons.forEach((x) => x.setAttribute("aria-pressed", x === b));
    places[b.dataset.place].forEach((id, i) => {
      const card = photoCards[i];
      const img = $("img", card);
      card.href = src(id);
      card.dataset.photo = id;
      img.alt = describe(id);
      img.src = tile(id);
      if (animate) img.animate([{ opacity: 0, filter: "blur(12px)", transform: "scale(1.08)" }, { opacity: 1, filter: "none", transform: "none" }], { duration: 550, delay: i * 45, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    });
  }));

  /* ---------- Wall and waves ---------- */

  const wall = $(".wall");
  const faces = [364, 500, 506, 414, 426, 352, 547, 0, 524, 495, 525, 476, 540, 551, 434];
  wall.append(...faces.map((id, i) => {
    const a = document.createElement("a");
    a.className = "tile";
    a.dataset.col = i % 5;
    if (!id) { a.classList.add("hole"); return a; }
    a.href = src(id);
    a.dataset.photo = id;
    a.append(picture(tile(id), describe(id)));
    return a;
  }));

  const strips = [
    [351, 346, 434, 353, 508, 414, 341, 500, 364, 547, 375, 524, 350],
    [476, 543, 540, 349, 525, 551, 352, 506, 426, 344, 414, 537, 495],
  ];
  const waves = $$("[data-wave]").map((el, n) => {
    const ids = strips[n];
    const items = [...ids, ...ids].map((id) => {
      const b = document.createElement("button");
      b.type = "button";
      b.tabIndex = -1; // the same photos are reachable in the albums
      b.dataset.photo = id;
      b.append(picture(tile(id)));
      return b;
    });
    el.append(...items);
    return { el, items, dir: Number(el.dataset.wave), shift: 0, live: !animate, hover: false };
  });
  waves.forEach((w) => {
    w.el.addEventListener("pointerenter", () => { w.hover = true; });
    w.el.addEventListener("pointerleave", () => { w.hover = false; });
    new IntersectionObserver(([e]) => { w.live = e.isIntersecting; wake(); }).observe(w.el);
  });
  const placeWave = (w) => {
    const s = w.size;
    const step = s * 1.42;
    const total = step * w.items.length;
    w.items.forEach((item, i) => {
      const x = ((i * step + w.shift) % total + total) % total - step;
      const y = (Math.sin((x / w.width) * Math.PI * 2.6 + (w.dir > 0 ? 0.4 : 3.1)) + 1) * s * 0.5;
      item.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    });
  };

  /* ---------- Scroll scenes ---------- */

  const fan = $(".fan");
  const unfold = $(".unfold");
  const stage = $(".stage");
  const statement = $(".statement");
  const folder = $(".folder");
  const deckTag = $(".deck .tag");
  const zoom = $(".zoom");
  const centre = $(".centre");
  const plaque = $(".plaque");
  const tiles = $$(".tile");
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const part = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const slots = [[0, 1], [0, 0], [0, 0], [1, 0], [2, 0], [1, 1], [2, 1]]; // folder cell for each card
  let m = {};

  const measure = () => {
    waves.forEach((w) => { w.size = w.items[0].offsetWidth; w.width = w.el.clientWidth; placeWave(w); });
    fitAlbums();
    railState();
    cardW = dayCards[0].offsetWidth;
    drawRing();
    if (!animate) return;
    const vw = root.clientWidth, vh = stage.clientHeight, small = vw <= 760;
    const gutter = parseFloat(getComputedStyle($(".bar")).marginLeft) || 20;
    const W = Math.min(vw - 2 * gutter, 1280), left = (vw - W) / 2, right = left + W;
    const headroom = small ? 78 : 92;
    // staircase
    const cw = Math.min(W / (small ? 3.1 : 5.6), (vh - headroom) * (small ? 0.3 : 0.37));
    const ch = cw * 1.25;
    const sx = (W - cw) / 6, fall = (vh - headroom - ch + (small ? -20 : ch * 0.08)) / 6;
    const sy = Math.min(fall, ch * 0.74), top = headroom + (fall - sy) * 3;
    // pile above the statement
    const pw = Math.min(cw, vh * 0.26), px = vw / 2 - pw / 2, py = vh * 0.5 - pw * 1.25;
    // folder
    const gap = small ? 8 : 18;
    let gw = small ? W : W * 0.47;
    const tabs = 110, room = vh - headroom - tabs - (small ? 190 : 40);
    gw = Math.min(gw, ((room - gap) / 2 / 1.25) * 3 + 2 * gap);
    const c = (gw - 2 * gap) / 3;
    const gridH = c * 2.5 + gap;
    const gx = small ? (vw - gw) / 2 : right - gw;
    const gy = small ? (vh - gridH - 24 + Math.min(vh - gridH - 24, headroom + 160 + tabs)) / 2 : headroom + tabs + Math.max(0, (vh - headroom - tabs - gridH - 40) / 2) - 18;
    stage.style.setProperty("--cw", `${cw}px`);
    folder.style.width = `${gw + (small ? 12 : 28)}px`;
    folder.style.left = `${gx - (small ? 6 : 14)}px`;
    folder.style.top = `${gy - tabs + 26}px`;
    const n = cards.length;
    m.cards = cards.map((_, i) => ({
      pile: { x: px + (i - n / 2) * 4, y: py + (n - i) * 3, s: pw / cw, r: -21 + i * 6 },
      stair: { x: left + sx * i, y: top + sy * i, s: 1, r: 0 },
      cell: { x: gx + slots[i][0] * (c + gap), y: gy + slots[i][1] * (c * 1.25 + gap), s: c / cw, r: 0 },
    }));
    m.tag = { x: left + sx * 4 + cw * 0.35, y: top + sy * 4 - 44 };
    m.unfoldTop = unfold.offsetTop; m.unfoldRun = unfold.offsetHeight - vh; m.vh = vh; m.vw = vw;
    // zoom
    const cols = small ? 3 : 5, g = Math.max(10, Math.min(22, vw * 0.015));
    wall.style.setProperty("--cols", cols);
    tiles.forEach((t) => { t.style.display = small && (t.dataset.col === "0" || t.dataset.col === "4") ? "none" : ""; });
    const th = (vh - headroom - 2 * g) / 3;
    const wallW = Math.min(th * 0.82 * cols + g * (cols - 1), vw - 2 * gutter);
    wall.style.setProperty("--wall-w", `${wallW}px`);
    const tw = (wallW - g * (cols - 1)) / cols;
    const ew = tw * (small ? 1.6 : 1.36), eh = (tw / 0.82) * (small ? 1.5 : 1.3);
    const bw = Math.min(vw - 2 * gutter * (small ? 1 : 0.5), 1500), bh = Math.min(vh - headroom - 24, small ? vh * 0.72 : bw / 1.55);
    const zs = $(".zoom-stage").style;
    zs.setProperty("--big-w", `${bw}px`); zs.setProperty("--big-h", `${bh}px`);
    zs.setProperty("--end-w", `${ew}px`); zs.setProperty("--end-h", `${eh}px`);
    // where the face sits in the cropped banner, so the picture closes in on it
    const ratio = 1.6, shown = bw / bh, fx = shown >= ratio ? 0.64 : 0.5 + 0.14 * (ratio / shown);
    m.zoom = { bw, bh, ew, eh, fx: Math.min(0.8, fx) };
    $("img", centre).style.objectPosition = small ? "66% 40%" : "";
    if (small) m.zoom.fx = 0.5;
    m.zoomTop = zoom.offsetTop + zoom.offsetParent.offsetTop * 0; m.zoomRun = zoom.offsetHeight - vh;
    m.zoomTop = zoom.getBoundingClientRect().top + scrollY;
    m.unfoldTop = unfold.getBoundingClientRect().top + scrollY;
  };

  let smooth = { u: -1, z: -1 };
  const drawUnfold = (p) => {
    const a = part(p, 0.1, 0.4), b = part(p, 0.56, 0.8);
    cards.forEach((card, i) => {
      const k = m.cards[i];
      const lag = i * 0.012;
      const a1 = part(p, 0.1 + lag, 0.36 + lag), b1 = part(p, 0.56 + lag, 0.77 + lag);
      const v = {};
      for (const key of ["x", "y", "s", "r"]) v[key] = mix(mix(k.pile[key], k.stair[key], a1), k.cell[key], b1);
      card.style.transform = `translate3d(${v.x.toFixed(1)}px,${v.y.toFixed(1)}px,0) rotate(${v.r.toFixed(2)}deg) scale(${v.s.toFixed(4)})`;
      card.style.zIndex = i + 1;
      if (i === 1) { card.style.opacity = 1 - clamp(b1 * 1.8); card.style.visibility = b1 > 0.9 ? "hidden" : ""; }
    });
    statement.style.transform = `translateY(${(-a * m.vh * 0.62).toFixed(1)}px)`;
    statement.style.opacity = 1 - clamp(a * 1.7);
    statement.style.visibility = a > 0.95 ? "hidden" : "";
    deckTag.style.translate = `${m.tag.x}px ${m.tag.y}px`;
    deckTag.classList.toggle("up", a > 0.97 && b < 0.04);
    const filed = b > 0.82;
    if (filed !== stage.classList.contains("filed")) {
      stage.classList.toggle("filed", filed);
      $(".vision h2").classList.toggle("in", filed);
    }
  };
  const drawZoom = (p) => {
    const z = m.zoom, t = part(p, 0.12, 0.78);
    const w = mix(z.bw, z.ew, t), h = mix(z.bh, z.eh, t);
    const s = Math.max(h / z.bh, w / z.bw);
    const insetX = z.bw - w / s, fx = mix(0.5, z.fx, t);
    const l = Math.min(Math.max(fx * z.bw - w / s / 2, 0), insetX), r = insetX - l;
    const spare = z.bh - h / s, top = spare * 0.38, drop = -((top + h / s / 2) - z.bh / 2) * s;
    const shift = -((l + w / s / 2) - z.bw / 2) * s;
    centre.style.clipPath = `inset(${top.toFixed(1)}px ${r.toFixed(1)}px ${(spare - top).toFixed(1)}px ${l.toFixed(1)}px round ${(26 / s).toFixed(1)}px)`;
    centre.style.transform = `translate(${shift.toFixed(1)}px,${drop.toFixed(1)}px) scale(${s.toFixed(4)})`;
    tiles.forEach((tile) => {
      const c = Number(tile.dataset.col), far = Math.abs(c - 2);
      const o = part(p, 0.3 + far * 0.05, 0.72 + far * 0.05);
      tile.style.setProperty("--o", o.toFixed(3));
      tile.style.setProperty("--k", mix(0.72, 1, o).toFixed(3));
      tile.style.setProperty("--ty", `${((far === 1 ? -1.6 : far === 2 ? 1 : -2.4) * 8).toFixed(1)}px`);
    });
    plaque.classList.toggle("in", p > 0.8);
  };

  let running = false, last = 0;
  const wake = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } };
  const tick = (now) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    let busy = false;
    if (animate && m.cards) {
      const y = scrollY;
      fan.style.setProperty("--spread", (1 - clamp(y / m.vh) * 0.28).toFixed(3));
      const goals = { u: clamp((y - m.unfoldTop) / m.unfoldRun), z: clamp((y - m.zoomTop) / m.zoomRun) };
      for (const key of ["u", "z"]) {
        const before = smooth[key];
        if (before === goals[key]) continue;
        const next = before < 0 ? goals[key] : mix(before, goals[key], 1 - Math.exp(-dt * 11));
        smooth[key] = Math.abs(next - goals[key]) < 0.0004 ? goals[key] : next;
        (key === "u" ? drawUnfold : drawZoom)(smooth[key]);
        if (smooth[key] !== goals[key]) busy = true;
      }
      if (!paused) {
        for (const w of waves) if (w.live) { if (!w.hover) { w.shift += w.dir * dt * 34; placeWave(w); } busy = true; }
      }
    }
    if (busy) requestAnimationFrame(tick); else running = false;
  };
  addEventListener("scroll", wake, { passive: true });
  motionButton.addEventListener("click", wake);

  /* ---------- Opening hand of cards ---------- */

  if (animate && !late) {
    const fanCards = $$("img", fan);
    const lead = fanCards[fanCards.length - 1];
    const rest = getComputedStyle;
    fanCards.forEach((card) => {
      const end = rest(card).transform;
      const from = card === lead
        ? [{ transform: "translate(0, 70vh) rotate(-24deg)", opacity: 1, offset: 0 }, { transform: "translate(0, 4%) rotate(-8deg)", opacity: 1, offset: 0.52, easing: "cubic-bezier(.16,1,.3,1)" }, { transform: end, opacity: 1, offset: 1 }]
        : [{ transform: "translate(0, 4%) rotate(-8deg)", opacity: 0, offset: 0 }, { transform: "translate(0, 4%) rotate(-8deg)", opacity: 0, offset: 0.515 }, { transform: "translate(0, 4%) rotate(-8deg)", opacity: 1, offset: 0.52, easing: "cubic-bezier(.16,1,.3,1)" }, { transform: end, opacity: 1, offset: 1 }];
      card.animate(from, { duration: 1900, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    });
  }

  const refresh = () => { smooth = { u: -1, z: -1 }; measure(); wake(); };
  let width = 0;
  addEventListener("resize", () => {
    // ignore the height-only resizes phones fire when the address bar slides away
    if (innerWidth === width && matchMedia("(pointer: coarse)").matches) return;
    width = innerWidth;
    refresh();
  });
  width = innerWidth;
  refresh();
  addEventListener("load", refresh);
  document.fonts?.ready.then(refresh);
  ready = true;
})();

