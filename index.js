const fs = require('fs');
const [,, fromPot, ...args] = process.argv;

const toIndex = args.indexOf('--to');
const fnIndex = args.indexOf('--filename');

const toPot = toIndex !== -1 ? args?.[toIndex + 1] : fromPot;
const fileName = fnIndex !== -1 ? args?.[fnIndex + 1] : 'index.js';

const cutFn = async () =>
{
	try
	{
		const data = await fs.readFileSync(fromPot, 'utf8');
		const cvt = data.replaceAll(/((\#\:(.+)\n)+?)msgid \"/g, `#: ${fileName}\nmsgid \"`);

		try
		{
			fs.writeFileSync(toPot, cvt, 'utf8');
		}
		catch(err)
		{
			console.log(err);
		}
	}
	catch(err)
	{
		console.log(err);
	}
}


if(!fromPot)
{
	console.error('pot file name is empty.');
}
else
{
	cutFn();
}
