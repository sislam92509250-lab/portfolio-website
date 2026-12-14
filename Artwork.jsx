import React from "react";
import { FaJava } from "react-icons/fa";
import { SiUnity, SiReact, SiTailwindcss, SiSupabase } from "react-icons/si";

const stacks = [
  [
    [FaJava, "Java"],
    [null, "JavaFX"],
  ],
  [[SiUnity, "Unity"]],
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
