const fs = require('fs').promises;
const path = require('path');
const{s3, S3_BUCKET} = require('../config/aws-config');


async function pushRepo() {
    const repoPath = path.resolve(process.cwd(),".arogyaGit");
    const commitsPath = path.join(repoPath, "commits");
try{

    const commitDir = await fs.readdir(commitsPath);
}catch (error) {
    console.error("Error occurred while pushing repository:", error);
}
}

module.exports = { pushRepo };