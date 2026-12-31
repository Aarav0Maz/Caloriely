// The logic files are plain browser scripts, so load them together the way a page would.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm');
const dir = path.join(__dirname, '..', 'app', 'logic');
exports.load = (files, names) => {
  const code = files.map(f => fs.readFileSync(path.join(dir, f + '.js'), 'utf8')).join('\n');
  return vm.runInNewContext(`${code};({${names.join()}})`);
};
exports.diary = (profile = {}, rest = {}) => ({
  profile: { sex: 'm', age: 30, cm: 175, kg: 70, act: 1.375, goal: 'lose', pace: 0.5, conds: [], avoid: [], ...profile },
  meals: [],
  weights: [],
  checks: {},
  water: {},
  ...rest,
});
