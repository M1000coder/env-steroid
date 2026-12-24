const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.split("// LOGIC START")[1].split("// LOGIC END")[0];
const m={exports:{}}; new Function("module","exports",code)(m,m.exports); const L=m.exports;
let n=0; function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);n++;} function ok(v,msg){assert.ok(v,msg);n++;}

eq(L.parseEnv("A=1\n# c\nexport B=\"hi there\"").entries.length,2);
eq(L.parseEnv("B=\"hi there\"").entries[0].value,"hi there");
eq(L.validateEnv("A=1\nA=2").duplicates,["A"]);
eq(L.validateEnv("A=1",["A","B"]).missing,["B"]);
ok(L.parseEnv("BAD LINE").errors.length===1);
eq(L.maskValue("abcdefgh"),"ab••••gh");
ok(JSON.parse(L.envToJSON("A=1")).A==="1");
ok(L.envToYAML("A=1").includes("A:"));
ok(L.envToDocker("A=1").includes("ENV A=1"));
ok(L.envToCompose("A=1").includes("- A=1"));
ok(!L.envToJSON("SECRET=abcdefghij",true).includes("cdef"));
console.log("env-steroid: "+n+" tests passed");
