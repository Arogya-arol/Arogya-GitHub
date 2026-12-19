const yargs = require ('yargs');
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pushRepo } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");

yargs(hideBin(process.argv))
.command( 'init', 'Initialize the repository', {}, initRepo )
.command( 'add <file>', 'Add files to the repository', ( yargs ) => {
    yargs.positional('file', {
        describe: 'File to add to the staging area',
        type: 'string',
    });
}, argv => {
    addRepo(argv.file);
})
.command(
    "commit <message>",
    "commit the staged changes",
    (yargs) => {
        yargs.positional("message", {
            describe: "Commit message",
            type: "string",
        });
    }, argv => {
    commitRepo(argv.message);
})
.command("push", "Push the committed to repository", {}, pushRepo)
.command("pull", "Pull the latest changes from the repository", {}, pullRepo)
.command(
    "revert <commitHash>",
    "Revert to a previous commit",
    (yargs) => {
        yargs.positional("commitID", {
            describe: "ID of the commit to revert to",
            type: "string",
        });
    },
    revertRepo
)
.demandCommand(1,"Please provide a valid command")
.help().argv;