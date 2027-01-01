var assert = require('assert');
var fs = require('fs');
var vm = require('vm');
var context = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + '/bitstring.js', 'utf8'), context);
var BitString = context.window.BitString;

assert.strictEqual(new BitString().bin(), '');
assert.strictEqual(new BitString().writebits(1, 3).bin(), '00100000');
var bits = new BitString('\x00\x01\xff');
assert.strictEqual(bits.bin(' '), '00000000 00000001 11111111');
assert.strictEqual(bits.bin(), '000000000000000111111111');
