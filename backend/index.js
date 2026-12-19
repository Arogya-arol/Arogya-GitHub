const yargs = require ('yargs');
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");

yargs(hideBin(process.argv))
.command( 'init', 'Initialize the repository', {}, initRepo )
.command( 'add <file>', 'Add files to the repository', ( yargs ) => {
    yargs.positional('file', {
        describe: 'File to add to the staging area',
        type: 'string',
    });
}, addRepo )
.demandCommand(1,"Please provide a valid command")
.help().argv;