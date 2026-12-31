import React from "react";
import { SiNextdotjs, SiUnity, SiReact, SiTailwindcss, SiSupabase } from "react-icons/si";

const stacks = [
  [
    [SiNextdotjs, "Next.js"],
    [SiReact, "React"],
    [SiSupabase, "Supabase"],
  ],
    [[SiNextdotjs, "Next.js"], [SiReact, "React"], [SiSupabase, "Supabase"]],
  [
    [SiReact, "React"],
    [SiTailwindcss, "Tailwind"],
    [SiSupabase, "Supabase"],
  ],
];
export default function Artwork({ kind }) {
  return (
    <div className="stack" aria-hidden="true">
      {stacks[kind].map(([Icon, name]) => (
        <div key={name}>
          {Icon ? <Icon /> : <span>FX</span>}
          {name}
        </div>
      ))}
    </div>
  );
}
