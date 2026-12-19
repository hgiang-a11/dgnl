// Đóng gói thư viện chính thức của Claude (@anthropic-ai/sdk) thành một file chạy trong app (www/vendor/anthropic-sdk.js).
// Chạy lại khi đổi phiên bản thư viện: npm run build:sdk
import Anthropic from '@anthropic-ai/sdk';
window.Anthropic = Anthropic;
