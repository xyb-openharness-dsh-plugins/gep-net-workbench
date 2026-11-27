/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（胃肠胰神经内分泌肿瘤 GEP-NET · 小肠肽宝 GepNetPal · 罕见病 #31）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（gep-net-main）。
 * `API_PREFIX` 必须为包名 slug（gep-net-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'gep-net-main';
export const PACKAGE_NAME = '@xyb-community/gep-net-workbench';
export const API_PREFIX = 'gep-net';
export const HOME_DIR = 'gep-net';
export const DB_FILE = 'gep_net_workbench.sqlite';
export const UI_ENTRY = 'index.html';
export const DEV_PORT = 7831;
