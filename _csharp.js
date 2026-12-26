/* La commande qui compile un programme C# d'un seul fichier (prog.cs → prog.dll), sans projet
   ni NuGet : le compilateur du SDK et ses bibliothèques de base suffisent. null si .NET est absent.
   Utilisé par _verify.js (exercices d'écriture) et _verify_entrainement.js (entraînements). */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

module.exports = function () {
  const sdks = (spawnSync("dotnet", ["--list-sdks"], { encoding: "utf8" }).stdout || "").trim().split(/\r?\n/);
  const sdk = (sdks.filter(l => l.startsWith("10.")).pop() || "").match(/^(\S+) \[(.+)\]$/);
  if (!sdk) return null;
  const packs = path.join(sdk[2], "..", "packs", "Microsoft.NETCore.App.Ref");
  const ref = path.join(packs, fs.readdirSync(packs).filter(v => v.startsWith("10.")).pop(), "ref", "net10.0");
  return ["dotnet", "exec", path.join(sdk[2], sdk[1], "Roslyn", "bincore", "csc.dll"), "-nologo", "-out:prog.dll",
    ...fs.readdirSync(ref).filter(f => f.endsWith(".dll")).map(f => "-r:" + path.join(ref, f)), "prog.cs"];
};
