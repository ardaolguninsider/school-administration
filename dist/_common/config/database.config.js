"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const typeorm_1 = require("../typeorm");
exports.default = (0, config_1.registerAs)('database', () => {
    return ({
        type: process.env.DB_TYPE || 'mysql',
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        entities: typeorm_1.default,
        synchronize: true,
    });
});
//# sourceMappingURL=database.config.js.map