const webpack = require("webpack");
const config = {
  mode: "none",
  entry: {},
  plugins: [{
    apply(compiler) {
      compiler.hooks.thisCompilation.tap("Example", compilation => {
        const first = new webpack.WebpackError("first");
        first.details = "line one\nline two";
        compilation.errors.push(first, new webpack.WebpackError("second"));
      });
    }
  }]
};
webpack(config, (err, stats) => {
  if (err) throw err;
  for (const errorsSpace of [5, 4, 3]) {
    const options = { all: false, errors: true, errorDetails: "auto", errorsSpace };
    console.log("errorsSpace =", errorsSpace);
    console.log(JSON.stringify(stats.toJson(options)));
    console.log(stats.toString(options));
  }
});