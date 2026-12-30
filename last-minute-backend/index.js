const bodyparser = require('koa-bodyparser');
const Koa = require('koa');
const cors = require('@koa/cors');
const app = new Koa();
const config = require('./config.json');
const router = require("./router");
const fs = require('fs')
const { connectToDatabase, runMigrations } = require('./src/db');

const port = process.env.PORT || config.port || 4000;

app.use(bodyparser({jsonLimit:'100mb'}));

app.use(async (ctx, next) => {
  console.log(ctx.method, ctx.url);
  try {
    await next();
  } catch (err) {
    ctx.response.status = err.status || 500;
    ctx.response.body = err.message;
    console.error(err);
  }
});

app.use(cors());

const dbConfig = {
  ...config.databaseConfig,
  user: process.env.DB_USER || config.databaseConfig.user,
  password: process.env.DB_PASSWORD || config.databaseConfig.password,
  server: process.env.DB_SERVER || config.databaseConfig.server,
  database: process.env.DB_NAME || config.databaseConfig.database,
  port: Number(process.env.DB_PORT) || config.databaseConfig.port,
};

app.use(router.routes())
  .use(router.allowedMethods());
const httpServer = require("http").createServer(app.callback());
httpServer.listen(port, '0.0.0.0', async (error) => {
  if (error) {
    console.log('Error while trying to open server.', error);
    return;
  }
  await connectToDatabase(dbConfig);
  await runMigrations();
  console.log(`Server started on port`, port);
});

