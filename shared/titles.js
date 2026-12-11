// Readable names for repair-manual sections. Stored titles come from file
// names, so the library shows a cleaned heading when that heading matches
// the section, and otherwise a spaced, capitalized form of the stored title.
"use strict";
(function (root) {
  const ENGINES = {
    "3sgte": "3S-GTE", "5sfe": "5S-FE", "4afe": "4A-FE", "3sge": "3S-GE",
    "4wd": "4WD", "fwd": "FWD", "2wd": "2WD"
  };
  const SMALL = {and: 1, or: 1, of: 1, in: 1, the: 1, for: 1, to: 1, a: 1, an: 1, on: 1, with: 1};
  const KEEP = {ac: "A/C", "a/c": "A/C", vsv: "VSV", ecu: "ECU", efi: "EFI", mfi: "MFI",
    sfi: "SFI", abs: "ABS", rpm: "RPM", co: "CO", hc: "HC", tvis: "T-VIS", "t-vis": "T-VIS"};

  function wordsOf(text) {
    return String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter(function (w) {
      return w.length > 3 && !SMALL[w];
    });
  }

  function usableHeading(rec) {
    const heading = String(rec && rec.heading || "").trim();
    const title = String(rec && rec.title || "");
    if (heading.length < 8) return "";
    if (/^\d+[\.\)]/.test(heading)) return "";
    if (/\b(and|or|of|the|for|to)$/i.test(heading)) return "";
    if (/\bmm\b|\bin\./i.test(heading) && heading.length < 28) return "";
    const titleWords = wordsOf(title);
    const head = heading.toLowerCase();
    const matched = titleWords.some(function (w) {
      return head.indexOf(w.slice(0, Math.min(5, w.length))) !== -1;
    });
    if (!matched) return "";
    if (heading.length + 2 < Math.min(title.length, 16)) return "";
    if (/^(if|when|unless|check|make sure)\b/i.test(heading)) return "";
    if (/\bis not\b/i.test(heading)) return "";
    if (heading.split(/\s+/).length > 12) return "";
    return heading;
  }

  function capPart(part, index) {
    const key = part.toLowerCase();
    if (KEEP[key]) return KEEP[key];
    if (!part) return part;
    if (/\d/.test(part) && /[a-z]/i.test(part) && part.length <= 8) return part.toUpperCase();
    if (index > 0 && SMALL[key]) return key;
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  function engineKey(word) {
    return word.replace(/[()]/g, "").toLowerCase().replace(/-/g, "");
  }

  function humanTitle(text) {
    const raw = String(text || "").replace(/[_]+/g, " ").trim();
    if (!raw) return "";
    const parts = raw.split(/\s+/);
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const word = parts[i];
      const key = engineKey(word);
      if (ENGINES[key]) {
        const already = /[()]/.test(word);
        const nextIsJoin = parts[i + 1] && /^(and|or)$/i.test(parts[i + 1]) &&
          parts[i + 2] && ENGINES[engineKey(parts[i + 2])];
        const prevJoin = out.length >= 2 && /^(and|or)$/i.test(out[out.length - 1]) &&
          /^\(/.test(out[out.length - 2] || "");
        if (already) out.push(ENGINES[key]);
        else if (nextIsJoin) out.push("(" + ENGINES[key]);
        else if (prevJoin) out.push(ENGINES[key] + ")");
        else out.push("(" + ENGINES[key] + ")");
        continue;
      }
      const bits = word.split("-");
      out.push(bits.map(function (bit, bi) {
        if (/^[a-z]+$/i.test(bit) && bit.length <= 4 && /^\d/.test(bits[bi + 1] || "")) return bit.toUpperCase();
        return bit.split("/").map(function (piece) {
          const named = ENGINES[engineKey(piece)];
          if (named) return named;
          return capPart(piece, i === 0 && bi === 0 ? 0 : 1);
        }).join("/");
      }).join("-"));
    }
    return out.join(" ");
  }

  function displayTitle(rec) {
    if (!rec) return "";
    if (typeof rec === "string") return humanTitle(rec);
    return humanTitle(usableHeading(rec) || rec.title || "");
  }

  root.Lib = root.Lib || {};
  root.Lib.humanTitle = humanTitle;
  root.Lib.displayTitle = displayTitle;
})(typeof window !== "undefined" ? window : globalThis);
