module.exports = {
  apps: [
    {
      name: "GDDS",
      script: "./server.js",      // a Node.js szervered fájlja
      watch: false,
      env: {
        NODE_ENV: "development",
        PORT: 8080
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 8080
      },
      autorestart: true,
      instances: 1,
      exec_mode: "fork",
      post_start: "",
      post_update: ["npm install"]
    }
  ]
};