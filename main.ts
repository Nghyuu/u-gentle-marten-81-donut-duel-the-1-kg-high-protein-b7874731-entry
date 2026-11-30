import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `PROTEIN CLOUD DONUTS - Makes 24

Ingredients: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 2 large eggs (about 100 g), 480 ml warm milk (35 C), 80 g soft butter, 18 g fine salt, oil for frying.

1. Mix flour, yeast, sugar and salt. Add eggs and milk; knead 10 minutes. Add butter; knead 8 more minutes until soft and shiny.
2. Rest 15 minutes, knead 2 minutes more, then bulk proof 75 minutes at 26 C until doubled.
3. Roll 1.5 cm thick, cut rings, proof 35 minutes until puffy.
4. Fry at 170 C, 2 minutes per side, until golden. Drain on a wire rack for 5 minutes.

Toppings: Vanilla-bean glaze - 200 g icing sugar, 3 tbsp milk, vanilla. Chocolate ganache - 120 ml hot cream over 150 g dark chocolate; stir smooth. Dip warm donuts.

Tips: Keep oil at a steady 170 C - too cool is greasy, too hot is raw inside. Proof until doubled, never collapsed, or donuts deflate. Drain on a wire rack, not paper, so steam escapes and the crust stays crisp.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort only; the file is already written.
}
