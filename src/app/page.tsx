import React from "react";
import { getPublicAssets } from "@/lib/assets";
import { getGitHubLiveSnapshot } from "@/lib/github";
import { PortfolioHomeClient } from "@/components/PortfolioHomeClient";

export const revalidate = 3600;

export default async function HomePage() {
  const [assets, githubSnapshot] = await Promise.all([
    Promise.resolve(getPublicAssets()),
    getGitHubLiveSnapshot(),
  ]);

  return (
    <PortfolioHomeClient assets={assets} githubSnapshot={githubSnapshot} />
  );
}
