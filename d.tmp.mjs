import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import fs from "fs";
const [f,pg]=process.argv.slice(2);
const doc=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(f))}).promise;
const p=await doc.getPage(+pg);const tc=await p.getTextContent();
for(const it of tc.items) if(it.str.trim()) console.log(it.transform[4].toFixed(0),it.transform[5].toFixed(0),JSON.stringify(it.str));
