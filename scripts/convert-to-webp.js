const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const rootFolder = "./public";

function convertFolder(folder) {
  fs.readdirSync(folder).forEach((file) => {
    const filePath = path.join(folder, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      convertFolder(filePath);
    } else if (/\.(jpg|jpeg|png)$/i.test(file)) {
      const newFile = filePath.replace(/\.(jpg|jpeg|png)$/i, ".webp");

      sharp(filePath)
        .webp({ quality: 80 })
        .toFile(newFile)
        .then(() => console.log("Converted:", newFile))
        .catch((err) => console.error(err));
    }
  });
}

convertFolder(rootFolder);
