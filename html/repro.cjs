const { htmlMinify } = require("webpack").html;
const fs = require("node:fs");
const input = '<script language="example" type="text/javascript">document.title="ok"</script>';
htmlMinify({ "index.html": input }, undefined, {
  removeRedundantAttributes: "smart"
}).then(({ code }) => {
  fs.writeFileSync("before.html", input);
  fs.writeFileSync("after.html", code);
  console.log(code);
});