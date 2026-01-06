#! /usr/bin/env node

// console.log('Hello World!');

import yargs from 'yargs/yargs';
import { hideBin } from 'yargs/helpers';
import { parseSentence, showHelp, showAll, parseLanguage} from './utils.js';
import chalk from 'chalk';
import boxen from 'boxen';
import translate from '@vitalets/google-translate-api';

let usageText = '\nUsage: tran <lang_name> sentence to be translated';
if (chalk && typeof chalk.hex === 'function') {
    usageText = chalk.hex('#83aaff')(usageText);
} else if (chalk && typeof chalk.green === 'function') {
    usageText = chalk.green(usageText);
}
const usage = usageText;

const argv = yargs(hideBin(process.argv))
    .usage(usage)
    .option('l', {
        alias: 'languages',
        describe: 'List all supported languages.',
        type: 'boolean',
    })
    .help(true).argv;

if (argv._[0] == null) {
    showHelp();
}

if (argv.l == true || argv.languages == true) {
    showAll();
}

if (argv._[0]) {
    var language = argv._[0].toLowerCase(); // stores the language.
    //parsing the language specified to the ISO-639-1 code.
    language = parseLanguage(language);

    var sentence = parseSentence(argv._);

    if (sentence == '') {
        console.error("\nEnter the sentence to translate\n");
        console.log('Enter tran --help to get started.\n');
    } else {
        translate(sentence, { to: language })
            .then((res) => {
                // console.log("\n" + "\n" + res.text + "\n" + "\n");
                console.log(
                    '\n' +
                        boxen(chalk.green('\n' + res.text + '\n'), { padding: 1, borderColor: 'green', dimBorder: true }) +
                        '\n'
                );
            })
            .catch((err) => {
                console.error(err);
            });
    }

}
