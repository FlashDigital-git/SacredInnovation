import type { CSSProperties } from "react";
import type { DrawingId } from "@/content/projects";

/**
 * The three conceptual line drawings from the old portfolio's case-study
 * cards, redrawn here as they were (same geometry and colours). Each line
 * draws itself in once its card comes into view (.pd-draw / .pd-fade in
 * projects.css, keyed off the [data-inview] box around it); dashed marks,
 * which a dash-offset draw would destroy, fade in instead.
 */

const at = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const draw = { pathLength: 1, className: "pd-draw" } as const;

function Deck() {
  return (
    <svg viewBox="0 0 1200 470" xmlns="http://www.w3.org/2000/svg" aria-hidden className="block h-auto w-full">
      <defs>
        <pattern id="pd-deck-grid" width="35" height="35" patternUnits="userSpaceOnUse">
          <path d="M35 0H0V35" fill="none" stroke="#f2e8dc" strokeOpacity=".09" />
        </pattern>
      </defs>
      <rect width="1200" height="470" fill="#131211" />
      <rect width="1200" height="470" fill="url(#pd-deck-grid)" />
      <g fill="none" strokeLinejoin="round">
        <path {...draw} style={at(0)} d="M105 323L371 168L685 350L420 503Z" stroke="#ed665b" strokeWidth="2" transform="translate(5 -95)" />
        <path {...draw} style={at(150)} d="M111 228V169L378 15L690 196V255M378 15V74M111 169L423 350L690 196M423 350V408" stroke="#ed665b" strokeWidth="2" />
        <path {...draw} style={at(320)} d="M173 201L484 381M237 164L547 344M300 127L610 308M364 90L673 271" stroke="#ed665b" strokeOpacity=".7" />
        <path {...draw} style={at(220)} d="M111 228L423 409L690 255L378 74Z" stroke="#eee1ce" strokeWidth="2" />
        <path {...draw} style={at(480)} d="M735 95H1090M735 125H965M735 155H1025" stroke="#b7aa9c" strokeOpacity=".55" />
        <circle className="pd-fade" style={at(700)} cx="930" cy="305" r="102" stroke="#ed665b" strokeOpacity=".5" strokeDasharray="3 8" />
        <circle {...draw} style={at(560)} cx="930" cy="305" r="70" stroke="#ed665b" />
        <path {...draw} style={at(640)} d="M815 305H1045M930 190V420" stroke="#ed665b" strokeOpacity=".6" />
        <path {...draw} style={at(760)} d="M54 105H111M81 77V134M700 376H757M728 348V405" stroke="#eee1ce" strokeOpacity=".5" />
      </g>
    </svg>
  );
}

function Medical() {
  return (
    <svg viewBox="0 0 1200 470" xmlns="http://www.w3.org/2000/svg" aria-hidden className="block h-auto w-full">
      <rect width="1200" height="470" fill="#131211" />
      <g fill="none">
        <path {...draw} style={at(0)} d="M90 70H775V390H90Z M365 70V225H775M90 255H365V390M565 225V390" stroke="#eee1ce" strokeWidth="3" />
        <path {...draw} style={at(120)} d="M80 60H785V400H80Z" stroke="#eee1ce" strokeOpacity=".23" />
        <circle {...draw} style={at(420)} cx="245" cy="165" r="24" stroke="#ed665b" />
        <path {...draw} style={at(520)} d="M245 165H435V310H655" stroke="#ed665b" strokeWidth="7" />
        <circle {...draw} style={at(820)} cx="655" cy="310" r="24" stroke="#ed665b" />
        <path {...draw} style={at(380)} d="M875 95H1110M875 125H1020M875 155H1060" stroke="#eee1ce" strokeOpacity=".5" />
        <circle className="pd-fade" style={at(700)} cx="975" cy="310" r="65" stroke="#ed665b" strokeDasharray="3 7" />
        <path {...draw} style={at(600)} d="M895 310H1055M975 230V390" stroke="#ed665b" />
      </g>
    </svg>
  );
}

function Grocery() {
  const nodes: [number, number, number][] = [
    [170, 95, 360],
    [525, 235, 620],
    [880, 365, 880],
  ];
  return (
    <svg viewBox="0 0 1200 470" xmlns="http://www.w3.org/2000/svg" aria-hidden className="block h-auto w-full">
      <rect width="1200" height="470" fill="#131211" />
      <g fill="none" strokeLinecap="square">
        <path className="pd-fade" style={at(0)} d="M170 45V415M525 45V415M880 45V415" stroke="#eee1ce" strokeOpacity=".2" strokeDasharray="5 9" />
        <path {...draw} style={at(260)} d="M70 125H365V265H695V395H1135" stroke="#ed665b" strokeOpacity=".23" strokeWidth="3" />
        <path {...draw} style={at(120)} d="M70 95H395V235H725V365H1135" stroke="#ed665b" strokeWidth="12" />
      </g>
      {nodes.map(([cx, cy, ms]) => (
        <g key={cx} className="pd-fade" style={at(ms)}>
          <circle cx={cx} cy={cy} r="25" fill="#131211" stroke="#eee1ce" strokeWidth="3" />
          <circle cx={cx} cy={cy} r="7" fill="#ed665b" />
        </g>
      ))}
    </svg>
  );
}

export default function Drawing({ id }: { id: DrawingId }) {
  if (id === "deck") return <Deck />;
  if (id === "medical") return <Medical />;
  return <Grocery />;
}
