import Image from "next/image";

// Paths use the original artwork's pixel coordinates, starting at the digital parcel.
const streams = [
  "M1010 305 C1135 304 1115 151 1248 187 S1340 125 1453 153",
  "M1047 306 C1125 279 1176 382 1286 239 S1409 161 1478 172",
  "M1047 366 C1154 377 1241 322 1292 249 S1370 175 1458 195",
];

export function Conveyor() {
  return (
    <div className="conveyor">
      <Image
        src="/images/hero-conveyor.png"
        alt="Parcels on a conveyor becoming a stream of data."
        width={1536}
        height={1024}
        sizes="(max-width: 760px) 100vw, (max-width: 1440px) 56vw, 810px"
        preload
      />
      <svg className="particles" viewBox="0 0 1536 1024" aria-hidden="true">
        {streams.map((path, index) =>
          [0, 1, 2].map((particle) => (
            <circle
              key={`${index}-${particle}`}
              r={particle === 1 ? 4 : 3}
              style={{
                offsetPath: `path("${path}")`,
                animationDelay: `${particle * 0.7 + index * 0.21}s`,
              }}
            />
          )),
        )}
      </svg>
    </div>
  );
}
