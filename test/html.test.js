const fs = require("fs");

test("HTML file should contain title", () =>{
    const html = fs.readFileSync("index.html" , "utf8");

    expect(html).toMatch(/<title>DevOps Engineer/);
})