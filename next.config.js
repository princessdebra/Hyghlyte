const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project so Next/Turbopack doesn't infer a
  // parent directory (which also has a lockfile) as the root.
  turbopack: {
    root: path.join(__dirname),
  },
};

module.exports = nextConfig;
