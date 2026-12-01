"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  Cloud,
  Code2,
  Link2,
  ListChecks,
  Plug,
  Radar,
  Shield,
  UserRound,
  type LucideIcon,
} from "lucide-react";

const ICONS: LucideIcon[] = [Code2, Radar, Link2, Shield, Cloud, Plug];

const BOARD_W = 1200;
const HUB_X = 548;
const HUB_Y = 300;
const PAD = 16;

/** English card centers, so the first paint matches the measured layout. */
const FALLBACK_IN_Y = [94, 202, 300, 397, 496, 594];
const FALLBACK_OUT_Y = [232, 414];
const FALLBACK_H = 648;

export type ArchModuleCopy = { key: string; title: string; copy: string };

type ArchDiagramProps = {
  modulesLabel: string;
  modules: ArchModuleCopy[];
  core: string;
  humanTitle: string;
  humanCopy: string;
  queueTitle: string;
  queueCopy: string;
};

function same(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

export function ArchDiagram({
  modulesLabel,
  modules,
  core,
  humanTitle,
  humanCopy,
  queueTitle,
  queueCopy,
}: ArchDiagramProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const modsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const outRefs = useRef<Array<HTMLElement | null>>([]);
  const [inY, setInY] = useState(FALLBACK_IN_Y);
  const [outY, setOutY] = useState(FALLBACK_OUT_Y);
  const [boardH, setBoardH] = useState(FALLBACK_H);

  useLayoutEffect(() => {
    const board = boardRef.current;
    const mods = modsRef.current;
    if (!board || !mods) return;

    const measure = () => {
      const boardRect = board.getBoundingClientRect();
      if (boardRect.width < 1) return;
      const scale = boardRect.width / board.offsetWidth || 1;
      const centerY = (el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        return (rect.top - boardRect.top + rect.height / 2) / scale;
      };
      const bottomY = (el: HTMLElement) => (el.getBoundingClientRect().bottom - boardRect.top) / scale;

      const nextIn = cardRefs.current.map((card) => (card ? Math.round(centerY(card)) : 0));
      const nextOut = outRefs.current.map((card) => (card ? Math.round(centerY(card)) : 0));
      const bottoms = [mods, ...outRefs.current].flatMap((el) => (el ? [bottomY(el)] : []));
      const nextH = Math.ceil(Math.max(...bottoms) + PAD);

      setInY((prev) => (same(prev, nextIn) ? prev : nextIn));
      setOutY((prev) => (same(prev, nextOut) ? prev : nextOut));
      setBoardH((prev) => (prev === nextH ? prev : nextH));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(mods);
    outRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const curve = (y: number) => `M392 ${y} C470 ${y} 500 ${HUB_Y} ${HUB_X} ${HUB_Y}`;
  const outCurve = (y: number) => `M756 ${HUB_Y} C790 ${HUB_Y} 800 ${y} 808 ${y}`;

  return (
    <div className="v2-arch__stage" style={{ ["--arch-h" as string]: `${boardH}px` }}>
      <div className="v2-arch__board" ref={boardRef}>
        <svg className="v2-arch__links" viewBox={`0 0 ${BOARD_W} ${boardH}`} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="v2-arch-in" x1="392" y1={HUB_Y} x2={HUB_X} y2={HUB_Y} gradientUnits="userSpaceOnUse">
              <stop stopColor="#4fa8d8" stopOpacity="0.25" />
              <stop offset="1" stopColor="#7dc8e8" />
            </linearGradient>
          </defs>
          {inY.slice(0, 5).map((y, index) => (
            <g key={modules[index]?.key ?? y}>
              <path className="v2-arch__wire" d={curve(y)} stroke="url(#v2-arch-in)" />
              <path className="v2-arch__pulse" d={curve(y)} style={{ animationDelay: `${index * 0.32}s` }} />
            </g>
          ))}
          {inY[5] != null ? <path className="v2-arch__dash" d={curve(inY[5])} /> : null}
          {outY.map((y, index) => (
            <g key={`out-${index}`}>
              <path className="v2-arch__wire" d={outCurve(y)} stroke="#7dc8e8" />
              <path className="v2-arch__pulse" d={outCurve(y)} />
            </g>
          ))}
        </svg>

        <div className="v2-arch__mods" ref={modsRef}>
          <p>{modulesLabel}</p>
          {modules.map((module, index) => {
            const Icon = ICONS[index] ?? Plug;
            return (
              <article
                key={module.key}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
              >
                <span className="v2-arch__ic" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <strong>{module.title}</strong>
                  <small>{module.copy}</small>
                </div>
              </article>
            );
          })}
        </div>

        <div className="v2-core" aria-hidden="true">
          <i className="v2-core__ring is-3" />
          <i className="v2-core__ring is-2" />
          <i className="v2-core__ring is-1" />
          <Link2 size={26} strokeWidth={1.8} />
          <small>{core}</small>
          <strong>Axiler Resolve</strong>
        </div>

        <div className="v2-arch__out">
          <article
            ref={(node) => {
              outRefs.current[0] = node;
            }}
          >
            <span className="v2-arch__out-ic" aria-hidden="true">
              <UserRound size={18} strokeWidth={1.7} />
            </span>
            <strong>{humanTitle}</strong>
            <small>{humanCopy}</small>
          </article>
          <article
            className="is-queue"
            ref={(node) => {
              outRefs.current[1] = node;
            }}
          >
            <span className="v2-arch__out-ic" aria-hidden="true">
              <ListChecks size={18} strokeWidth={1.7} />
            </span>
            <strong>{queueTitle}</strong>
            <small>{queueCopy}</small>
          </article>
        </div>
      </div>
    </div>
  );
}
