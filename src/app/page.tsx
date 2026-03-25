import fs from "fs";
import path from "path";
import { DeadApi } from "@/types";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const deadApisPath = path.join(process.cwd(), "data/seed/dead-apis.json");
  const deadApis: DeadApi[] = JSON.parse(fs.readFileSync(deadApisPath, "utf8"));

  return <HomeClient deadApis={deadApis} />;
}
