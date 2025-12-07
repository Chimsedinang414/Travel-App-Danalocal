const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const rootFolder = "./public";

function convertFolder(folder) {
  fs.readdirSync(folder).forEach((file) => {
    const filePath = path.join(folder, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // Nếu là thư mục, gọi đệ quy
      convertFolder(filePath);
    } else if (/\.(jpg|jpeg|png)$/i.test(file)) {
      const newFile = filePath.replace(/\.(jpg|jpeg|png)$/i, ".webp");

      // Chỉ convert nếu file WebP chưa tồn tại
      if (!fs.existsSync(newFile)) {
        sharp(filePath)
          .webp({ quality: 80 })
          .toFile(newFile)
          .then(() => console.log("Converted:", newFile))
          .catch((err) => console.error(err));
      } else {
        console.log("Bỏ qua (đã tồn tại):", newFile);
      }
    }
  });
}

convertFolder(rootFolder);
