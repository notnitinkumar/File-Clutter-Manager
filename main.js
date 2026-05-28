import file from 'node:fs';
import path from 'node:path';

// Edit your folder path here
let currentDir = "./organised";

let items = file.readdirSync(currentDir);

console.log(items);

function getFolderName(ext) {
    switch (ext) {
        case ".txt":
            return "TextFiles";
        case ".pdf":
            return "PDFs";
        case ".jpg":
            return "Images";
        case ".md":
            return "MarkdownFiles";
        case ".mp4":
            return "Videos";
        case ".mp3":
            return "AudioFiles";
        case ".zip":
            return "Archives";
        default:
            return "Others";
    }
}

for (let i = 0; i < items.length; i++) {

    let fileName = items[i];
    let oldPath = path.join(currentDir, fileName);

    let isfolder = file.lstatSync(oldPath).isDirectory();

    if (isfolder) {
        console.log(fileName + " is a folder");
        continue;
    }

    let ext = path.extname(fileName);
    let folderName = getFolderName(ext);

    let targetFolder = path.join(currentDir, folderName);

   // create folder if not exists
    if (!file.existsSync(targetFolder)) {
        file.mkdirSync(targetFolder);
    }

    // move file
    let newPath = path.join(targetFolder, fileName);

    file.renameSync(oldPath, newPath);

    console.log(fileName + " moved to " + folderName);
}