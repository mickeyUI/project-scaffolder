#!/usr/bin/env node
import { program } from "commander";
import fs from "node:fs/promises";
import path from "node:path";
import chalk from "chalk";
import ora from "ora";

const validDatabase = ["supabase", "firebase"];
const validTemplates = ["fastapi", "react-tailwind"];
const editExtensions = [
  ".txt",
  ".py",
  ".tsx",
  ".jsx",
  ".js",
  ".ts",
  ".env",
  "",
  ".json",
  ".html",
];
const temple = async (pathToT) => {
  const content = await fs.readFile(pathToT, "utf-8");
  const replaced = await content.replaceAll("{{token}}", "Mickey");
  await fs.writeFile(pathToT, replaced, "utf-8");
};

const setDatabase = async (projectDir, database) => {
  const databaseFile = `${database}.js`;
  const dbSrc = String.raw`.\package\database`;
  const srcDirDb = path.join(dbSrc, databaseFile);
  const dest = path.join(projectDir, databaseFile);
  await fs.copyFile(srcDirDb, dest);
};

const copyTemplate = async (sourceDir, targetDir) => {
  await fs.mkdir(targetDir, { recursive: true });
  const lstOfDir = await fs.readdir(sourceDir, { withFileTypes: true });
  for (const dirOrFile of lstOfDir) {
    const newSource = path.join(sourceDir, dirOrFile.name);
    const newTarget = path.join(targetDir, dirOrFile.name);
    if (dirOrFile.isDirectory()) {
      await copyTemplate(newSource, newTarget);
    } else {
      await fs.copyFile(newSource, newTarget);
      if (editExtensions.includes(path.extname(newTarget))) {
        await temple(newTarget);
      }
    }
  }
};

program.name("tester1").description("trying out commander").version("0.0.0");
program
  .command("new <projectname>")
  .description("setup project")
  .option("-t, --template <template>", "pick a fucking database")
  .argument("[database]")
  .action(async (projectname, database, options) => {
    if (
      projectname.includes(".") ||
      path.isAbsolute(projectname) ||
      projectname.includes(" ")
    ) {
      console.error("invalid project name. try another one");
      process.exit(1);
    }
    if (!options.template) {
      console.error("you have to provide a template");
      process.exit(1);
    }
    if (options.template && !validTemplates.includes(options.template)) {
      console.error(chalk.red("invalid template"));
      process.exit(1);
    }
    if (database && !validDatabase.includes(database)) {
      console.error("invalid database");
      process.exit(1);
    }
    const templatesDir = String.raw`.\ackage\templates`;
    const template = path.join(templatesDir, options.template);
    const currentDir = path.join(process.cwd(), projectname);
    const currentLstDirs = await fs.readdir(process.cwd());
    if (currentLstDirs.includes(projectname)) {
      console.error(`project ${projectname} aleady exists`);
      process.exit(1);
    }

    const spinner = ora("generating project ......").start();
    try {
      await copyTemplate(template, currentDir);
      if (database) {
        await setDatabase(currentDir, database);
      }
      spinner.succeed(chalk.green("project generated"));
    } catch (err) {
      spinner.fail(chalk.red("Failed to generate project."));
      console.error(err.message);
      await fs.rm(currentDir, { recursive: true, force: true });
      process.exit(1);
    }
  });
program.parse();
