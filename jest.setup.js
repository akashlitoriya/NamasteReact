// react-router v7 needs TextEncoder/TextDecoder, which jsdom doesn't provide
const { TextEncoder, TextDecoder } = require("util");
Object.assign(global, { TextEncoder, TextDecoder });
