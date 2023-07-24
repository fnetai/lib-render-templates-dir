"use strict";

import nunjucks from "nunjucks";
import fs from "node:fs";
import path from "node:path";

import flownetListFiles from "@flownet/lib-list-files";

export default async ({
    dir,
    pattern,
    context,
    outDir,
}) => {

    // Check if templates directory exists
    if (!fs.existsSync(dir)) throw new Error(`Templates directory does not exist: ${dir}`);

    // Check if output directory exists
    if (!fs.existsSync(outDir)) throw new Error(`Output directory does not exist: ${outDir}`);

    const nunjucksEnv = nunjucks.configure(dir, { watch: false });

    // List all template files
    const templateFiles = await flownetListFiles({
        dir: dir,
        pattern: pattern || "**/*.njk",
        dot: true,
    });
    
    const renderedFiles = [];

    // Render all templates
    for (let templateFile of templateFiles) {
        const compiled = nunjucks.compile(
            fs.readFileSync(path.resolve(dir, templateFile), "utf8"),
            nunjucksEnv
        );
        const rendered = compiled.render(context);

        const templateFileOut = templateFile.replace(/\.njk$/, "");
        const templateFileOutPath = path.resolve(outDir, templateFileOut);
        fs.mkdirSync(path.dirname(templateFileOutPath), { recursive: true });
        fs.writeFileSync(templateFileOutPath, rendered);

        renderedFiles.push({ from: templateFile, to: templateFileOut });
    }

    return {
        files: renderedFiles
    }
}