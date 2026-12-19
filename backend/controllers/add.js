const fs = require ("fs").promises;
const path = require ("path");

async function addRepo(filePath){
    const repoPath = path.resolve(process.cwd(), ".arogyaGit");
    const stagingPath = path.join(repoPath, "staging");

    try {
        await fs.mkdir(stagingPath, { recursive: true });
        const fileName = path.basename(filePath);
        await fs.copyFile(filePath, path.join(stagingPath, fileName));
        console.log(`File ${fileName} added to staging area.`);
    } catch (error) {
        console.error("Error adding files to staging area:", error);
    }
}

module.exports = { addRepo };