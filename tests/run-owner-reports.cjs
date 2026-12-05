const { spawnSync } = require("node:child_process");
const { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { delimiter, join, resolve } = require("node:path");

const root = resolve(__dirname, "..");
const output = mkdtempSync(join(tmpdir(), "serpak-owner-reports-"));
const reportDirectory = "app/pl/oferta/[offerId]";

function run(args, env = process.env) {
  const result = spawnSync(process.execPath, args, { cwd: root, env, stdio: "inherit" });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

try {
  process.exitCode = run([
    require.resolve("typescript/bin/tsc"),
    "--rootDir", root,
    "--outDir", output,
    "--module", "commonjs",
    "--target", "es2020",
    "--jsx", "react-jsx",
    "--esModuleInterop",
    "--skipLibCheck",
    "--strict",
    "--noEmitOnError",
    "next-env.d.ts",
    "lib/owner-reports.ts",
    "lib/property-catalog.ts",
    "lib/property-public-pricing.ts",
    "lib/property-rental-milestones.ts",
    `${reportDirectory}/OwnerReport.tsx`,
  ]);

  if (process.exitCode === 0) {
    // Reproduce Next's server alias and CSS module handling for the standalone React render.
    const marker = join(output, "node_modules", "server-only");
    mkdirSync(marker, { recursive: true });
    copyFileSync(require.resolve("next/dist/compiled/server-only/empty.js"), join(marker, "index.js"));
    for (const stylesheet of ["owner-area.module.css", "rental-portal.module.css"]) {
      writeFileSync(join(output, reportDirectory, stylesheet), "module.exports = {};\n");
    }

    process.exitCode = run([
      "--test", "tests/owner-reports.test.cjs", "tests/owner-pin-protection.test.cjs", "tests/property-catalog.test.cjs",
    ], {
      ...process.env,
      NODE_PATH: [join(root, "node_modules"), process.env.NODE_PATH].filter(Boolean).join(delimiter),
      OWNER_REPORT_TEST_OUTPUT_DIR: output,
    });
  }
} finally {
  rmSync(output, { recursive: true, force: true });
}
