"use client";
// Type to filter the FAQ list below it: keeps the answers that match the most words. Nothing is sent anywhere.
import { useRef, useState } from "react";
import Link from "next/link";

const SKIP = new Set("a about an and any are at be by can did do does for from get has have how i if in is it its long many me much my of on or our should so that the them they this to us want was we what when where which who why will with you your".split(" "));
// people type one word, the answer uses another
const SAME = { cost: ["pric", "cost", "budget", "fee"], costs: ["pric", "cost", "budget", "fee"], price: ["pric", "cost", "budget", "fee"], pricing: ["pric", "cost"], charge: ["pric", "cost", "fee"], charges: ["pric", "cost", "fee"], money: ["pric", "cost", "budget"], time: ["month", "week", "timeline"], fast: ["month", "week"], soon: ["month", "week"], ads: ["ads", "advertis"], website: ["website", "web "], rank: ["rank", "seo"], google: ["google", "seo"] };

export default function FaqSearch({ children }) {
  const box = useRef(null);
  const [left, setLeft] = useState(null);
  const onInput = (e) => {
    const words = e.target.value.toLowerCase().split(/\W+/).filter((w) => w && !SKIP.has(w));
    const score = (t) => words.filter((w) => (SAME[w] || [w]).some((v) => t.includes(v))).length;
    const list = [...box.current.querySelectorAll("details")], marks = list.map((d) => score(d.textContent.toLowerCase())), top = Math.max(...marks);
    let n = 0;
    list.forEach((d, i) => {
      const hit = !words.length || (top > 0 && marks[i] === top);
      d.hidden = !hit;
      if (hit) { n++; d.classList.add("in"); }
      if (words.length) d.open = hit && n === 1;
    });
    setLeft(words.length ? n : null);
  };
  return (
    <div ref={box}>
      <div className="fq">
        <label htmlFor="fq">What do you want to know?</label>
        <input id="fq" type="search" autoComplete="off" placeholder="Try price, time or ads" onInput={onInput} />
        <p className="fq-note" role="status">
          {left === null ? "" : left ? `${left} ${left === 1 ? "answer" : "answers"}` : <>Nothing on that yet. <Link href="/contact/">Ask us directly</Link></>}
        </p>
      </div>
      {children}
    </div>
  );
}
