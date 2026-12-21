const AWS = require('aws-sdk');

AWS.config.update({ region: 'eu-west-2' });

const s3 = new AWS.S3();
const S3_BUCKET = "arogyabucket-028718095540-eu-west-2-an";

module.exports = {
    s3,
    S3_BUCKET
};
