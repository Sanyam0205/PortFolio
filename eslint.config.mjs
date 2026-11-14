import next from "eslint-config-next";

const config = [
  ...next,
  { ignores: [".next/**", "graphify-out/**", "node_modules/**"] },
  {
    // Why off: Stage/Portfolio deliberately read and write refs and DOM styles
    // from the per-frame loop and event handlers (see CLAUDE.md "Performance").
    // These React Compiler rules flag that working pattern; revisit if the
    // compiler is ever enabled.
    rules: { "react-hooks/refs": "off", "react-hooks/immutability": "off" },
  },
];

export default config;
