import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 (final): title carries servings/time, quantities up front, each
// step states heat + timing, one pro tip. See docs/candidates.md.
const card = `MIDNIGHT OAT CONGEE WITH EGG RIBBON - serves 1, 9 min, 1 pan
50 g rolled oats + 500 ml water (1:10, the only ratio to remember)
1/2 stock cube, 60 g frozen peas, 1 egg
2 tsp soy sauce, 2 tsp sesame oil, 1/4 tsp white pepper
1 tsp chilli crisp (optional)

1. Medium heat: toast oats in 1 tsp sesame oil 60 seconds, till
   nutty-smelling. This is what stops gluey congee.
2. Add water and stock cube. Simmer 4 min, stir twice, till oats
   burst and the broth turns silky-thick.
3. Add peas; simmer 1 min.
4. Off the heat: pour in the beaten egg in a thin stream, stir
   once slowly, rest 60 seconds. Soft ribbons, not scramble.
5. Stir in soy, last 1 tsp sesame oil, pepper. Bowl; chilli crisp
   on top.

PRO TIP: Serve looser than you want - oats keep swelling for
5 min in the bowl. Stop at thick-soup, not porridge; splash in
50 ml hot water if it sets too firm.
Hot, salty, silky, filling - gentle at 1 a.m., pan rinses clean.`;

if (card.trim().length === 0 || card.length < 1 || card.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${card.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
console.log(`wrote ${card.length} characters to ${join(outDir, "entry.txt")}`);
