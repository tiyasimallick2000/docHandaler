const {docParser}=require("./docParser.js");
exports.handler = async (event) => {
  await docParser(event);
};