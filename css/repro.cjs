const fs = require("node:fs");
const css = "a{font:16px/bogus serif;line-height:2}";
require("webpack").css.cssMinify({ "input.css": css }).then(({ code }) => {
  for (const [file, style] of [["before.html", css], ["after.html", code]]) {
    fs.writeFileSync(file, '<style>body{font:20px monospace}' + style +
      '</style><a>Sample</a>');
  }
  console.log(code);
});