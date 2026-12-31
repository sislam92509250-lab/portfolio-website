import React from "react";
import { SiNextdotjs, SiReact, SiSupabase, SiAndroid, SiKotlin, SiJetpackcompose } from "react-icons/si";

const stacks = [
  [
    [SiNextdotjs, "Next.js"],
    [SiReact, "React"],
    [SiSupabase, "Supabase"],
  ],
    [[SiNextdotjs, "Next.js"], [SiReact, "React"], [SiSupabase, "Supabase"]],
  [
    [SiAndroid, "Android"],
    [SiKotlin, "Kotlin"],
    [SiJetpackcompose, "Compose"],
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
