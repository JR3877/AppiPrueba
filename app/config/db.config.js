module.exports = {
    HOST: "ep-twilight-leaf-adsrms46-pooler.c-2.us-east-1.aws.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_kGSDq5ed8UbP",
    DB: "neondb",
    dialect: "postgres",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
      
  }
};