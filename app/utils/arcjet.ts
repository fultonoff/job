import arcjet, {
  fixedWindow,
  detectBot,
  shield,
  tokenBucket,
} from "@arcjet/next";

export { detectBot, shield, tokenBucket, fixedWindow };

export default arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [],
});
