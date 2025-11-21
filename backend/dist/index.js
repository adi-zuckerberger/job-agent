"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const jobService_1 = require("./services/jobService");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.post('/jobs/ingest', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const jobs = req.body.jobs;
        if (!Array.isArray(jobs)) {
            return res.status(400).json({ error: 'Invalid payload: jobs must be an array' });
        }
        const result = yield jobService_1.jobService.ingestJobs(jobs);
        res.json(result);
    }
    catch (error) {
        console.error('Error ingesting jobs:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}));
app.listen(config_1.config.port, () => {
    console.log(`Server running on port ${config_1.config.port}`);
});
