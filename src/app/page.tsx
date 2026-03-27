import fs from "fs";
import path from "path";
import { DeadApi, LifeSupportApi } from "@/types";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  const deadApisPath = path.join(process.cwd(), "data/seed/dead-apis.json");
  const lifeSupportPath = path.join(process.cwd(), "data/seed/life-support.json");
  const deadApis: DeadApi[] = JSON.parse(fs.readFileSync(deadApisPath, "utf8"));
  const lifeSupportApis: LifeSupportApi[] = JSON.parse(fs.readFileSync(lifeSupportPath, "utf8"));

  return <HomeClient deadApis={deadApis} lifeSupportApis={lifeSupportApis} />;
}
