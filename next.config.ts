import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // When in the Dev Container, use the container name
    // When local (npm run dev), use localhost
    const isDevContainer =
      process.env.REMOTE_CONTAINERS === "true" ||
      process.env.CODESPACES === "true";

    const apiUrl = isDevContainer
      ? process.env.DOCKER_API_URL || "http://nexus-api:8080"
      : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

    console.log("🔌 API URL configurada:", apiUrl);

    return [
      // Main API
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
      // CEP API
      {
        source: "/api/cep/:cep",
        destination: "https://viacep.com.br/ws/:cep/json",
      },
    ];
  },

  // Important for Docker
  output: "standalone",
};

export default nextConfig;
