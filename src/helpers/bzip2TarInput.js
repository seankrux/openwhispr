const fs = require("node:fs");
const { PassThrough, pipeline } = require("node:stream");
const unbzip2 = require("unbzip2-stream");

// tar v8 consumes modern async iterables; unbzip2-stream is a legacy stream.
function bzip2Input(archivePath, onCompressedData) {
  const source = fs.createReadStream(archivePath);
  if (onCompressedData) source.on("data", onCompressedData);
  const output = new PassThrough();
  pipeline(source, unbzip2(), output, (error) => {
    if (error) output.destroy(error);
  });
  return output;
}

module.exports = { bzip2Input };
