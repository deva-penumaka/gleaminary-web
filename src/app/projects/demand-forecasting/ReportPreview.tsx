"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { reportPages } from "@/data/power-bi";
import bi from "./power-bi.module.css";

type Props = {
  page: (typeof reportPages)[number];
  number: number;
};

export default function ReportPreview({ page, number }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const { title, filename, width, height, alt } = page;
  const src = "/images/power-bi/" + filename;

  return (
    <>
      <div className={bi.preview}>
        <h3>
          <span aria-hidden="true">0{number}</span>
          {title}
          <button type="button" aria-label={`Enlarge ${title} preview`} aria-haspopup="dialog"
            onClick={() => {
              setOpen(true);
              dialog.current?.showModal();
            }}>
            <span>Enlarge</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
            </svg>
          </button>
        </h3>
        <Image src={src} alt={alt} width={width} height={height} loading="lazy"
          sizes="(max-width: 930px) 88vw, (max-width: 1480px) 43vw, 622px" />
      </div>
      <dialog ref={dialog} className={bi.viewer} aria-label={title + " · Static Power BI preview"}
        onClose={() => {
          setOpen(false);
          setZoomed(false);
        }}>
        <header>
          <strong>{title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </header>
        {open && (
          <>
            <div className={bi.canvas} data-zoomed={zoomed} tabIndex={zoomed ? 0 : undefined}
              role="region" aria-label="Report image">
              <Image src={src} alt={alt} width={width} height={height} unoptimized loading="eager" />
            </div>
            <footer>
              <span>Static Power BI preview</span>
              <button type="button" onClick={() => setZoomed(!zoomed)}>
                {zoomed ? "Fit to screen" : "Zoom in"}
              </button>
            </footer>
          </>
        )}
      </dialog>
    </>
  );
}
