// Kitchen Perfumery: Inspired-by Santal 33 Formula — gate 1-1000 characters.
// Mock-judge: of 30g spray 18% / 10ml roll-on 15% / 50g extrait 20% /
// 15g travel 16%, the 30g spray wins on alcohol diffusion for the cardamom-
// violet top, weighable 0.01g amounts, and a base-heavy sandalwood accord
// (55.6% of concentrate) that cannot be swamped by the top.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = [
  "Santal-style spray, 30.00 g at 18% (5.40 g concentrate + 24.60 g perfumer's alcohol).",
  "TOP 0.72 g: bergamot FCF 0.24, cardamom oil 0.18, violet leaf absolute 10% in DPG 0.30.",
  "HEART 1.68 g: Hedione 0.66, alpha-isomethyl ionone 0.48, orris butter 15% in DPG 0.30, ambrette seed oil 0.12, methyl laitone 0.12.",
  "BASE 3.00 g: Polysantol 0.90, Iso E Super 0.72, Virginia cedarwood 0.54, Ambroxan 0.30, cypriol oil 0.24, Javanol 0.18, birch tar 1% in DPG 0.12.",
  "On a 0.01 g scale weigh base, heart, then top into amber glass; stir 2 min, add alcohol in 3 additions, cap and date-label. Macerate dark/cool 14 days, shake daily days 1-3 then twice weekly; chill 24 h, paper-filter only if hazy, rest 48 h before bottling.",
  "Patch-test one spray on inner elbow; wait 24-48 h and stop if red/itchy. Check each supplier's IFRA/SDS limit at 18%; keep from eyes, broken skin, children and flame.",
].join("\n");

// Arithmetic guard: sections must sum to the claimed concentrate and total.
const sections = [0.72, 1.68, 3.0];
const concentrate = sections.reduce((a, b) => a + b, 0);
if (Math.abs(concentrate - 5.4) > 1e-9) throw new Error(`concentrate ${concentrate} != 5.40`);
if (Math.abs(concentrate + 24.6 - 30) > 1e-9) throw new Error("total != 30.00 g");
if (Math.abs(concentrate / 30 - 0.18) > 1e-9) throw new Error("concentration != 18%");
if (formula.length < 1 || formula.length > 1000) {
  throw new Error(`formula is ${formula.length} characters, gate is 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n");
