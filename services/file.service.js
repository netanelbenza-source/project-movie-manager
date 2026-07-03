import fs from "fs"


export function readFileJson() {
  return new Promise((res, rej) => {
    fs.readFile("data/movies.json", "utf-8", (err, data) => {
      if (err) return rej(err);
      return res(JSON.parse(data));
    });
  });
}

export function writeFileJson(data) {
  return new Promise((res, rej) => {
    fs.writeFile("data/movies.json",JSON.stringify(data), "utf-8", (err) => {
      if (err) return rej();
      return res();
    });
  });
}


const d = "errr fffff"

if(d.includes("ff")) console.log("eeee")

