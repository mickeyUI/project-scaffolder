#!/usr/bin/env node
import { program } from "commander";
import fs from "node:fs/promises";
import path from "node:path";
const validDatabase = ["supabase", "firebase"];
const temple = async (path) => {
  const content = await fs.readFile(path, "utf-8");
  const replaced = await content.replaceAll("{{token}}", "Mickey");
  await fs.writeFile(path, replaced, "utf-8");
};

const setDatabase = async (projectDir, database) => {
  const databaseFile = `${database}.js`;
  const dbSrc = String.raw`C:\Users\YOGA\Documents\My_Repo\NodeJs\templates\database`;
  const srcDirDb = path.join(dbSrc, databaseFile);
  const dest = path.join(projectDir, databaseFile);
  await fs.copyFile(srcDirDb, dest);
};

const copyTemplate = async (sourceDir, targetDir) => {
  await fs.mkdir(targetDir, { recursive: true });
  const lstOfDir = await fs.readdir(sourceDir, { withFileTypes: true });
  console.log(lstOfDir);
  for (const dirOrFile of lstOfDir) {
    const newSource = path.join(sourceDir, dirOrFile.name);
    const newTarget = path.join(targetDir, dirOrFile.name);
    console.log(newSource, newTarget);
    if (dirOrFile.isDirectory()) {
      await copyTemplate(newSource, newTarget);
    } else {
      await fs.copyFile(newSource, newTarget);
      temple(newTarget);
    }
  }
};

program.name("tester1").description("trying out commander").version("0.0.0");
program
  .command("new <projectname>")
  .description("setup project")
  .option("-d, --database <database>", "pick a fucking database")
  .action(async (projectname, options) => {
    if (!validDatabase.includes(options.database)) {
      console.error("invalid database");
      process.exit(0);
    }
    const templateDir = String.raw`C:\Users\YOGA\Documents\My_Repo\NodeJs\templates\fastapi`;
    const currentDir = path.join(process.cwd(), projectname);
    const currentLstDirs = await fs.readdir(process.cwd());
    if (currentLstDirs.includes(projectname)) {
      console.error(`project ${projectname} aleady exists`);
      process.exit(0);
    }

    await copyTemplate(templateDir, currentDir);
    await setDatabase(currentDir, options.database);
  });
program.parse();
