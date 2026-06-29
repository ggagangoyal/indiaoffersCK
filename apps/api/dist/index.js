"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const morgan_1 = __importDefault(require("morgan"));
const app = (0, express_1.default)();
app.use((0, morgan_1.default)('dev'));
app.use((0, cors_1.default)({ origin: true, credentials: true }));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.get('/health', (_req, res) => res.json({ ok: true }));
// Minimal placeholder routes per plan
app.use('/api/auth', (req, res) => res.json({ route: 'auth' }));
app.use('/api/deals', (req, res) => res.json({ route: 'deals' }));
app.use('/api/links', (req, res) => res.json({ route: 'links' }));
app.use('/api/conversions', (req, res) => res.json({ route: 'conversions' }));
app.use('/api/wallet', (req, res) => res.json({ route: 'wallet' }));
app.use('/api/referrals', (req, res) => res.json({ route: 'referrals' }));
app.use('/api/merchants', (req, res) => res.json({ route: 'merchants' }));
app.use('/api/admin', (req, res) => res.json({ route: 'admin' }));
exports.default = app;
if (require.main === module) {
    const port = process.env.PORT || 4000;
    app.listen(port, () => {
        console.log(`API listening on :${port}`);
    });
}
